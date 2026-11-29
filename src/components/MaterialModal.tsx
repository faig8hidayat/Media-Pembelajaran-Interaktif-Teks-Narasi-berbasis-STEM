import React from 'react';
import { Volume2, X } from 'lucide-react';
import { IntrinsicElement } from '../types/game';

interface MaterialModalProps {
  element: IntrinsicElement | null;
  onClose: () => void;
  onSpeak: (text: string) => void;
}

export const MaterialModal: React.FC<MaterialModalProps> = ({
  element,
  onClose,
  onSpeak,
}) => {
  if (!element) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85"
      onClick={onClose}
    >
      <div
        className="hud-panel max-w-xl w-full rounded-2xl p-6 border border-cyan-500/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <div className="text-xs font-medium text-cyan-300">
              {element.badge} · Keterkaitan STEM: {element.stemConnection.pillar}
            </div>
            <h3 className="font-display text-2xl font-bold text-white mt-0.5">{element.title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup materi"
            className="p-2 rounded-lg bg-slate-900 hover:bg-rose-600 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3.5 text-sm">
          <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800">
            <h4 className="text-xs font-bold text-cyan-300 mb-1">Pengertian</h4>
            <p className="text-slate-200 leading-relaxed">{element.definition}</p>
          </div>

          <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800">
            <h4 className="text-xs font-bold text-amber-300 mb-2">Jenis & Indikator Analisis</h4>
            <ul className="space-y-1.5 text-slate-200 text-xs sm:text-sm">
              {element.indicators.map((ind) => (
                <li key={ind} className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900/90 rounded-xl p-4 border border-cyan-500/30">
            <h4 className="text-xs font-bold text-emerald-300 mb-1">
              Keterkaitan dengan Pendekatan STEM ({element.stemConnection.pillar})
            </h4>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              {element.stemConnection.summary}
            </p>
          </div>

          <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 mb-1">Contoh Penerapan dalam Cerita</h4>
            <p className="text-slate-200 italic text-xs sm:text-sm leading-relaxed">
              "{element.example}"
            </p>
          </div>
        </div>

        <div className="mt-5 flex justify-between items-center gap-3">
          <button
            onClick={() =>
              onSpeak(`${element.title}. ${element.definition}. Kaitan STEM: ${element.stemConnection.summary}`)
            }
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center gap-2 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Dengarkan Penjelasan</span>
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
