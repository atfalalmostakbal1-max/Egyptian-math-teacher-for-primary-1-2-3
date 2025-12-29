
import React, { useState, useEffect, useRef } from 'react';
import { Grade, Language, LessonStep, LessonContent, Chapter } from './types';
import { CURRICULUM_DATA, UI_STRINGS } from './constants';
import { TeacherAvatar } from './components/TeacherAvatar';
import { CounterBoard } from './components/interactive/CounterBoard';
import { ClockSimulator } from './components/interactive/ClockSimulator';
import { Whiteboard } from './components/interactive/Whiteboard';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { getTeacherResponse, generateSpeech, decodeBase64, decodeAudioData, analyzeWhiteboard } from './services/geminiService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

type ViewState = 'GRADE_SELECT' | 'CURRICULUM_BROWSE' | 'LESSON_PLAYER';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('GRADE_SELECT');
  const [grade, setGrade] = useState<Grade | null>(null);
  const [lang, setLang] = useState<Language>(Language.Arabic);
  const [currentLesson, setCurrentLesson] = useState<LessonContent | null>(null);
  const [step, setStep] = useState<LessonStep>(LessonStep.WarmUp);
  const [teacherMsg, setTeacherMsg] = useState<string>('');
  const [isTeacherThinking, setIsTeacherThinking] = useState(false);
  const [isTeacherSpeaking, setIsTeacherSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const [tempTool, setTempTool] = useState<{type: string, data: any} | null>(null);
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const liveSessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const currentSpeechSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const stopAllSpeech = () => {
    if (currentSpeechSourceRef.current) {
      try { currentSpeechSourceRef.current.stop(); } catch (e) {}
      currentSpeechSourceRef.current = null;
    }
    activeSourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    activeSourcesRef.current.clear();
    setIsTeacherSpeaking(false);
  };

  useEffect(() => {
    if (view === 'GRADE_SELECT') {
      setTeacherMsg('');
      stopAllSpeech();
    } else if (view === 'CURRICULUM_BROWSE') {
      stopAllSpeech();
      setTeacherMsg(''); 
    }
  }, [grade, lang, view]);

  useEffect(() => {
    if (view === 'LESSON_PLAYER' && currentLesson) {
      setTeacherMsg('');
      handleTeacherIntro(undefined, true);
    }
  }, [step]);

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (newMuted) stopAllSpeech();
  };

  const speakText = async (text: string) => {
    if (!text || isMuted) return;
    stopAllSpeech();
    setIsTeacherSpeaking(true);
    
    const audioData = await generateSpeech(text, lang);
    if (audioData) {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      const decoded = decodeBase64(audioData);
      const audioBuffer = await decodeAudioData(decoded, ctx, 24000, 1);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      
      currentSpeechSourceRef.current = source;
      source.onended = () => {
        if (currentSpeechSourceRef.current === source) {
          setIsTeacherSpeaking(false);
          currentSpeechSourceRef.current = null;
        }
      };
      source.start();
    } else {
      setIsTeacherSpeaking(false);
    }
  };

  const handleTeacherIntro = async (customPrompt?: string, shouldSpeak: boolean = false) => {
    setIsTeacherThinking(true);
    setTeacherMsg(''); 
    
    let promptText = "";
    if (customPrompt) {
      promptText = customPrompt;
    } else if (view === 'GRADE_SELECT') {
      promptText = "أهلاً بك! أنا ميس سارة معلمة الرياضيات (الماث) الذكية. اطلبي من الطالب اختيار اللغة والصف الدراسي لبدء رحلة التعلم الممتعة.";
    } else if (view === 'CURRICULUM_BROWSE') {
      promptText = `أهلاً بك في فصول ${grade}.`;
    } else {
      promptText = `اشرحي باختصار الخطوة (${step}) للدرس: ${currentLesson?.title[lang]}. كوني مشجعة جداً ومفصلة قليلاً في الشرح.`;
    }

    const msg = await getTeacherResponse(
      promptText,
      lang,
      grade || Grade.Primary1,
      currentLesson ? currentLesson.title[lang] : "Main Menu"
    );
    setTeacherMsg(msg || '');
    setIsTeacherThinking(false);
    
    if (shouldSpeak && msg && !isMuted) {
      speakText(msg);
    }
  };

  const handleStudentDrawingAnalysis = async (imageData: string) => {
    setIsTeacherThinking(true);
    setTeacherMsg(lang === Language.Arabic ? 'دعيني أرى ما رسمت...' : 'Let me see what you drew...');
    const feedback = await analyzeWhiteboard(
      imageData,
      lang,
      grade || Grade.Primary1,
      currentLesson?.title[lang] || "Math Drawing"
    );
    if (feedback) {
      setTeacherMsg(feedback);
      speakText(feedback);
    }
    setIsTeacherThinking(false);
  };

  const startLiveSession = async () => {
    if (isListening) {
      stopLiveSession();
      return;
    }
    setIsListening(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const outputCtx = audioContextRef.current || new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    audioContextRef.current = outputCtx;
    const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      callbacks: {
        onopen: () => {
          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          processor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const int16 = new Int16Array(inputData.length);
            for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
            const base64 = btoa(String.fromCharCode(...new Uint8Array(int16.buffer)));
            sessionPromise.then(s => s.sendRealtimeInput({ media: { data: base64, mimeType: 'audio/pcm;rate=16000' } }));
          };
          source.connect(processor);
          processor.connect(inputCtx.destination);
          (window as any)._inputProc = processor;
        },
        onmessage: async (msg: LiveServerMessage) => {
          const audio = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
          if (audio && !isMuted) {
            setIsTeacherSpeaking(true);
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
            const buffer = await decodeAudioData(decodeBase64(audio), outputCtx, 24000, 1);
            const source = outputCtx.createBufferSource();
            source.buffer = buffer;
            source.connect(outputCtx.destination);
            source.onended = () => {
               activeSourcesRef.current.delete(source);
               if (activeSourcesRef.current.size === 0) setIsTeacherSpeaking(false);
            };
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += buffer.duration;
            activeSourcesRef.current.add(source);
          }
        },
        onclose: () => setIsListening(false),
        onerror: () => setIsListening(false),
      },
      config: {
        responseModalities: [Modality.AUDIO],
        systemInstruction: `You are Miss Sara, a friendly Egyptian math teacher. Current lesson: ${currentLesson?.title[lang]}. Step: ${step}. Be interactive.`,
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } }
      }
    });
    liveSessionRef.current = await sessionPromise;
  };

  const stopLiveSession = () => {
    if (liveSessionRef.current) { liveSessionRef.current.close(); liveSessionRef.current = null; }
    if ((window as any)._inputProc) (window as any)._inputProc.disconnect();
    setIsListening(false);
  };

  const askAction = (actionType: 'explain' | 'clarify' | 'exercise' | 'askMe' | 'draw') => {
    setTeacherMsg('');
    stopAllSpeech();

    let prompt = "";
    if (actionType === 'explain') prompt = `Child is asking: "Miss Sara, please explain the lesson ${currentLesson?.title[lang]} to me!".`;
    else if (actionType === 'clarify') prompt = `Child is asking: "Miss Sara, I don't understand this part, please clarify!". Current step is ${step}.`;
    else if (actionType === 'exercise') prompt = `Child is asking: "Miss Sara, please explain the exercises!".`;
    else if (actionType === 'askMe') prompt = `Child is asking: "Miss Sara, please ask me a question!".`;
    else if (actionType === 'draw') {
      const title = currentLesson?.title[lang] || "";
      const isArabic = lang === Language.Arabic;
      
      // Construct a highly descriptive prompt to ensure the teacher talks about the board elements
      const boardItemsDescription = currentLesson?.toolType === 'counters' 
        ? (isArabic ? "٣ تفاحات كأمثلة عد" : "3 apples as counting examples")
        : (isArabic ? "أيقونة قلم تلوين" : "a crayon icon");

      prompt = isArabic 
        ? `ميس سارة، استخدمي السبورة الآن لشرح مفهوم الدرس "${title}". لقد وضعتُ لكِ على السبورة عنوان الدرس في الأعلى، وأيقونة توضيحية، و${boardItemsDescription}. من فضلكِ اشرحي للطفل ما يراه الآن أمام عينه على السبورة وكيف يعبر هذا عن الدرس، ثم شجعيه على الرسم بنفسه.`
        : `Miss Sara, use the whiteboard now to explain the concept of the lesson "${title}". I have placed the lesson title at the top, an illustrative icon, and ${boardItemsDescription} on the board for you. Please explain to the child exactly what they see on the board right now and how it represents the lesson, then encourage them to draw something themselves.`;

      setTempTool({
        type: 'whiteboard',
        data: {
          title: title,
          elements: [
            { type: 'text', content: title, x: 50, y: 15 },
            { type: 'icon', content: '🖍️', x: 15, y: 15 },
            ...(currentLesson?.toolType === 'counters' ? [{ type: 'text', content: isArabic ? "كم تفاحة ترى؟" : "How many apples?", x: 50, y: 40 }, { type: 'icon', content: '🍎 🍎 🍎', x: 50, y: 60 }] : []),
            { type: 'text', content: isArabic ? "ارسم ما فهمته هنا!" : "Draw what you learned here!", x: 50, y: 85 }
          ]
        }
      });
    }
    handleTeacherIntro(prompt, true);
  };

  const selectGrade = (g: Grade) => { setGrade(g); setView('CURRICULUM_BROWSE'); };
  const selectLesson = (lesson: LessonContent) => { setCurrentLesson(lesson); setStep(LessonStep.WarmUp); setView('LESSON_PLAYER'); setTempTool(null); setTeacherMsg(''); };
  const goBackToBrowse = () => { setView('CURRICULUM_BROWSE'); setCurrentLesson(null); setTempTool(null); setTeacherMsg(''); stopAllSpeech(); };

  const MuteButton = () => (
    <button 
      onClick={(e) => { e.stopPropagation(); toggleMute(); }}
      className={`absolute top-0 -left-2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all border-2 z-30 ${isMuted ? 'bg-red-500 border-red-200 text-white' : 'bg-white border-pink-100 text-pink-500 hover:bg-pink-50'}`}
      title={isMuted ? "تشغيل الصوت" : "إيقاف الصوت"}
    >
      <span className="text-xl">{isMuted ? '🔇' : '🔊'}</span>
    </button>
  );

  if (view === 'GRADE_SELECT') {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-50 via-white to-pink-50 ${lang === Language.Arabic ? 'rtl font-arabic' : 'font-quicksand'}`}>
        <div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-12 max-w-2xl w-full text-center border-8 border-yellow-200 animate-in fade-in zoom-in duration-700">
          <div className="relative inline-block">
            <TeacherAvatar isSpeaking={isTeacherSpeaking} isThinking={isTeacherThinking} lang={lang} />
            <MuteButton />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-black text-blue-800 mt-8 mb-4 leading-snug">
            {UI_STRINGS.welcome[lang]}
          </h1>

          <div className="mt-10 mb-8 p-6 bg-blue-50/50 rounded-3xl border-2 border-blue-100">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4">
              {UI_STRINGS.selectLang[lang]}
            </p>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => setLang(Language.Arabic)}
                className={`px-8 py-3 rounded-2xl font-black transition-all shadow-md border-b-4 flex items-center gap-2 ${lang === Language.Arabic ? 'bg-blue-600 text-white border-blue-800' : 'bg-white text-blue-600 border-blue-100 hover:bg-blue-50'}`}
              >
                <span className="text-2xl">🇪🇬</span> العربية
              </button>
              <button 
                onClick={() => setLang(Language.English)}
                className={`px-8 py-3 rounded-2xl font-black transition-all shadow-md border-b-4 flex items-center gap-2 ${lang === Language.English ? 'bg-blue-600 text-white border-blue-800' : 'bg-white text-blue-600 border-blue-100 hover:bg-blue-50'}`}
              >
                <span className="text-2xl">🇬🇧</span> English
              </button>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-xl text-gray-700 font-bold mb-6">{UI_STRINGS.selectGrade[lang]}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.values(Grade).map(g => (
                <button 
                  key={g} 
                  onClick={() => selectGrade(g)} 
                  className="bg-pink-500 text-white px-6 py-4 rounded-3xl text-xl font-bold hover:bg-pink-600 hover:-translate-y-1 transition-all shadow-lg border-b-4 border-pink-700 active:scale-95"
                >
                  {g === Grade.Primary1 ? (lang === Language.Arabic ? 'أولى ابتدائي' : 'Grade 1') : g === Grade.Primary2 ? (lang === Language.Arabic ? 'تانية ابتدائي' : 'Grade 2') : (lang === Language.Arabic ? 'تالتة ابتدائي' : 'Grade 3')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'CURRICULUM_BROWSE' && grade) {
    const chapters = CURRICULUM_DATA[grade];
    return (
      <div className={`h-screen flex flex-col bg-slate-50 ${lang === Language.Arabic ? 'rtl font-arabic' : 'font-quicksand'}`}>
        <header className="bg-white px-8 py-6 shadow-sm border-b-2 border-blue-100 flex justify-between items-center shrink-0 z-40">
          <div className="flex items-center gap-5">
            <div className="relative inline-block"><TeacherAvatar isSpeaking={isTeacherSpeaking} isThinking={isTeacherThinking} lang={lang} /><MuteButton /></div>
            <div>
              <h2 className="text-3xl font-black text-blue-900 leading-none">{grade}</h2>
              <p className="text-sm text-blue-400 font-bold uppercase tracking-widest mt-1">الفصل الدراسي الأول - Term 1</p>
            </div>
          </div>
          <button onClick={() => setView('GRADE_SELECT')} className="px-8 py-3 bg-gray-100 text-gray-500 hover:bg-blue-500 hover:text-white rounded-full font-bold transition-all border-b-2 border-transparent hover:border-blue-700 flex items-center gap-2">
            {lang === Language.Arabic ? '← عودة' : '← Back'}
          </button>
        </header>
        <main className="flex-1 overflow-y-auto p-6 md:p-10 scroll-smooth custom-scrollbar">
          <div className="max-w-6xl mx-auto pb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {chapters.map((chapter) => (
                <div key={chapter.id} className={`bg-white rounded-[2rem] border-4 overflow-hidden flex flex-col transition-all duration-300 ${expandedChapter === chapter.id ? 'border-pink-500 shadow-2xl col-span-full' : 'border-white shadow-sm hover:border-blue-100 hover:shadow-md'}`}>
                  <div onClick={() => setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)} className={`p-8 cursor-pointer flex items-center justify-between transition-colors ${expandedChapter === chapter.id ? 'bg-pink-50' : 'hover:bg-blue-50/30'}`}>
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-2xl bg-yellow-400 text-white flex items-center justify-center font-black text-2xl shadow-sm">{chapter.chapterNum}</div>
                      <h3 className="text-xl font-black text-slate-800">{chapter.title[lang]}</h3>
                    </div>
                    <div className="text-2xl text-slate-300 transform transition-transform duration-300" style={{ transform: expandedChapter === chapter.id ? 'rotate(180deg)' : 'rotate(0)' }}>▼</div>
                  </div>
                  {expandedChapter === chapter.id && (
                    <div className="p-8 bg-white border-t border-pink-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      {chapter.lessons.map((lesson) => (
                        <button key={lesson.id} onClick={() => selectLesson(lesson)} className="group bg-slate-50 p-6 rounded-3xl border-2 border-transparent hover:border-blue-400 hover:bg-white transition-all text-right flex flex-col gap-3 shadow-sm hover:shadow-md">
                          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black w-fit uppercase tracking-tighter">Lesson {lesson.lessonNum}</span>
                          <h4 className="text-lg font-bold text-slate-700 group-hover:text-blue-700">{lesson.title[lang]}</h4>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  const activeTool = tempTool || { type: currentLesson?.toolType, data: currentLesson?.data };
  const allSteps = Object.values(LessonStep);
  const currentStepIndex = allSteps.indexOf(step);

  return (
    <div className={`h-screen flex flex-col bg-slate-50 ${lang === Language.Arabic ? 'rtl font-arabic' : 'font-quicksand'}`}>
      {/* Header compact */}
      <header className="bg-white p-4 shadow-sm border-b-2 border-pink-100 shrink-0 z-20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
             <div className="relative">
               <TeacherAvatar isSpeaking={isTeacherSpeaking} isThinking={isTeacherThinking} lang={lang} isListening={isListening} />
               <MuteButton />
             </div>
             <div>
               <h3 className="text-xl font-black text-blue-900 leading-tight">{currentLesson?.title[lang]}</h3>
               <p className="text-xs font-bold text-pink-500 uppercase tracking-widest">{step}</p>
             </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex gap-1">
              {allSteps.map((_, i) => (
                <div key={i} className={`h-2 w-6 rounded-full transition-all ${i <= currentStepIndex ? 'bg-pink-500' : 'bg-gray-200'}`}></div>
              ))}
            </div>
            <button onClick={goBackToBrowse} className="px-6 py-2 bg-gray-50 border border-gray-200 rounded-full font-bold text-gray-400 hover:bg-red-500 hover:text-white hover:border-red-600 transition-all text-sm flex items-center gap-2">
               {lang === Language.Arabic ? '← عودة' : '← Back'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col md:flex-row">
        {/* Sidebar for actions */}
        <aside className="w-full md:w-20 lg:w-24 bg-white border-b md:border-b-0 md:border-e border-slate-200 flex md:flex-col items-center justify-around md:justify-start gap-4 p-4 shrink-0 overflow-x-auto md:overflow-x-hidden">
           <button onClick={() => askAction('explain')} title={UI_STRINGS.askExplain[lang]} className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-yellow-100 text-yellow-600 hover:bg-yellow-500 hover:text-white transition-all flex items-center justify-center text-2xl shadow-sm">📖</button>
           <button onClick={() => askAction('clarify')} title={UI_STRINGS.askClarify[lang]} className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-blue-100 text-blue-600 hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center text-2xl shadow-sm">✨</button>
           <button onClick={() => askAction('exercise')} title={UI_STRINGS.askExplainExercise[lang]} className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-pink-100 text-pink-600 hover:bg-pink-500 hover:text-white transition-all flex items-center justify-center text-2xl shadow-sm">✏️</button>
           <button onClick={() => askAction('draw')} title={UI_STRINGS.askDraw[lang]} className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-indigo-100 text-indigo-600 hover:bg-indigo-500 hover:text-white transition-all flex items-center justify-center text-2xl shadow-sm">🎨</button>
           <button onClick={() => askAction('askMe')} title={UI_STRINGS.askMe[lang]} className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-green-100 text-green-600 hover:bg-green-500 hover:text-white transition-all flex items-center justify-center text-2xl shadow-sm">❓</button>
           <div className="md:mt-auto">
             <button onClick={startLiveSession} title={UI_STRINGS.micButton[lang]} className={`w-14 h-14 md:w-16 md:h-16 rounded-full shadow-lg transition-all flex items-center justify-center text-2xl ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
               {isListening ? '⏹' : '🎤'}
             </button>
           </div>
        </aside>

        {/* Dynamic Content Area */}
        <section className="flex-1 flex flex-col p-4 lg:p-6 overflow-y-auto scroll-smooth gap-4 md:gap-8">
          {/* Explanatory Box - Adjusted min-height to save space */}
          <div className="mt-4 md:mt-8 relative bg-white p-6 md:p-10 rounded-[2.5rem] shadow-2xl border-4 border-blue-50 min-h-[140px] md:min-h-[180px] flex items-start transition-all overflow-visible">
             <div className={`absolute -top-4 ${lang === Language.Arabic ? 'right-12 md:right-16' : 'left-12 md:left-16'} w-8 h-8 bg-white border-t-4 border-s-4 border-blue-50 rotate-45 z-10`}></div>
             
             <div className={`w-full text-xl md:text-2xl lg:text-3xl text-slate-800 font-bold leading-[1.6] ${lang === Language.Arabic ? 'text-right' : 'text-left'}`}>
               {teacherMsg || (lang === Language.Arabic ? "أنا جاهزة لشرح الدرس، اضغط على أي زر للمساعدة!" : "I'm ready to explain, click any button for help!")}
             </div>
          </div>

          {/* Interactive Tool Area - Managed min-height */}
          <div className="flex-1 flex items-center justify-center min-h-[350px] md:min-h-[450px] bg-white rounded-[2.5rem] shadow-sm border-2 border-slate-100 p-4 md:p-8">
            {currentLesson && (
              <div className="w-full flex justify-center h-full max-h-[600px]">
                {activeTool.type === 'counters' && <CounterBoard key={`${currentLesson.id}-${step}-counters`} target={activeTool.data.target} itemType={activeTool.data.items[0]} />}
                {activeTool.type === 'clock' && <ClockSimulator key={`${currentLesson.id}-${step}-clock`} />}
                {activeTool.type === 'whiteboard' && <Whiteboard key={`${currentLesson.id}-${step}-whiteboard`} title={activeTool.data.title} elements={activeTool.data.elements} lang={lang} onSendToTeacher={handleStudentDrawingAnalysis} />}
                {activeTool.type === 'graph' && (
                  <div key={`${currentLesson.id}-${step}-graph`} className="w-full h-full min-h-[300px] bg-slate-50 p-6 rounded-[2.5rem] border-2 border-slate-100 shadow-inner">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activeTool.data.labels?.map((l: string, i: number) => ({ name: l, value: activeTool.data.values[i] })) || []}>
                        <XAxis dataKey="name" tick={{fontSize: 10, fontWeight: 'bold'}} /><YAxis tick={{fontSize: 10}} /><Tooltip />
                        <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={40}>
                          {activeTool.data.values?.map((_:any, index:number) => <Cell key={`cell-${index}`} fill={['#3B82F6', '#EC4899', '#10B981', '#F59E0B'][index % 4]} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Navigation Controls */}
          <div className="flex justify-between items-center py-4 px-2 shrink-0">
            <button 
              onClick={() => { if (currentStepIndex > 0) setStep(allSteps[currentStepIndex - 1]); setTempTool(null); setTeacherMsg(''); stopAllSpeech(); }} 
              disabled={currentStepIndex === 0} 
              className={`px-8 md:px-12 py-3 md:py-5 rounded-xl md:rounded-2xl font-bold border-b-4 transition-all flex items-center gap-2 md:gap-3 ${currentStepIndex === 0 ? 'opacity-30 cursor-not-allowed bg-gray-100 text-gray-400' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50 shadow-md hover:shadow-lg'}`}
            >
              <span className="text-xl md:text-2xl">{lang === Language.Arabic ? '→' : '←'}</span>
              <span className="text-sm md:text-base">{UI_STRINGS.back[lang]}</span>
            </button>
            <button 
              onClick={() => { if (currentStepIndex < allSteps.length - 1) setStep(allSteps[currentStepIndex + 1]); else goBackToBrowse(); setTempTool(null); setTeacherMsg(''); stopAllSpeech(); }} 
              className="px-10 md:px-16 py-4 md:py-6 bg-pink-500 text-white font-black text-xl md:text-2xl rounded-xl md:rounded-2xl shadow-xl border-b-4 border-pink-700 hover:bg-pink-600 hover:-translate-y-1 active:translate-y-0.5 active:border-b-0 transition-all flex items-center gap-2 md:gap-3"
            >
              <span className="text-sm md:text-xl">{currentStepIndex === allSteps.length - 1 ? UI_STRINGS.finish[lang] : UI_STRINGS.next[lang]}</span>
              <span className="text-xl md:text-3xl">{lang === Language.Arabic ? '←' : '→'}</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
