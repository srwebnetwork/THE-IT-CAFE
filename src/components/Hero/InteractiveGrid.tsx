import React, { useState, useEffect, useRef } from 'react';

interface InteractiveGridProps {
  className?: string;
}

export const InteractiveGrid: React.FC<InteractiveGridProps> = ({
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ cols: 28, rows: 12 });

  // Pre-seeded active cells matching the modern design
  const [activeCells, setActiveCells] = useState<Set<string>>(new Set([
    '2-4',
    '3-4',
    '2-5',
    '3-18',
    '2-19'
  ]));

  useEffect(() => {
    if (!containerRef.current) return;

    const updateGrid = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth || window.innerWidth;
      const height = containerRef.current.clientHeight || 600;
      
      // Target square cells of around 50px
      const targetSize = width > 1600 ? 54 : 48;
      const calculatedCols = Math.max(14, Math.floor(width / targetSize));
      const calculatedRows = Math.max(8, Math.floor(height / targetSize));
      
      setDimensions({ cols: calculatedCols, rows: calculatedRows });
    };

    updateGrid();
    const observer = new ResizeObserver(() => {
      updateGrid();
    });

    observer.observe(containerRef.current);
    window.addEventListener('resize', updateGrid);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateGrid);
    };
  }, []);

  const toggleCell = (key: string) => {
    setActiveCells((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const { cols, rows } = dimensions;

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        maskImage: 'radial-gradient(ellipse 90% 85% at 50% 30%, black 50%, rgba(0,0,0,0.5) 80%, transparent 100%), linear-gradient(to bottom, black 75%, transparent 98%)',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 85% at 50% 30%, black 50%, rgba(0,0,0,0.5) 80%, transparent 100%), linear-gradient(to bottom, black 75%, transparent 98%)',
        maskComposite: 'intersect',
        WebkitMaskComposite: 'source-in'
      }}
      aria-hidden="true"
    >
      {/* Modern micro-dot ambient pattern in the background */}
      <div 
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage: 'radial-gradient(#794AFF 0.75px, transparent 0.75px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* Dynamic, fully responsive grid wrapper */}
      <div 
        className="w-full h-full grid relative"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`
        }}
      >
        {Array.from({ length: rows * cols }).map((_, idx) => {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          const key = `${r}-${c}`;
          const isActive = activeCells.has(key);
          const isCornerBeacon = key === '2-4';

          return (
            <div
              key={key}
              onClick={() => toggleCell(key)}
              className={`pointer-events-auto relative border border-slate-200/40 transition-all duration-300 cursor-pointer group ${
                isActive
                  ? 'border-2 border-[#794AFF] bg-[#794AFF]/[0.09] shadow-[0_0_18px_rgba(121,74,255,0.22)] z-10'
                  : 'hover:border-[#794AFF]/50 hover:bg-[#794AFF]/[0.04] hover:shadow-[0_0_12px_rgba(121,74,255,0.12)]'
              }`}
              title="Click to toggle cell highlight"
            >
              {/* Subtle intersection crosshair (+) on active or hovered cells */}
              <div 
                className={`absolute -top-1 -left-1 w-2 h-2 pointer-events-none transition-opacity duration-200 ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                }`}
              >
                <div className="absolute top-[3px] left-0 right-0 h-[1.5px] bg-[#794AFF]" />
                <div className="absolute left-[3px] top-0 bottom-0 w-[1.5px] bg-[#794AFF]" />
              </div>

              {/* Pulsing beacon ping on primary active cell */}
              {isActive && isCornerBeacon && (
                <div className="absolute top-1.5 right-1.5 w-2 h-2 pointer-events-none">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#794AFF] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#794AFF]" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
