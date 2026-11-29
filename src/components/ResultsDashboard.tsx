import React from 'react';
import { Printer, RotateCcw, Map } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GameState } from '../types/game';

interface ResultsDashboardProps {
  state: GameState;
  onSaveReflection: (text: string) => void;
  onResetAll: () => void;
  onBackToMap: () => void;
}

const STEM_BAR_COLORS: Record<'Science' | 'Technology' | 'Engineering' | 'Mathematics', string> = {
  Science: '#22d3ee',
  Technology: '#38bdf8',
  Engineering: '#f59e0b',
  Mathematics: '#34d399',
};

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  state,
  onSaveReflection,
  onResetAll,
  onBackToMap,
}) => {
  const totalAnswered = state.correctCount + state.wrongCount;
  const accuracyPct = totalAnswered > 0 ? Math.round((state.correctCount / totalAnswered) * 100) : 0;
  const finalGrade = state.examCompleted ? state.examScore : accuracyPct;

  let predicate = 'Perlu Bimbingan';
  let badgeTitle = 'Calon Detektif Sastra & STEM';
  let badgeClass = 'text-rose-300 border-rose-500/40 bg-rose-500/10';

  if (finalGrade >= 90) {
    predicate = 'Sangat Baik';
    badgeTitle = 'Detektif Utama Sastra & STEM';
    badgeClass = 'text-amber-300 border-amber-400/50 bg-amber-500/15';
  } else if (finalGrade >= 80) {
    predicate = 'Baik';
    badgeTitle = 'Detektif Senior';
    badgeClass = 'text-cyan-300 border-cyan-400/50 bg-cyan-500/15';
  } else if (finalGrade >= 70) {
    predicate = 'Cukup';
    badgeTitle = 'Detektif Muda';
    badgeClass = 'text-emerald-300 border-emerald-400/50 bg-emerald-500/15';
  }

  const weakElements = Object.entries(state.elementMastery)
    .filter(([, stat]) => stat.total > 0 && stat.correct / stat.total < 0.7)
    .map(([name]) => name);

  const stemChartData = (
    ['Science', 'Technology', 'Engineering', 'Mathematics'] as const
  ).map((pillar) => {
    const stat = state.stemMastery[pillar] || { correct: 0, total: 0 };
    const masteryPct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
    return {
      pillar,
      shortLabel: pillar === 'Engineering' ? 'Eng.' : pillar === 'Mathematics' ? 'Math' : pillar === 'Technology' ? 'Tech' : 'Science',
      masteryPct,
      correct: stat.correct,
      total: stat.total,
      color: STEM_BAR_COLORS[pillar],
    };
  });

  return (
    <div className="max-w-5xl mx-auto w-full">
      <div className="hud-panel rounded-2xl p-6 sm:p-9 space-y-7">
        {/* Certificate Header */}
        <div className="text-center border-b border-slate-800 pb-6">
          <div className={`inline-block px-4 py-1 rounded-lg text-xs font-semibold border ${badgeClass} mb-3`}>
            Predikat: {predicate} · {badgeTitle}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white print-text-dark">
            Laporan Hasil Belajar &amp; Sertifikat Detektif STEM
          </h2>
          <p className="text-sm text-slate-300 print-text-dark mt-2">
            Peserta Didik: <strong className="text-cyan-300 print-text-dark">{state.studentName || 'Detektif Siswa'}</strong>
            <span className="mx-2 text-slate-600">·</span>
            Kelas <strong className="text-amber-300 print-text-dark">{state.studentClass}</strong>
          </p>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="hud-card rounded-xl p-4 text-center">
            <span className="text-xs text-slate-400 print-text-dark block">Nilai Evaluasi Akhir</span>
            <span className="font-mono-num text-3xl sm:text-4xl font-bold text-amber-300 print-text-dark mt-1 block">
              {finalGrade}
            </span>
            <span className="text-[11px] text-slate-400">Skala 0–100</span>
          </div>
          <div className="hud-card rounded-xl p-4 text-center">
            <span className="text-xs text-slate-400 print-text-dark block">Total Poin Game</span>
            <span className="font-mono-num text-3xl sm:text-4xl font-bold text-cyan-300 print-text-dark mt-1 block">
              {state.score}
            </span>
            <span className="text-[11px] text-slate-400">XP Investigasi</span>
          </div>
          <div className="hud-card rounded-xl p-4 text-center">
            <span className="text-xs text-slate-400 print-text-dark block">Akurasi Jawaban</span>
            <span className="font-mono-num text-2xl sm:text-3xl font-bold text-emerald-300 print-text-dark mt-1.5 block">
              {state.correctCount} <span className="text-slate-500 text-base">/</span>{' '}
              <span className="text-rose-400">{state.wrongCount}</span>
            </span>
            <span className="text-[11px] text-slate-400">Akurasi {accuracyPct}%</span>
          </div>
          <div className="hud-card rounded-xl p-4 text-center">
            <span className="text-xs text-slate-400 print-text-dark block">Misi 3D &amp; Lab STEM</span>
            <span className="font-mono-num text-3xl sm:text-4xl font-bold text-sky-300 print-text-dark mt-1 block">
              {state.completedScenes.length}/5
            </span>
            <span className="text-[11px] text-slate-400">
              Lab STEM: {state.completedStemLabs.length}/5 · Storyboard: {state.storyboardCompleted ? 'Tuntas' : 'Belum'}
            </span>
          </div>
        </div>

        {/* Intrinsic Elements + STEM Pillar Mastery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5">
            <h3 className="font-display text-sm font-bold text-cyan-300 mb-3">
              Penguasaan 8 Unsur Intrinsik
            </h3>
            <div className="space-y-2.5">
              {Object.entries(state.elementMastery).map(([elName, stat]) => {
                const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 100;
                return (
                  <div key={elName}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-slate-200 print-text-dark">{elName}</span>
                      <span className={`font-mono-num font-bold ${pct >= 70 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {stat.total > 0 ? `${pct}% (${stat.correct}/${stat.total})` : 'Tereksplorasi'}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${pct >= 70 ? 'bg-cyan-400' : 'bg-amber-400'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {/* STEM Pillars Mastery BarChart + Breakdown */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-amber-300">
                  Perbandingan Penguasaan 4 Pilar STEM
                </h3>
                <span className="text-[11px] font-mono-num text-slate-400">Persentase (%)</span>
              </div>

              <div className="w-full h-56" aria-label="Diagram batang penguasaan 4 pilar STEM">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={stemChartData}
                    margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis
                      dataKey="shortLabel"
                      tick={{ fill: '#cbd5e1', fontSize: 12 }}
                      axisLine={{ stroke: '#334155' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      ticks={[0, 25, 50, 75, 100]}
                      unit="%"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(148, 163, 184, 0.08)' }}
                      content={({ active, payload }) => {
                        if (!active || !payload || !payload.length) return null;
                        const item = payload[0].payload as (typeof stemChartData)[number];
                        return (
                          <div className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 shadow-xl text-xs">
                            <div className="font-display font-bold text-white">{item.pillar}</div>
                            <div className="font-mono-num font-bold mt-0.5" style={{ color: item.color }}>
                              Penguasaan: {item.masteryPct}%
                            </div>
                            <div className="text-slate-400 mt-0.5">
                              {item.total > 0
                                ? `${item.correct} dari ${item.total} tantangan tepat`
                                : 'Belum ada tantangan diuji'}
                            </div>
                          </div>
                        );
                      }}
                    />
                    <Bar dataKey="masteryPct" radius={[6, 6, 0, 0]} maxBarSize={48}>
                      {stemChartData.map((entry) => (
                        <Cell key={entry.pillar} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {stemChartData.map((item) => (
                  <div
                    key={item.pillar}
                    className="bg-slate-900 rounded-lg px-3 py-2 border border-slate-800 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white print-text-dark truncate">
                        {item.pillar}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {item.total > 0 ? `${item.correct}/${item.total} tepat` : 'Belum diuji'}
                      </div>
                    </div>
                    <div
                      className="font-mono-num text-sm font-bold shrink-0"
                      style={{ color: item.color }}
                    >
                      {item.masteryPct}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5">
              <h3 className="font-display text-sm font-bold text-emerald-300 mb-1.5">
                Rekomendasi Tindak Lanjut
              </h3>
              {weakElements.length > 0 ? (
                <p className="text-xs sm:text-sm text-slate-200 print-text-dark leading-relaxed">
                  Pelajari kembali bagian <strong className="text-amber-300">{weakElements.join(', ')}</strong> di menu Materi dan ulangi simulasi Lab STEM terkait untuk mempertajam pemahamanmu.
                </p>
              ) : (
                <p className="text-xs sm:text-sm text-emerald-200 print-text-dark leading-relaxed">
                  Luar biasa! Kamu berhasil menghubungkan seluruh 8 unsur intrinsik teks narasi dengan nalar ilmiah pendekatan STEM.
                </p>
              )}
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5">
              <label
                htmlFor="student-reflection"
                className="block font-display text-xs font-bold text-slate-300 mb-2"
              >
                Refleksi Pembelajaran Siswa
              </label>
              <textarea
                id="student-reflection"
                rows={2}
                value={state.reflectionText}
                onChange={(e) => onSaveReflection(e.target.value)}
                placeholder="Tuliskan keterkaitan paling menarik antara unsur intrinsik cerita dan sains/teknologi/matematika yang kamu pelajari hari ini..."
                className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-lg p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={onResetAll}
            className="px-4 py-2.5 rounded-lg bg-rose-950/70 hover:bg-rose-900 border border-rose-500/40 text-rose-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset &amp; Main Ulang</span>
          </button>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onBackToMap}
              className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Map className="w-3.5 h-3.5" />
              <span>Kembali ke Peta Misi</span>
            </button>
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Simpan Laporan PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
