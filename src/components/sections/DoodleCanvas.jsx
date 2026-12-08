import { useEffect, useRef, useState } from 'react';
import {
  MousePointer,
  Pencil,
  Eraser,
  Shapes,
  Type,
  PaintBucket,
  Undo2,
  Redo2,
  Trash2,
} from 'lucide-react';
import { cn } from '../../utils/cn';

const COLORS = ['#181818', '#D97736', '#6366F1', '#16A34A', '#E11D48'];

export default function DoodleCanvas() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);

  const [tool, setTool] = useState('pencil'); // 'select' | 'pencil' | 'eraser'
  const [color, setColor] = useState(COLORS[0]);
  const [showColors, setShowColors] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const syncHistoryFlags = () => {
    setCanUndo(historyIndexRef.current > 0);
    setCanRedo(historyIndexRef.current < historyRef.current.length - 1);
  };

  const saveSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const trimmed = historyRef.current.slice(0, historyIndexRef.current + 1);
    trimmed.push(snapshot);
    if (trimmed.length > 25) trimmed.shift();
    historyRef.current = trimmed;
    historyIndexRef.current = trimmed.length - 1;
    syncHistoryFlags();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const initCanvas = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const prevData =
        canvas.width > 0 && canvas.height > 0
          ? canvas.getContext('2d')?.getImageData(0, 0, canvas.width, canvas.height)
          : null;

      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (prevData && historyRef.current.length > 0) {
        ctx.putImageData(prevData, 0, 0);
      } else {
        historyRef.current = [ctx.getImageData(0, 0, canvas.width, canvas.height)];
        historyIndexRef.current = 0;
        syncHistoryFlags();
      }
    };

    initCanvas();
    window.addEventListener('resize', initCanvas);
    return () => window.removeEventListener('resize', initCanvas);
  }, []);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handleStart = (e) => {
    if (tool === 'select') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    isDrawingRef.current = true;
    lastPointRef.current = getPoint(e);
  };

  const handleMove = (e) => {
    if (!isDrawingRef.current || tool === 'select') return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const current = getPoint(e);
    ctx.save();
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 20;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.8;
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(current.x, current.y);
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = current;
  };

  const handleEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    saveSnapshot();
  };

  const handleUndo = () => {
    if (historyIndexRef.current <= 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    historyIndexRef.current -= 1;
    ctx.putImageData(historyRef.current[historyIndexRef.current], 0, 0);
    syncHistoryFlags();
  };

  const handleRedo = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    historyIndexRef.current += 1;
    ctx.putImageData(historyRef.current[historyIndexRef.current], 0, 0);
    syncHistoryFlags();
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    saveSnapshot();
  };

  const stampText = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const container = containerRef.current;
    if (!canvas || !ctx || !container) return;

    const words = ['Python', 'Django', 'LLMs', 'FastAPI', 'OpenCV'];
    const word = words[Math.floor(Math.random() * words.length)];
    const rect = container.getBoundingClientRect();
    const x = rect.width * (0.25 + Math.random() * 0.5);
    const y = rect.height * (0.35 + Math.random() * 0.45);

    ctx.save();
    ctx.font = '600 26px "Caveat", cursive';
    ctx.fillStyle = color;
    ctx.fillText(word, x, y);
    ctx.restore();
    saveSnapshot();
  };

  const stampShape = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const container = containerRef.current;
    if (!canvas || !ctx || !container) return;

    const rect = container.getBoundingClientRect();
    const x = rect.width * (0.25 + Math.random() * 0.5);
    const y = rect.height * (0.35 + Math.random() * 0.4);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    saveSnapshot();
  };

  return (
    <div
      ref={containerRef}
      className="relative max-w-[920px] mx-auto h-[320px] sm:h-[400px] rounded-[28px] dot-grid-canvas border border-black/[0.06] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.08)] overflow-hidden select-none"
    >
      {/* Floating Toolbar matching Framer canvas widget */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 bg-[#F8F7F3]/95 backdrop-blur border border-black/[0.06] rounded-2xl px-2.5 py-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.06)]">
        <button
          type="button"
          onClick={() => setTool('select')}
          title="Pointer"
          className={cn(
            'p-1.5 rounded-lg transition-colors',
            tool === 'select'
              ? 'bg-[#F3E2D4] text-[#D97736]'
              : 'text-[#666666] hover:text-[#181818] hover:bg-black/5'
          )}
        >
          <MousePointer className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setTool('pencil')}
          title="Draw"
          className={cn(
            'p-1.5 rounded-lg transition-colors',
            tool === 'pencil'
              ? 'bg-[#F3E2D4] text-[#D97736]'
              : 'text-[#666666] hover:text-[#181818] hover:bg-black/5'
          )}
        >
          <Pencil className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setTool('eraser')}
          title="Eraser"
          className={cn(
            'p-1.5 rounded-lg transition-colors',
            tool === 'eraser'
              ? 'bg-[#F3E2D4] text-[#D97736]'
              : 'text-[#666666] hover:text-[#181818] hover:bg-black/5'
          )}
        >
          <Eraser className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={stampShape}
          title="Add shape"
          className="p-1.5 rounded-lg text-[#666666] hover:text-[#181818] hover:bg-black/5 transition-colors"
        >
          <Shapes className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={stampText}
          title="Stamp tech tag"
          className="p-1.5 rounded-lg text-[#666666] hover:text-[#181818] hover:bg-black/5 transition-colors"
        >
          <Type className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setShowColors((prev) => !prev)}
          title="Color palette"
          className="p-1.5 rounded-lg text-[#666666] hover:text-[#181818] hover:bg-black/5 transition-colors"
        >
          <PaintBucket className="w-4 h-4" />
        </button>

        <div className="relative flex items-center px-1">
          <button
            type="button"
            onClick={() => setShowColors((prev) => !prev)}
            title="Active brush color"
            className="w-5 h-5 rounded-md border border-black/15 shadow-inner transition-transform hover:scale-110"
            style={{ backgroundColor: color }}
          />
          {showColors && (
            <div className="absolute top-9 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white border border-black/10 rounded-xl p-1.5 shadow-lg">
              {COLORS.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  onClick={() => {
                    setColor(swatch);
                    setTool('pencil');
                    setShowColors(false);
                  }}
                  className={cn(
                    'w-5 h-5 rounded-md border transition-transform hover:scale-110',
                    color === swatch ? 'border-black scale-110' : 'border-black/15'
                  )}
                  style={{ backgroundColor: swatch }}
                  aria-label={`Select color ${swatch}`}
                />
              ))}
            </div>
          )}
        </div>

        <span className="h-4 w-px bg-black/10 mx-0.5" />

        <button
          type="button"
          onClick={handleUndo}
          disabled={!canUndo}
          title="Undo"
          className="p-1.5 rounded-lg text-[#666666] hover:text-[#181818] hover:bg-black/5 disabled:opacity-35 disabled:pointer-events-none transition-colors"
        >
          <Undo2 className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleRedo}
          disabled={!canRedo}
          title="Redo"
          className="p-1.5 rounded-lg text-[#666666] hover:text-[#181818] hover:bg-black/5 disabled:opacity-35 disabled:pointer-events-none transition-colors"
        >
          <Redo2 className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleClear}
          title="Clear canvas"
          className="p-1.5 rounded-lg text-[#666666] hover:text-[#E11D48] hover:bg-red-50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Drawing Surface */}
      <canvas
        ref={canvasRef}
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        className={cn(
          'w-full h-full touch-none',
          tool === 'select' ? 'cursor-default' : 'cursor-crosshair'
        )}
      />
    </div>
  );
}
