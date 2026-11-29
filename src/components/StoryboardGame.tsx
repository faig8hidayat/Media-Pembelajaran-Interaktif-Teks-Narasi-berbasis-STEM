import React, { useMemo, useState } from 'react';
import { RotateCcw, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { STORY_SCENES } from '../data/curriculumData';
import { StemDiscipline } from '../types/game';

interface StoryboardGameProps {
  completed: boolean;
  onBackToMap: () => void;
  onSuccess: () => void;
  onFail: () => void;
  onProceedExam: () => void;
  onToast: (msg: string, type: 'success' | 'warning' | 'info') => void;
}

const INTRINSIC_TAGS = [
  'Latar & Sudut Pandang',
  'Tokoh & Penokohan',
  'Alur (Komplikasi) & Konflik Batin',
  'Tema & Bukti Tekstual',
  'Amanat (Pesan Moral)',
];

const STEM_TAGS: StemDiscipline[] = [
  'Science',
  'Technology',
  'Engineering',
  'Mathematics',
  'STEM Synthesis',
];

const STAGE_LABELS = [
  '1. Orientasi',
  '2. Awal Konflik',
  '3. Komplikasi',
  '4. Klimaks',
  '5. Resolusi',
];

export const StoryboardGame: React.FC<StoryboardGameProps> = ({
  completed,
  onBackToMap,
  onSuccess,
  onFail,
  onProceedExam,
  onToast,
}) => {
  const shuffledScenes = useMemo(
    () => [...STORY_SCENES].sort((a, b) => ((a.id * 7) % 5) - ((b.id * 7) % 5)),
    []
  );

  const [slots, setSlots] = useState<(number | null)[]>([null, null, null, null, null]);
  const [intrinsicTags, setIntrinsicTags] = useState<string[]>(['', '', '', '', '']);
  const [stemTags, setStemTags] = useState<string[]>(['', '', '', '', '']);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const placeCard = (sceneId: number, slotIdx: number) => {
    setSlots((prev) => {
      const cleaned = prev.map((id) => (id === sceneId ? null : id));
      cleaned[slotIdx] = sceneId;
      return cleaned;
    });
    setSelectedCard(null);
    setFeedback(null);
  };

  const removeCard = (slotIdx: number) => {
    setSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
    setFeedback(null);
  };

  const clearAll = () => {
    setSlots([null, null, null, null, null]);
    setIntrinsicTags(['', '', '', '', '']);
    setStemTags(['', '', '', '', '']);
    setSelectedCard(null);
    setFeedback(null);
  };

  const verifyBoard = () => {
    if (
      slots.includes(null) ||
      intrinsicTags.some((t) => !t) ||
      stemTags.some((s) => !s)
    ) {
      onToast(
        'Lengkapi semua 5 frame adegan, label Unsur Intrinsik, dan pilar STEM di setiap frame.',
        'warning'
      );
      return;
    }

    let exactMatches = 0;
    for (let i = 0; i < 5; i++) {
      const expected = STORY_SCENES[i];
      if (
        slots[i] === expected.id &&
        intrinsicTags[i] === expected.intrinsicFocus &&
        stemTags[i] === expected.stemFocus.pillar
      ) {
        exactMatches++;
      }
    }

    if (exactMatches === 5) {
      setFeedback({
        ok: true,
        msg: 'Sempurna! Kelima frame Storyboard tersusun tepat (Orientasi hingga Resolusi), lengkap dengan Unsur Intrinsik dan pilar STEM masing-masing (+30 XP).',
      });
      onSuccess();
    } else {
      setFeedback({
        ok: false,
        msg: `Baru ${exactMatches} dari 5 frame yang sesuai urutan adegan, unsur intrinsik, dan pilar STEM-nya. Perhatikan kronologi: Senja Sains Optik (1) -> Peta Teknologi Biner (2) -> Lorong Rekayasa Torsi (3) -> Menara Matematika Pendulum (4) -> Ikrar Sintesis STEM (5).`,
      });
      onFail();
    }
  };

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="hud-panel rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-medium text-amber-300">
              Permainan Utama · Integrasi Sastra &amp; STEM
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
              Papan Susun Storyboard 3D &amp; STEM
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Seret atau klik kartu adegan di bawah ke kotak Frame 1–5 sesuai urutan alur, lalu pilih Unsur Intrinsik dan pilar STEM yang sesuai.
            </p>
          </div>
          <button
            onClick={onBackToMap}
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 border border-slate-700 self-start cursor-pointer"
          >
            Kembali ke Peta Misi
          </button>
        </div>

        {/* Deck of Shuffled Scene Cards */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          <div className="text-xs font-semibold text-cyan-300 mb-3">
            Kartu Adegan Acak (Seret atau Klik untuk Memilih)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {shuffledScenes.map((sc) => {
              const placed = slots.includes(sc.id);
              const selected = selectedCard === sc.id;
              return (
                <div
                  key={sc.id}
                  draggable={!placed}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', String(sc.id));
                    setSelectedCard(sc.id);
                  }}
                  onClick={() => {
                    if (!placed) setSelectedCard(selected ? null : sc.id);
                  }}
                  className={`p-3 rounded-xl border transition select-none ${
                    placed
                      ? 'opacity-35 border-slate-800 bg-slate-950 cursor-not-allowed'
                      : selected
                      ? 'border-amber-400 bg-amber-500/15 cursor-pointer'
                      : 'border-cyan-500/35 bg-slate-900 hover:border-cyan-400 cursor-grab'
                  }`}
                >
                  <div className="text-[11px] text-cyan-300 font-medium">
                    {sc.stemFocus.pillar}
                  </div>
                  <div className="font-display text-sm font-bold text-white mt-0.5 leading-snug">
                    {sc.title}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">{sc.settingInfo.waktu}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5 Target Slots */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {[0, 1, 2, 3, 4].map((slotIdx) => {
            const sceneId = slots[slotIdx];
            const placedScene = sceneId ? STORY_SCENES.find((s) => s.id === sceneId) : null;
            return (
              <div
                key={slotIdx}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = Number(e.dataTransfer.getData('text/plain'));
                  if (!Number.isNaN(id)) placeCard(id, slotIdx);
                }}
                onClick={() => {
                  if (selectedCard !== null) placeCard(selectedCard, slotIdx);
                }}
                className={`hud-card rounded-xl p-3.5 flex flex-col justify-between min-h-[245px] border-dashed cursor-pointer ${
                  placedScene ? 'border-cyan-400/70' : 'border-slate-700 hover:border-amber-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-display font-bold text-amber-300">
                      {STAGE_LABELS[slotIdx]}
                    </span>
                    {placedScene && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeCard(slotIdx);
                        }}
                        aria-label={`Keluarkan kartu dari slot ${slotIdx + 1}`}
                        className="text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {placedScene ? (
                    <div className="bg-slate-950/90 rounded-lg p-2.5 border border-cyan-500/35 mb-3">
                      <div className="text-[10px] font-mono-num text-cyan-300">Frame #{slotIdx + 1}</div>
                      <div className="font-display text-xs sm:text-sm font-bold text-white mt-0.5">
                        {placedScene.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">{placedScene.settingInfo.waktu}</div>
                    </div>
                  ) : (
                    <div className="h-24 rounded-lg bg-slate-950/70 border border-slate-800 flex items-center justify-center text-center p-2 mb-3">
                      <span className="text-[11px] text-slate-400">
                        {selectedCard
                          ? 'Klik untuk menempatkan kartu'
                          : `Taruh Kartu Frame #${slotIdx + 1}`}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-300 mb-1">
                      Unsur Intrinsik Frame
                    </label>
                    <select
                      value={intrinsicTags[slotIdx]}
                      onChange={(e) => {
                        const val = e.target.value;
                        setIntrinsicTags((prev) => prev.map((t, i) => (i === slotIdx ? val : t)));
                        setFeedback(null);
                      }}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-[11px] text-white focus:border-cyan-400 focus:outline-none"
                    >
                      <option value="">-- Pilih Unsur --</option>
                      {INTRINSIC_TAGS.map((tag) => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-cyan-300 mb-1">
                      Pilar STEM Terkait
                    </label>
                    <select
                      value={stemTags[slotIdx]}
                      onChange={(e) => {
                        const val = e.target.value;
                        setStemTags((prev) => prev.map((t, i) => (i === slotIdx ? val : t)));
                        setFeedback(null);
                      }}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-[11px] text-white focus:border-cyan-400 focus:outline-none"
                    >
                      <option value="">-- Pilih STEM --</option>
                      {STEM_TAGS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {feedback && (
          <div
            className={`rounded-xl p-4 border text-xs sm:text-sm ${
              feedback.ok
                ? 'bg-emerald-950/70 border-emerald-400 text-emerald-100'
                : 'bg-amber-950/70 border-amber-400 text-amber-100'
            }`}
          >
            {feedback.msg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <button
            onClick={clearAll}
            className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-300 border border-slate-700 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Kosongkan Papan</span>
          </button>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={verifyBoard}
              className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Periksa Susunan Storyboard</span>
            </button>
            {completed && (
              <button
                onClick={onProceedExam}
                className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <span>Lanjut Evaluasi Akhir</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
