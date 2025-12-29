
import React, { useRef, useEffect, useState } from 'react';

interface Element {
  type: 'text' | 'icon';
  content: string;
  x: number;
  y: number;
}

interface Props {
  elements?: Element[];
  title?: string;
  onSendToTeacher?: (imageData: string) => void;
  lang?: 'AR' | 'EN';
}

export const Whiteboard: React.FC<Props> = ({ elements = [], title = "Virtual Whiteboard", onSendToTeacher, lang = 'AR' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pencil' | 'eraser'>('pencil');
  const [color, setColor] = useState('#1e293b'); // slate-800

  // Initialize canvas background and draw teacher elements
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill background only once if it's the first render
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw teacher elements as "stickers"
    elements.forEach(el => {
      ctx.font = el.type === 'text' ? 'bold 28px Cairo, sans-serif' : '56px serif';
      ctx.fillStyle = '#be185d'; // pink-700
      ctx.textAlign = 'center';
      const xPos = (el.x / 100) * canvas.width;
      const yPos = (el.y / 100) * canvas.height;
      ctx.fillText(el.content, xPos, yPos);
    });
  }, [elements]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDrawing(true);
    draw(e, true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.beginPath();
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent, isStarting: boolean = false) => {
    if (!isDrawing && !isStarting) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    
    // Get raw coordinates
    const clientX = ('touches' in e) ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = ('touches' in e) ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    // Map screen coordinates to internal canvas resolution (1000x600)
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);

    ctx.lineWidth = tool === 'eraser' ? 40 : 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = tool === 'eraser' ? '#f8fafc' : color;

    if (isStarting) {
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const clearBoard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Redraw base elements
    elements.forEach(el => {
      ctx.font = el.type === 'text' ? 'bold 28px Cairo, sans-serif' : '56px serif';
      ctx.fillStyle = '#be185d';
      ctx.textAlign = 'center';
      ctx.fillText(el.content, (el.x / 100) * canvas.width, (el.y / 100) * canvas.height);
    });
  };

  const handleSend = () => {
    if (canvasRef.current && onSendToTeacher) {
      // Small delay to ensure any active drawing finishes
      onSendToTeacher(canvasRef.current.toDataURL('image/png'));
    }
  };

  return (
    <div className="w-full h-full min-h-[350px] md:min-h-[400px] flex flex-col bg-white rounded-[2rem] border-4 md:border-8 border-slate-800 shadow-2xl relative overflow-hidden font-arabic select-none">
      {/* Board Header - More compact */}
      <div className="bg-slate-800 p-2 md:p-3 text-white flex justify-between items-center px-4 md:px-8 shrink-0">
        <div className="flex items-center gap-2 md:gap-4">
           <span className="font-bold text-sm md:text-lg whitespace-nowrap overflow-hidden text-ellipsis max-w-[150px]">{title}</span>
           <div className="flex gap-1 md:gap-2">
             <button onClick={() => setTool('pencil')} className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border-2 transition-all ${tool === 'pencil' ? 'bg-blue-500 border-white scale-110' : 'bg-slate-700 border-transparent hover:bg-slate-600'}`}>✏️</button>
             <button onClick={() => setTool('eraser')} className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border-2 transition-all ${tool === 'eraser' ? 'bg-red-500 border-white scale-110' : 'bg-slate-700 border-transparent hover:bg-slate-600'}`}>🧽</button>
             <button onClick={clearBoard} className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-slate-700 border-2 border-transparent hover:bg-slate-600">🗑️</button>
           </div>
        </div>
        
        <div className="flex gap-2 md:gap-4 items-center">
           <button 
             onClick={handleSend}
             className="bg-green-500 hover:bg-green-600 text-white font-bold px-3 md:px-6 py-1 md:py-2 rounded-full shadow-lg transition-all active:scale-95 border-b-2 md:border-b-4 border-green-700 text-xs md:text-sm"
           >
             {lang === 'AR' ? 'أريني ميس سارة!' : 'Show Miss Sara!'}
           </button>
           <div className="hidden sm:flex gap-1 md:gap-2 items-center">
              <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-red-400"></div>
              <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-yellow-400"></div>
              <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-green-400"></div>
           </div>
        </div>
      </div>

      {/* Board Content */}
      <div className="flex-1 bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <canvas 
          ref={canvasRef}
          width={1000}
          height={600}
          className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseMove={(e) => draw(e)}
          onMouseOut={stopDrawing}
          onTouchStart={startDrawing}
          onTouchEnd={stopDrawing}
          onTouchMove={(e) => draw(e)}
          style={{ background: 'transparent' }}
        />
      </div>

      {/* Tray with colors - More compact */}
      <div className="bg-slate-200 h-10 md:h-12 w-4/5 md:w-2/3 mx-auto rounded-t-2xl shrink-0 shadow-inner flex items-center justify-center gap-3 md:gap-6 px-4 md:px-10 border-x-2 md:border-x-4 border-t-2 md:border-t-4 border-slate-300">
         {[
           {c: '#1e293b', n: 'أسود'},
           {c: '#ef4444', n: 'أحمر'},
           {c: '#3b82f6', n: 'أزرق'},
           {c: '#10b981', n: 'أخضر'},
           {c: '#f59e0b', n: 'برتقالي'}
         ].map(item => (
           <button 
             key={item.c} 
             onClick={() => { setColor(item.c); setTool('pencil'); }}
             className={`w-6 h-6 md:w-8 md:h-8 rounded-full border-2 shadow-sm transition-all hover:scale-125 ${color === item.c && tool === 'pencil' ? 'border-white scale-125 ring-2 ring-slate-400 shadow-lg' : 'border-transparent'}`}
             style={{ backgroundColor: item.c }}
             title={item.n}
           />
         ))}
      </div>
    </div>
  );
};
