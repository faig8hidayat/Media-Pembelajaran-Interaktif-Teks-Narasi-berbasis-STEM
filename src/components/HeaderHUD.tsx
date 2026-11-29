import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { GameState, GraphicsQuality, ScreenId } from '../types/game';

interface HeaderHUDProps {
  state: GameState;
  currentScreen: ScreenId;
  audioEnabled: boolean;
  quality: GraphicsQuality;
  onNavigate: (screen: ScreenId) => void;
  onToggleAudio: () => void;
  onQualityChange: (q: GraphicsQuality) => void;
}

export const HeaderHUD: React.FC<HeaderHUDProps> = ({
  state,
  currentScreen,
  audioEnabled,
  quality,
  onNavigate,
  onToggleAudio,
  onQualityChange,
}) => {
  const currentHp = Math.max(100, Math.min(1000, state.hp || 1000));
  const hpPct = Math.round((currentHp / 1000) * 100);

  const milestones =
    state.completedScenes.length +
    (state.storyboardCompleted ? 1 : 0) +
    (state.examCompleted ? 1 : 0);
  const syncPct = Math.min(100, Math.round((milestones / 7) * 100));

  const navItems: { id: ScreenId; label: string }[] = [
    { id: 'opening', label: 'Beranda' },
    { id: 'materials', label: 'Materi' },
    { id: 'mission-map', label: 'Peta Misi' },
    { id: 'storyboard-game', label: 'Storyboard' },
    { id: 'results', label: 'Hasil' },
  ];

  const hpBarColor =
    hpPct > 50
      ? 'bg-emerald-400'
      : hpPct > 25
      ? 'bg-amber-400'
      : 'bg-rose-500';

  return (
    <header className="sticky top-0 z-40 bg-[#070d1b]/95 border-b border-cyan-500/25 px-4 sm:px-6 py-2.5 no-print">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand + Compact Player Metrics */}
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          <button
            onClick={() => onNavigate('opening')}
            className="font-display font-bold text-base sm:text-lg tracking-tight text-white hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Detektif Cerita STEM
          </button>

          <div className="hidden xl:flex items-center gap-2.5 pl-3 border-l border-slate-800 text-xs">
            <span className="text-slate-300 font-medium truncate max-w-[140px]">
              {state.studentName ? `${state.studentName} · ${state.studentClass}` : 'Siswa IX'}
            </span>
            <span className="text-slate-600" aria-hidden="true">/</span>
            <div className="flex items-center gap-1.5">
              <div className="w-16 h-2 bg-slate-800 sao-hp-frame overflow-hidden">
                <div className={`h-full ${hpBarColor} transition-all`} style={{ width: `${hpPct}%` }} />
              </div>
              <span className="font-mono-num text-[11px] text-emerald-300">{currentHp} HP</span>
            </div>
            <span className="text-slate-600" aria-hidden="true">/</span>
            <span className="font-mono-num text-amber-300 font-semibold">{state.score} XP</span>
            <span className="text-slate-600" aria-hidden="true">/</span>
            <span className="font-mono-num text-cyan-300">{syncPct}%</span>
          </div>
        </div>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-5 text-sm font-medium">
          {navItems.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'text-cyan-300 border-cyan-400'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Controls + Primary Quick Action */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="xl:hidden font-mono-num text-xs font-semibold text-amber-300 px-2 py-1 bg-slate-900 rounded border border-slate-800">
            {state.score} XP
          </span>

          <select
            aria-label="Kualitas Grafis 3D"
            value={quality}
            onChange={(e) => onQualityChange(e.target.value as GraphicsQuality)}
            className="hidden sm:block bg-slate-900 text-xs font-medium text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-400 cursor-pointer"
          >
            <option value="high">3D: Tinggi</option>
            <option value="medium">3D: Sedang</option>
            <option value="low">3D: Hemat</option>
          </select>

          <button
            onClick={onToggleAudio}
            aria-label={audioEnabled ? 'Matikan suara' : 'Aktifkan suara'}
            title={audioEnabled ? 'Matikan Suara & Narasi' : 'Aktifkan Suara & Narasi'}
            className="p-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-cyan-300 transition-colors cursor-pointer"
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-400" />}
          </button>

          <button
            onClick={() => onNavigate('mission-map')}
            className="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Peta Misi
          </button>
        </div>
      </div>
    </header>
  );
};
