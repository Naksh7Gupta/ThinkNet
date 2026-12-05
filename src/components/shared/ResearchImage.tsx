import { useEffect, useState } from 'react';
import { Cpu, Maximize2, X } from 'lucide-react';

interface ResearchImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  interactive?: boolean;
}

export function ResearchImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-video',
  className = '',
  interactive = false,
}: ResearchImageProps) {
  const [failed, setFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  return (
    <>
      <figure
        className={`group/img relative overflow-hidden bg-[#0B0E17] ${aspectClass} ${className} ${
          interactive ? 'cursor-zoom-in' : ''
        }`}
        onClick={interactive && !failed ? () => setExpanded(true) : undefined}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] group-hover/img:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0B0E17] via-[#0F172A] to-[#07090E] p-6 text-center">
            <Cpu className="h-7 w-7 text-[#38BDF8]/70" />
            <span className="font-mono text-xs text-slate-400">{caption || alt}</span>
          </div>
        )}

        {/* Precision corner reticles revealed cleanly on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#38BDF8]/0 transition-colors duration-200 group-hover:border-[#38BDF8]/80 group-hover/img:border-[#38BDF8]/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#38BDF8]/0 transition-colors duration-200 group-hover:border-[#38BDF8]/80 group-hover/img:border-[#38BDF8]/80"
        />

        {interactive && !failed && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(true);
            }}
            aria-label={`Inspect visual: ${caption || alt}`}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[11px] text-slate-200 opacity-0 backdrop-blur-sm transition-all duration-200 hover:border-[#38BDF8] hover:text-white group-hover/img:opacity-100 focus-visible:opacity-100"
          >
            <Maximize2 className="h-3 w-3 text-[#38BDF8]" />
            <span>Inspect</span>
          </button>
        )}

        {caption && (
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-3 pt-8 text-xs text-slate-200">
            {caption}
          </figcaption>
        )}
      </figure>

      {/* Optical Lightbox Modal */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption || alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setExpanded(false)}
        >
          <div
            className="relative max-w-5xl w-full overflow-hidden rounded-lg border border-[#38BDF8]/40 bg-[#07090E] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
              <span className="font-mono text-xs text-[#38BDF8] truncate pr-4">
                {caption || 'ThinkNet Optical Inspection'}
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="inline-flex items-center gap-1.5 rounded border border-white/[0.12] bg-[#0B0E17] px-2.5 py-1 text-xs text-slate-300 hover:border-[#38BDF8] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                <span>Esc</span>
              </button>
            </div>
            <div className="bg-black">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <div className="border-t border-white/[0.08] px-4 py-3 text-xs text-slate-300">
              {alt}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
