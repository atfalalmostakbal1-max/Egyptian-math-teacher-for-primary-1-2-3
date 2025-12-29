
import React from 'react';
import { UI_STRINGS } from '../constants';
import { Language } from '../types';

interface Props {
  isSpeaking: boolean;
  isThinking: boolean;
  isListening?: boolean;
  lang: Language;
}

export const TeacherAvatar: React.FC<Props> = ({ isSpeaking, isThinking, isListening, lang }) => {
  let statusText = UI_STRINGS.statusIdle[lang];
  if (isThinking) statusText = UI_STRINGS.statusThinking[lang];
  if (isSpeaking) statusText = UI_STRINGS.statusSpeaking[lang];
  if (isListening) statusText = UI_STRINGS.statusListening[lang];

  return (
    <div className="flex flex-col items-center gap-3 flex-shrink-0">
      <div className={`relative w-28 h-28 md:w-32 md:h-32 rounded-full border-4 shadow-xl overflow-hidden bg-white transition-all duration-500 
        ${isSpeaking ? 'scale-105 border-pink-400 shadow-[0_0_30px_rgba(236,72,153,0.5)]' : 'scale-100 border-white'}
        ${isThinking ? 'border-yellow-300 animate-pulse' : ''}
        ${isListening ? 'border-red-400 shadow-[0_0_30px_rgba(239,68,68,0.4)]' : ''}
      `}>
        <img 
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300" 
          alt="Miss Sara"
          className={`w-full h-full object-cover transition-transform duration-500 ${isSpeaking ? 'scale-110' : 'scale-100'}`}
        />
        
        {isThinking && (
          <div className="absolute inset-0 bg-yellow-400/10 flex items-center justify-center">
             <div className="flex gap-1">
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce" style={{animationDelay: '200ms'}}></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce" style={{animationDelay: '400ms'}}></div>
             </div>
          </div>
        )}

        {isListening && (
          <div className="absolute inset-0 bg-red-500/10 flex items-center justify-center">
             <div className="relative w-12 h-12">
                <div className="absolute inset-0 border-4 border-red-500 rounded-full animate-ping"></div>
                <div className="absolute inset-2 border-2 border-red-400 rounded-full"></div>
             </div>
          </div>
        )}

        {isSpeaking && (
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-pink-500/30 backdrop-blur-sm flex items-center justify-center gap-1 px-2">
             <div className="w-1 bg-white animate-bounce h-2" style={{animationDuration: '0.5s'}}></div>
             <div className="w-1 bg-white animate-bounce h-4" style={{animationDuration: '0.7s'}}></div>
             <div className="w-1 bg-white animate-bounce h-3" style={{animationDuration: '0.4s'}}></div>
             <div className="w-1 bg-white animate-bounce h-5" style={{animationDuration: '0.6s'}}></div>
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-1">
        <div className="bg-white px-4 py-1.5 rounded-full shadow-md text-xs md:text-sm font-bold text-pink-600 border border-pink-50 flex items-center gap-2 whitespace-nowrap">
          <span className={`w-2 h-2 rounded-full shrink-0 ${isSpeaking ? 'bg-pink-500 animate-ping' : isThinking ? 'bg-yellow-400 animate-pulse' : isListening ? 'bg-red-500 animate-ping' : 'bg-green-500'}`}></span>
          <span>{lang === Language.Arabic ? 'ميس سارة معلمة الرياضيات' : 'Miss Sara - Math Teacher'}</span>
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{statusText}</span>
      </div>
    </div>
  );
};
