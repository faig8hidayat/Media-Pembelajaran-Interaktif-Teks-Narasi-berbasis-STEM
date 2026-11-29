import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  FlaskConical,
  HelpCircle,
  Lock,
  Pause,
  Play,
  Sparkles,
  Unlock,
  Volume2,
  X,
} from 'lucide-react';
import { FinalExam } from './components/FinalExam';
import { HeaderHUD } from './components/HeaderHUD';
import { MaterialModal } from './components/MaterialModal';
import { ResultsDashboard } from './components/ResultsDashboard';
import { Scene3DCanvas } from './components/Scene3DCanvas';
import { StemLabWidget } from './components/StemLabWidget';
import { StoryboardGame } from './components/StoryboardGame';
import { INTRINSIC_ELEMENTS, STEM_PILLARS, STORY_SCENES } from './data/curriculumData';
import {
  CameraPreset,
  Clue3D,
  GameState,
  GraphicsQuality,
  IntrinsicElement,
  ScreenId,
  StemDiscipline,
  ToastMessage,
} from './types/game';
import { soundEngine } from './utils/soundEngine';

const STORAGE_KEY = 'mpi_detektif_cerita_stem_v2';

function createInitialState(): GameState {
  return {
    studentName: '',
    studentClass: 'IX-A',
    freeMode: false,
    hp: 1000,
    maxHp: 1000,
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    completedScenes: [],
    completedStemLabs: [],
    discoveredClues: {},
    storyboardCompleted: false,
    examCompleted: false,
    examScore: 0,
    elementMastery: {
      Tema: { correct: 0, total: 0 },
      Tokoh: { correct: 0, total: 0 },
      Penokohan: { correct: 0, total: 0 },
      Alur: { correct: 0, total: 0 },
      Latar: { correct: 0, total: 0 },
      'Sudut Pandang': { correct: 0, total: 0 },
      'Gaya Bahasa': { correct: 0, total: 0 },
      Amanat: { correct: 0, total: 0 },
    },
    stemMastery: {
      Science: { correct: 0, total: 0 },
      Technology: { correct: 0, total: 0 },
      Engineering: { correct: 0, total: 0 },
      Mathematics: { correct: 0, total: 0 },
    },
    reflectionText: '',
  };
}

function loadSavedState(): GameState {
  const base = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    return {
      ...base,
      ...parsed,
      elementMastery: { ...base.elementMastery, ...(parsed.elementMastery || {}) },
      stemMastery: { ...base.stemMastery, ...(parsed.stemMastery || {}) },
    };
  } catch {
    return base;
  }
}

export default function App() {
  const [state, setState] = useState<GameState>(loadSavedState);
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('opening');
  const [activeSceneId, setActiveSceneId] = useState<number>(1);
  const [sceneTab, setSceneTab] = useState<'story' | 'stem' | 'challenge'>('story');
  const [hideSceneOverlay, setHideSceneOverlay] = useState(false);

  // Opening inputs
  const [nameInput, setNameInput] = useState(state.studentName);
  const [classInput, setClassInput] = useState(state.studentClass);

  // Scene Challenge state
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    explanation?: string;
    hint?: string;
  } | null>(null);

  // 3D Controls
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [quality, setQuality] = useState<GraphicsQuality>('medium');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('wide');
  const [isPaused, setIsPaused] = useState(false);

  // Modals, Guide & Toasts
  const [modalElement, setModalElement] = useState<IntrinsicElement | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [guideText, setGuideText] = useState(
    'Masukkan nama dan kelasmu, lalu mulai misi untuk menjelajahi unsur intrinsik cerita dan laboratorium STEM 3D!'
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const addToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const navigate = (screen: ScreenId, opts?: { sceneId?: number; tab?: 'story' | 'stem' | 'challenge' }) => {
    soundEngine.playClick();
    soundEngine.stopSpeech();
    setCurrentScreen(screen);
    setHideSceneOverlay(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (opts?.sceneId) {
      setActiveSceneId(opts.sceneId);
      setQuestionIdx(0);
      setSelectedOpt(null);
      setFeedback(null);
    }
    if (opts?.tab) {
      setSceneTab(opts.tab);
    } else if (screen === 'story-stage') {
      setSceneTab('story');
    }

    const guideMessages: Record<ScreenId, string> = {
      opening: 'Lengkapi identitas siswa, lalu pilih "Mulai Investigasi" untuk memasuki dunia 3D Aincrad.',
      instructions: 'Pelajari alur belajar 5 langkah dan keterkaitan 4 pilar STEM sebelum memulai misi.',
      objectives: 'Cermati capaian kompetensi Bahasa Indonesia Kelas IX yang dipadukan dengan literasi STEM.',
      materials: 'Klik salah satu dari 8 kartu Unsur Intrinsik untuk membaca definisi, contoh, dan kaitannya dengan STEM.',
      'mission-map': 'Pilih Adegan 3D berurutan atau aktifkan Mode Bebas untuk langsung menguji semua lantai dan Lab STEM.',
      'story-stage':
        'Putar ruang 3D dengan menggeser layar, klik kristal bukti bercahaya, lalu buka Lab STEM dan Tantangan Detektif!',
      'storyboard-game':
        'Susun 5 frame adegan sesuai urutan alur cerita, lalu pasangkan Unsur Intrinsik dan Pilar STEM yang tepat.',
      'final-exam': 'Jawab 12 soal HOTS (Unsur Intrinsik & STEM) dengan teliti untuk meraih sertifikat kelulusan.',
      results: 'Lihat analisis penguasaan 8 unsur intrinsik & 4 pilar STEM, lalu simpan refleksi atau cetak laporan PDF.',
    };
    setGuideText(guideMessages[screen]);
  };

  const recordMastery = (
    elementKey: string,
    stemKey: StemDiscipline | undefined,
    isCorrect: boolean
  ) => {
    setState((prev) => {
      const nextEl = { ...prev.elementMastery };
      const matchedEl = Object.keys(nextEl).find((k) =>
        elementKey.toLowerCase().includes(k.toLowerCase())
      );
      if (matchedEl) {
        nextEl[matchedEl] = {
          total: nextEl[matchedEl].total + 1,
          correct: nextEl[matchedEl].correct + (isCorrect ? 1 : 0),
        };
      }

      const nextStem = { ...prev.stemMastery };
      if (
        stemKey === 'Science' ||
        stemKey === 'Technology' ||
        stemKey === 'Engineering' ||
        stemKey === 'Mathematics'
      ) {
        nextStem[stemKey] = {
          total: nextStem[stemKey].total + 1,
          correct: nextStem[stemKey].correct + (isCorrect ? 1 : 0),
        };
      }

      return { ...prev, elementMastery: nextEl, stemMastery: nextStem };
    });
  };

  const handleStartFromOpening = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim() || 'Detektif Muda IX';
    setState((prev) => ({
      ...prev,
      studentName: cleanName,
      studentClass: classInput,
    }));
    soundEngine.playSuccess();
    addToast(`Selamat datang, ${cleanName}! Misi Sastra & STEM dimulai.`, 'success');
    navigate('instructions');
  };

  const handleClueClick = (_sceneId: number, clue: Clue3D) => {
    const alreadyFound = !!state.discoveredClues[clue.id];
    if (!alreadyFound) {
      soundEngine.playClueFound();
      setState((prev) => ({
        ...prev,
        score: prev.score + 5,
        discoveredClues: { ...prev.discoveredClues, [clue.id]: true },
      }));
      addToast(`Petunjuk 3D ditemukan (+5 XP): ${clue.name}`, 'success');
    } else {
      soundEngine.playClick();
    }
    setGuideText(`${clue.name}: ${clue.hint} (${clue.stemFact})`);
    setGuideOpen(true);
  };

  const handleCompleteStemLab = (
    sceneId: number,
    pillar: 'Science' | 'Technology' | 'Engineering' | 'Mathematics'
  ) => {
    if (state.completedStemLabs.includes(sceneId)) return;
    soundEngine.playSuccess();
    setState((prev) => ({
      ...prev,
      score: prev.score + 15,
      completedStemLabs: [...prev.completedStemLabs, sceneId],
      stemMastery: {
        ...prev.stemMastery,
        [pillar]: {
          total: prev.stemMastery[pillar].total + 1,
          correct: prev.stemMastery[pillar].correct + 1,
        },
      },
    }));
    addToast(`Eksperimen STEM ${pillar} berhasil! (+15 XP)`, 'success');
  };

  const activeScene = STORY_SCENES.find((s) => s.id === activeSceneId) || STORY_SCENES[0];
  const currentQuestion = activeScene.challenge.questions[questionIdx];

  const handleSubmitChallenge = () => {
    if (selectedOpt === null) {
      addToast('Pilih salah satu jawaban (A, B, C, atau D) terlebih dahulu.', 'warning');
      return;
    }
    const isCorrect = selectedOpt === currentQuestion.correct;
    const stemTag =
      currentQuestion.category === 'Integrasi STEM'
        ? activeScene.stemFocus.pillar
        : undefined;

    recordMastery(activeScene.intrinsicFocus, stemTag, isCorrect);

    if (isCorrect) {
      soundEngine.playSuccess();
      setState((prev) => ({
        ...prev,
        score: prev.score + 15,
        correctCount: prev.correctCount + 1,
        hp: Math.min(1000, prev.hp + 50),
      }));
      setFeedback({ isCorrect: true, explanation: currentQuestion.explanation });
    } else {
      soundEngine.playError();
      setState((prev) => ({
        ...prev,
        wrongCount: prev.wrongCount + 1,
        hp: Math.max(150, prev.hp - 100),
      }));
      setFeedback({ isCorrect: false, hint: currentQuestion.hint });
    }
  };

  const handleNextChallenge = () => {
    soundEngine.playClick();
    if (questionIdx + 1 < activeScene.challenge.questions.length) {
      setQuestionIdx((q) => q + 1);
      setSelectedOpt(null);
      setFeedback(null);
    } else {
      if (!state.completedScenes.includes(activeScene.id)) {
        setState((prev) => ({
          ...prev,
          completedScenes: [...prev.completedScenes, activeScene.id],
          score: prev.score + 10,
        }));
      }
      if (activeScene.id < 5) {
        navigate('story-stage', { sceneId: activeScene.id + 1, tab: 'story' });
      } else {
        addToast('Semua 5 Adegan 3D tuntas! Lanjut menyusun Papan Storyboard.', 'success');
        navigate('storyboard-game');
      }
    }
  };

  const handlePlaySceneNarration = () => {
    const script = `${activeScene.title}. ${activeScene.narrativeText} ${activeScene.dialogues
      .map((d) => `${d.speaker} berkata: ${d.line.replace(/"/g, '')}`)
      .join(' ')}`;
    addToast('Memutar narasi suara cerita...', 'info');
    soundEngine.speakIndonesian(script);
  };

  const handleResetAll = () => {
    soundEngine.playClick();
    localStorage.removeItem(STORAGE_KEY);
    const fresh = createInitialState();
    setState(fresh);
    setNameInput('');
    setClassInput('IX-A');
    addToast('Progres belajar diatur ulang.', 'info');
    navigate('opening');
  };

  const allScenesDone = state.completedScenes.length >= 5;

  return (
    <div className="min-h-screen flex flex-col relative text-slate-100">
      {/* Persistent Isolated 3D WebGL Background & Interactive Stage */}
      <Scene3DCanvas
        mode={currentScreen === 'story-stage' ? 'story' : 'hub'}
        activeSceneId={activeSceneId}
        cameraPreset={cameraPreset}
        quality={quality}
        isPaused={isPaused}
        onClueClick={handleClueClick}
      />

      {/* Top Navigation HUD */}
      <HeaderHUD
        state={state}
        currentScreen={currentScreen}
        audioEnabled={audioEnabled}
        quality={quality}
        onNavigate={(s) => navigate(s)}
        onToggleAudio={() => {
          const on = soundEngine.toggle();
          setAudioEnabled(on);
          addToast(on ? 'Audio & narasi diaktifkan' : 'Audio dinonaktifkan', 'info');
        }}
        onQualityChange={(q) => {
          setQuality(q);
          addToast(`Kualitas 3D diubah ke mode ${q.toUpperCase()}`, 'info');
        }}
      />

      {/* Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0 no-print">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-xl px-4 py-3 text-xs sm:text-sm font-medium border shadow-2xl ${
              t.type === 'success'
                ? 'bg-emerald-950/95 border-emerald-400 text-emerald-100'
                : t.type === 'warning'
                ? 'bg-amber-950/95 border-amber-400 text-amber-100'
                : 'bg-slate-900/95 border-cyan-400 text-cyan-100'
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>

      {/* Main Content Viewport */}
      <main
        className={`relative z-10 flex-1 flex flex-col justify-center max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-7 ${
          currentScreen === 'story-stage' ? 'pointer-events-none' : ''
        }`}
      >
        {/* STAGE 1: OPENING */}
        {currentScreen === 'opening' && (
          <div className="max-w-4xl mx-auto w-full">
            <div className="hud-panel rounded-2xl p-6 sm:p-10 md:p-12 text-center space-y-6">
              <div className="text-xs sm:text-sm font-medium text-cyan-300 tracking-wide">
                Bahasa Indonesia SMP Kelas IX · Teks Narasi &amp; Pendekatan STEM
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight max-w-3xl mx-auto text-balance">
                Penguatan Unsur Intrinsik dengan Game Storyboard Berbasis STEM
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Selidiki misteri jam saku kristal di dunia 3D Aincrad. Analisis 8 unsur intrinsik teks narasi sambil memecahkan eksperimen{' '}
                <strong className="text-cyan-300">Science</strong>,{' '}
                <strong className="text-sky-300">Technology</strong>,{' '}
                <strong className="text-amber-300">Engineering</strong>, dan{' '}
                <strong className="text-emerald-300">Mathematics</strong>.
              </p>

              <form
                onSubmit={handleStartFromOpening}
                className="max-w-md mx-auto bg-slate-950/85 border border-slate-800 rounded-xl p-5 text-left space-y-3"
              >
                <div className="text-xs font-bold text-cyan-300">Identitas Peserta Didik</div>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Masukkan Nama Lengkap..."
                  className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none"
                />
                <select
                  value={classInput}
                  onChange={(e) => setClassInput(e.target.value)}
                  aria-label="Pilih Kelas"
                  className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none"
                >
                  {['IX-A', 'IX-B', 'IX-C', 'IX-D', 'IX-E', 'IX-F'].map((c) => (
                    <option key={c} value={c}>
                      Kelas {c}
                    </option>
                  ))}
                </select>
                <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
                  >
                    Mulai Investigasi
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('instructions')}
                    className="py-3 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Panduan &amp; STEM
                  </button>
                </div>
              </form>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-300">
                <button onClick={() => navigate('objectives')} className="hover:text-cyan-300 underline-offset-4 hover:underline cursor-pointer">
                  Tujuan Pembelajaran
                </button>
                <span className="text-slate-700" aria-hidden="true">·</span>
                <button onClick={() => navigate('materials')} className="hover:text-cyan-300 underline-offset-4 hover:underline cursor-pointer">
                  Materi 8 Unsur Intrinsik &amp; STEM
                </button>
                <span className="text-slate-700" aria-hidden="true">·</span>
                <button onClick={() => navigate('mission-map')} className="hover:text-amber-300 underline-offset-4 hover:underline cursor-pointer">
                  Peta Misi 5 Lantai 3D
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: INSTRUCTIONS & STEM OVERVIEW */}
        {currentScreen === 'instructions' && (
          <div className="max-w-5xl mx-auto w-full">
            <div className="hud-panel rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-medium text-amber-300">Alur Belajar &amp; Integrasi STEM</div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
                    Petunjuk Permainan &amp; Pendekatan STEM
                  </h2>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate('opening')}
                    className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-300 border border-slate-700 cursor-pointer"
                  >
                    Beranda
                  </button>
                  <button
                    onClick={() => navigate('objectives')}
                    className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    Lanjut: Tujuan
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {STEM_PILLARS.map((pillar) => (
                  <div key={pillar.id} className="hud-card rounded-xl p-4 space-y-2">
                    <div className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold border ${pillar.accentClass}`}>
                      {pillar.code} · {pillar.title}
                    </div>
                    <div className="text-xs font-semibold text-white">{pillar.subtitle}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{pillar.description}</p>
                    <p className="text-[11px] text-cyan-300 pt-1 border-t border-slate-800">
                      {pillar.narrativeRole}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {[
                  ['01. Materi Sastra', 'Pahami 8 unsur intrinsik beserta contoh dan koneksi STEM-nya.'],
                  ['02. Eksplorasi 3D', 'Putar ruang 3D, dengarkan narasi suara, dan klik kristal bukti.'],
                  ['03. Lab STEM', 'Jalankan simulasi optik, biner, torsi, pendulum, atau proyeksi literasi.'],
                  ['04. Game Storyboard', 'Susun 5 frame alur secara kronologis lengkap dengan label unsur & STEM.'],
                  ['05. Evaluasi HOTS', 'Selesaikan 12 soal evaluasi untuk memperoleh sertifikat kelulusan.'],
                ].map(([title, desc]) => (
                  <div key={title} className="bg-slate-950/80 border border-slate-800 rounded-xl p-4">
                    <h3 className="font-display text-sm font-bold text-amber-300 mb-1">{title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => navigate('objectives')}
                  className="px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>Lanjut ke Tujuan Pembelajaran</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 3: LEARNING OBJECTIVES */}
        {currentScreen === 'objectives' && (
          <div className="max-w-5xl mx-auto w-full">
            <div className="hud-panel rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-medium text-cyan-300">Kurikulum Bahasa Indonesia SMP Kelas IX &amp; STEM</div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
                    Tujuan Pembelajaran
                  </h2>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate('instructions')}
                    className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-300 border border-slate-700 cursor-pointer"
                  >
                    Panduan
                  </button>
                  <button
                    onClick={() => navigate('materials')}
                    className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    Buka Materi
                  </button>
                </div>
              </div>

              <div className="bg-slate-950/85 border border-cyan-500/35 rounded-xl p-5">
                <h3 className="font-display text-sm font-bold text-amber-300 mb-1.5">Tujuan Umum</h3>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  Peserta didik mampu memahami, menganalisis, dan menyusun kembali <strong>8 unsur intrinsik teks narasi</strong> secara kritis serta mengaitkannya dengan pemecahan masalah berbasis pendekatan <strong>STEM (Science, Technology, Engineering, Mathematics)</strong> melalui simulasi 3D dan permainan storyboard.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Mengidentifikasi tema utama cerita beserta gagasan literasi yang mendasarinya.',
                  'Menentukan peran tokoh (protagonis, antagonis, tritagonis) dan teknik penokohan (analitik/dramatik).',
                  'Menganalisis tahapan alur sebab-akibat (orientasi, komplikasi, klimaks, resolusi) dalam papan storyboard.',
                  'Menentukan latar tempat, waktu, dan suasana beserta fenomena sains (optik/cahaya) pendukungnya.',
                  'Membedakan sudut pandang pencerita dan majas/gaya bahasa yang memperkuat kesan estetis narasi.',
                  'Menyimpulkan amanat cerita dan merancangnya menjadi aksi nyata terukur berbasis data matematis.',
                  'Menerapkan konsep pembiasan cahaya, sistem biner, torsi mekanik, dan periode pendulum untuk membuka bukti cerita.',
                ].map((obj, idx) => (
                  <div key={obj} className="hud-card rounded-xl p-4 flex items-start gap-3">
                    <span className="font-mono-num text-xs font-bold text-cyan-300 bg-slate-950 border border-slate-700 rounded-md w-7 h-7 flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{obj}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => navigate('instructions')}
                  className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-300 border border-slate-700 cursor-pointer"
                >
                  Kembali
                </button>
                <button
                  onClick={() => navigate('materials')}
                  className="px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>Pelajari 8 Unsur Intrinsik</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 4: MATERIALS (8 INTRINSIC ELEMENTS + STEM CONNECTION) */}
        {currentScreen === 'materials' && (
          <div className="max-w-6xl mx-auto w-full">
            <div className="hud-panel rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-medium text-amber-300">Bekal Pengetahuan Sastra &amp; STEM</div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
                    8 Unsur Intrinsik Teks Narasi
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Klik kartu unsur untuk membaca definisi, indikator analisis, contoh cerita, dan hubungannya dengan pendekatan STEM.
                  </p>
                </div>
                <button
                  onClick={() => navigate('mission-map')}
                  className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm self-start cursor-pointer"
                >
                  Mulai Investigasi 3D
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {INTRINSIC_ELEMENTS.map((el) => (
                  <button
                    key={el.id}
                    onClick={() => {
                      soundEngine.playClick();
                      setModalElement(el);
                    }}
                    className="hud-card rounded-xl p-5 text-left flex flex-col justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="text-[11px] font-medium text-cyan-300 mb-1">
                        {el.badge} · STEM: {el.stemConnection.pillar}
                      </div>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                        {el.title}
                      </h3>
                      <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">{el.definition}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-amber-300">
                      <span>Buka Detail</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STAGE 5: MISSION MAP */}
        {currentScreen === 'mission-map' && (
          <div className="max-w-6xl mx-auto w-full">
            <div className="hud-panel rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-medium text-cyan-300">
                    Kasus: Misteri Jam Saku di Menara Perpustakaan Aincrad
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
                    Peta Investigasi 5 Lantai 3D &amp; Lab STEM
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      setState((prev) => ({ ...prev, freeMode: !prev.freeMode }));
                      addToast(
                        !state.freeMode
                          ? 'Mode Bebas / Guru aktif: seluruh adegan dan permainan terbuka.'
                          : 'Mode Berurutan aktif.',
                        'info'
                      );
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${
                      state.freeMode
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300'
                    }`}
                  >
                    {state.freeMode ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                    <span>{state.freeMode ? 'Mode Bebas: Aktif' : 'Mode Berurutan'}</span>
                  </button>
                  <button
                    onClick={() => navigate('materials')}
                    className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 border border-slate-700 cursor-pointer"
                  >
                    Bekal Materi
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-amber-300 mb-3">
                  Tahap 1: Investigasi 5 Adegan 3D &amp; Eksperimen STEM
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                  {STORY_SCENES.map((scene) => {
                    const isCompleted = state.completedScenes.includes(scene.id);
                    const isLabDone = state.completedStemLabs.includes(scene.id);
                    const isUnlocked =
                      state.freeMode ||
                      scene.id === 1 ||
                      state.completedScenes.includes(scene.id - 1);

                    return (
                      <button
                        key={scene.id}
                        onClick={() => {
                          if (isUnlocked) {
                            navigate('story-stage', { sceneId: scene.id, tab: 'story' });
                          } else {
                            addToast(
                              `Selesaikan Adegan ${scene.id - 1} terlebih dahulu, atau aktifkan Mode Bebas.`,
                              'warning'
                            );
                          }
                        }}
                        className={`hud-card rounded-xl p-4 text-left flex flex-col justify-between cursor-pointer ${
                          !isUnlocked ? 'opacity-50' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[11px] font-medium text-cyan-300 mb-1">
                            <span>{scene.sceneNumber}</span>
                            {isCompleted ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : !isUnlocked ? (
                              <Lock className="w-3.5 h-3.5 text-slate-500" />
                            ) : null}
                          </div>
                          <h4 className="font-display text-sm sm:text-base font-bold text-white leading-snug mb-1.5">
                            {scene.title}
                          </h4>
                          <div className="text-[11px] text-slate-300 mb-1">
                            Sastra: <strong className="text-white">{scene.intrinsicFocus}</strong>
                          </div>
                          <div className="text-[11px] text-amber-300">
                            STEM: <strong>{scene.stemFocus.pillar}</strong> {isLabDone ? '✓' : ''}
                          </div>
                        </div>

                        <div className="mt-4 pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-cyan-300">
                          <span>{isCompleted ? 'Selesai' : isUnlocked ? 'Masuk Ruang 3D' : 'Terkunci'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    if (allScenesDone || state.freeMode) {
                      navigate('storyboard-game');
                    } else {
                      addToast(
                        'Selesaikan 5 Adegan 3D terlebih dahulu untuk membuka Papan Storyboard.',
                        'warning'
                      );
                    }
                  }}
                  className={`hud-card rounded-xl p-5 text-left flex items-center justify-between gap-4 cursor-pointer ${
                    !(allScenesDone || state.freeMode) ? 'opacity-55' : ''
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium text-amber-300">Tahap 2 · Permainan Utama</div>
                    <h4 className="font-display text-lg font-bold text-white mt-0.5">
                      Papan Susun Storyboard &amp; STEM
                    </h4>
                    <p className="text-xs text-slate-300 mt-1">
                      Urutkan 5 adegan sesuai struktur alur dan pasangkan unsur intrinsik serta pilar STEM.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-amber-300 whitespace-nowrap">
                    {state.storyboardCompleted ? 'Tuntas ✓' : 'Mainkan'}
                  </span>
                </button>

                <button
                  onClick={() => {
                    if (state.storyboardCompleted || state.freeMode) {
                      navigate('final-exam');
                    } else {
                      addToast(
                        'Selesaikan Papan Storyboard terlebih dahulu untuk membuka Evaluasi Akhir.',
                        'warning'
                      );
                    }
                  }}
                  className={`hud-card rounded-xl p-5 text-left flex items-center justify-between gap-4 cursor-pointer ${
                    !(state.storyboardCompleted || state.freeMode) ? 'opacity-55' : ''
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium text-cyan-300">Tahap 3 · Ujian Akhir</div>
                    <h4 className="font-display text-lg font-bold text-white mt-0.5">
                      Evaluasi Akhir (12 Soal HOTS)
                    </h4>
                    <p className="text-xs text-slate-300 mt-1">
                      Uji penguasaan 8 unsur intrinsik beserta 4 soal integrasi Science, Tech, Engineering, Math.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-cyan-300 whitespace-nowrap">
                    {state.examCompleted ? `Skor: ${state.examScore}` : 'Mulai Ujian'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 6 & 7: 3D STORY STAGE + STEM LAB + DETECTIVE CHALLENGE */}
        {currentScreen === 'story-stage' && (
          <div className="w-full flex flex-col lg:flex-row items-stretch justify-between gap-4 min-h-[76vh]">
            {/* Left / Center 3D Viewport Area (kept unobstructed) */}
            <div className="flex-1 flex flex-col justify-between min-h-[300px] sm:min-h-[380px]">
              {/* Top Minimal Stage Control Strip */}
              <div className="pointer-events-auto hud-panel rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-medium text-cyan-300">
                    {activeScene.sceneNumber} · {activeScene.plotStage} · Fokus: {activeScene.intrinsicFocus}
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    {activeScene.title}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={handlePlaySceneNarration}
                    className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Narasi</span>
                  </button>
                  <button
                    onClick={() => setIsPaused((p) => !p)}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    <span>{isPaused ? 'Lanjut' : 'Jeda'}</span>
                  </button>
                  <button
                    onClick={() => setCameraPreset('wide')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                      cameraPreset === 'wide'
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300'
                    }`}
                  >
                    Luas
                  </button>
                  <button
                    onClick={() => setCameraPreset('closeup')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                      cameraPreset === 'closeup'
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300'
                    }`}
                  >
                    Tokoh
                  </button>
                  <button
                    onClick={() => setHideSceneOverlay((h) => !h)}
                    title={hideSceneOverlay ? 'Tampilkan Panel Cerita' : 'Fokus Ruang 3D'}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    {hideSceneOverlay ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline">{hideSceneOverlay ? 'Tampilkan Panel' : 'Fokus 3D'}</span>
                  </button>
                </div>
              </div>

              {/* Bottom 3D Clues Discovery Bar */}
              {!hideSceneOverlay && (
                <div className="pointer-events-auto hud-panel rounded-xl p-3 mt-auto">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
                    <span className="font-semibold text-amber-300">
                      Kristal Bukti 3D (
                      {activeScene.clues3D.filter((c) => state.discoveredClues[c.id]).length}/
                      {activeScene.clues3D.length} Dipindai)
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Geser ruang 3D untuk memutar kamera atau klik kristal bukti
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {activeScene.clues3D.map((clue) => {
                      const found = !!state.discoveredClues[clue.id];
                      return (
                        <button
                          key={clue.id}
                          onClick={() => handleClueClick(activeScene.id, clue)}
                          className={`text-left px-3 py-2 rounded-lg border text-xs transition cursor-pointer ${
                            found
                              ? 'bg-emerald-950/60 border-emerald-400/50 text-emerald-100'
                              : 'bg-slate-900 border-amber-400/35 text-amber-100 hover:border-amber-300'
                          }`}
                        >
                          <div className="font-bold truncate">
                            {found ? '✓ ' : ''}
                            {clue.name}
                          </div>
                          <div className="text-[10px] opacity-80 truncate">
                            {found ? clue.hint : 'Klik untuk ungkap bukti & fakta STEM'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right Tabbed Investigation Panel (Cerita | Lab STEM | Tantangan) */}
            {!hideSceneOverlay && (
              <div className="pointer-events-auto w-full lg:w-[460px] hud-panel rounded-2xl p-5 flex flex-col justify-between space-y-4">
                {/* Segmented Tabs */}
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-semibold">
                  <button
                    onClick={() => setSceneTab('story')}
                    className={`py-2 px-2 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      sceneTab === 'story'
                        ? 'bg-cyan-500 text-slate-950 font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Cerita</span>
                  </button>
                  <button
                    onClick={() => setSceneTab('stem')}
                    className={`py-2 px-2 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      sceneTab === 'stem'
                        ? 'bg-emerald-400 text-slate-950 font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>Lab STEM</span>
                  </button>
                  <button
                    onClick={() => setSceneTab('challenge')}
                    className={`py-2 px-2 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      sceneTab === 'challenge'
                        ? 'bg-amber-400 text-slate-950 font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Tantangan</span>
                  </button>
                </div>

                {/* TAB 1: STORY & DIALOGUES */}
                {sceneTab === 'story' && (
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
                        <span>{activeScene.settingInfo.tempat}</span>
                        <span>{activeScene.settingInfo.waktu}</span>
                      </div>

                      <div className="bg-slate-950/85 rounded-xl p-3.5 border border-slate-800">
                        <div className="text-[11px] font-bold text-cyan-300 mb-1">Narasi Adegan</div>
                        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                          {activeScene.narrativeText}
                        </p>
                      </div>

                      <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                        <div className="text-[11px] font-bold text-amber-300">Dialog Tokoh</div>
                        {activeScene.dialogues.map((d, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-900/90 rounded-xl p-3 border border-slate-800"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className={`text-xs font-bold ${d.color}`}>{d.speaker}</span>
                              <span className="text-[10px] text-slate-400">{d.role}</span>
                            </div>
                            <p className="text-xs text-slate-200 italic leading-relaxed">{d.line}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-slate-800">
                      <button
                        onClick={() => setSceneTab('stem')}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                      >
                        Buka Lab STEM ({activeScene.stemFocus.pillar})
                      </button>
                      <button
                        onClick={() => setSceneTab('challenge')}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                      >
                        Jawab Tantangan
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB 2: INTERACTIVE STEM LAB */}
                {sceneTab === 'stem' && (
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <StemLabWidget
                      scene={activeScene}
                      isLabCompleted={state.completedStemLabs.includes(activeScene.id)}
                      onCompleteLab={handleCompleteStemLab}
                    />
                    <div className="flex justify-between gap-2 pt-2 border-t border-slate-800">
                      <button
                        onClick={() => setSceneTab('story')}
                        className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
                      >
                        Baca Narasi
                      </button>
                      <button
                        onClick={() => setSceneTab('challenge')}
                        className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                      >
                        Lanjut Tantangan Detektif
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB 3: DETECTIVE CHALLENGE (INTRINSIC + STEM) */}
                {sceneTab === 'challenge' && (
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-amber-300">
                          {currentQuestion.category}
                        </span>
                        <span className="font-mono-num text-cyan-300">
                          Pertanyaan {questionIdx + 1} / {activeScene.challenge.questions.length}
                        </span>
                      </div>

                      <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4">
                        <p className="text-xs sm:text-sm font-medium text-white leading-relaxed">
                          {currentQuestion.q}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {currentQuestion.options.map((opt, idx) => {
                          const letters = ['A', 'B', 'C', 'D'];
                          let cls =
                            'bg-slate-900 border-slate-700 hover:border-cyan-400 text-slate-200';
                          if (feedback) {
                            if (idx === currentQuestion.correct) {
                              cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                            } else if (idx === selectedOpt && !feedback.isCorrect) {
                              cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
                            }
                          } else if (selectedOpt === idx) {
                            cls = 'bg-cyan-500/20 border-cyan-400 text-white';
                          }

                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                if (feedback?.isCorrect) return;
                                soundEngine.playClick();
                                setSelectedOpt(idx);
                                setFeedback(null);
                              }}
                              disabled={!!feedback?.isCorrect}
                              className={`w-full text-left p-3 rounded-xl border transition flex items-start gap-2.5 text-xs cursor-pointer ${cls}`}
                            >
                              <span className="w-6 h-6 rounded bg-slate-950 border border-slate-700 flex items-center justify-center font-mono-num font-bold shrink-0">
                                {letters[idx]}
                              </span>
                              <span className="leading-relaxed">{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {feedback && (
                        <div
                          className={`rounded-xl p-3.5 border text-xs leading-relaxed ${
                            feedback.isCorrect
                              ? 'bg-emerald-950/70 border-emerald-400 text-emerald-100'
                              : 'bg-amber-950/70 border-amber-400 text-amber-100'
                          }`}
                        >
                          <div className="font-bold mb-1">
                            {feedback.isCorrect ? 'Analisis Tepat (+15 XP)' : 'Petunjuk Investigasi'}
                          </div>
                          <p>
                            {feedback.isCorrect
                              ? feedback.explanation
                              : `Belum tepat. Petunjuk: ${feedback.hint}`}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                      <button
                        onClick={() => navigate('mission-map')}
                        className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Peta Misi</span>
                      </button>

                      {!feedback?.isCorrect ? (
                        <button
                          onClick={handleSubmitChallenge}
                          className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                        >
                          Periksa Jawaban
                        </button>
                      ) : (
                        <button
                          onClick={handleNextChallenge}
                          className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs cursor-pointer"
                        >
                          {questionIdx + 1 < activeScene.challenge.questions.length
                            ? 'Pertanyaan Berikutnya'
                            : activeScene.id < 5
                            ? `Lanjut Adegan ${activeScene.id + 1}`
                            : 'Buka Papan Storyboard'}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* STAGE 7B: STORYBOARD BUILDER GAME */}
        {currentScreen === 'storyboard-game' && (
          <StoryboardGame
            completed={state.storyboardCompleted}
            onBackToMap={() => navigate('mission-map')}
            onSuccess={() => {
              soundEngine.playSuccess();
              setState((prev) => ({
                ...prev,
                storyboardCompleted: true,
                score: prev.storyboardCompleted ? prev.score : prev.score + 30,
                correctCount: prev.storyboardCompleted ? prev.correctCount : prev.correctCount + 5,
              }));
            }}
            onFail={() => {
              soundEngine.playError();
              setState((prev) => ({ ...prev, wrongCount: prev.wrongCount + 1 }));
            }}
            onProceedExam={() => navigate('final-exam')}
            onToast={addToast}
          />
        )}

        {/* STAGE 8: FINAL EXAM */}
        {currentScreen === 'final-exam' && (
          <FinalExam
            onAnswerRecorded={(element, stemTag, isCorrect) => {
              recordMastery(element, stemTag, isCorrect);
              if (isCorrect) {
                soundEngine.playSuccess();
                setState((prev) => ({
                  ...prev,
                  score: prev.score + 10,
                  correctCount: prev.correctCount + 1,
                  hp: Math.min(1000, prev.hp + 40),
                }));
              } else {
                soundEngine.playError();
                setState((prev) => ({
                  ...prev,
                  wrongCount: prev.wrongCount + 1,
                  hp: Math.max(150, prev.hp - 80),
                }));
              }
            }}
            onFinishExam={(examScore) => {
              soundEngine.playSuccess();
              setState((prev) => ({
                ...prev,
                examCompleted: true,
                examScore,
              }));
              navigate('results');
            }}
          />
        )}

        {/* STAGE 9: RESULTS DASHBOARD & CERTIFICATE */}
        {currentScreen === 'results' && (
          <ResultsDashboard
            state={state}
            onSaveReflection={(text) =>
              setState((prev) => ({ ...prev, reflectionText: text }))
            }
            onResetAll={handleResetAll}
            onBackToMap={() => navigate('mission-map')}
          />
        )}
      </main>

      {/* Floating Cardinal Assistant Bubble (No pulsing dots, static clean icon) */}
      <div className="fixed bottom-4 left-4 z-40 max-w-xs sm:max-w-sm no-print">
        {guideOpen && (
          <div className="hud-panel rounded-xl p-3.5 mb-2 border border-cyan-500/40 shadow-2xl">
            <div className="flex items-start justify-between gap-2 mb-1">
              <span className="text-[11px] font-display font-bold text-cyan-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>Panduan Detektif &amp; STEM</span>
              </span>
              <button
                onClick={() => setGuideOpen(false)}
                aria-label="Tutup panduan"
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">{guideText}</p>
          </div>
        )}

        <button
          onClick={() => setGuideOpen((o) => !o)}
          className="flex items-center gap-2 bg-slate-950/95 hover:bg-slate-900 border border-cyan-500/45 rounded-xl px-3.5 py-2 shadow-lg transition-colors cursor-pointer"
        >
          <HelpCircle className="w-4 h-4 text-cyan-300" />
          <span className="text-xs font-semibold text-white">Bantuan Misi</span>
        </button>
      </div>

      {/* Material Detail Modal */}
      <MaterialModal
        element={modalElement}
        onClose={() => {
          soundEngine.playClick();
          soundEngine.stopSpeech();
          setModalElement(null);
        }}
        onSpeak={(txt) => soundEngine.speakIndonesian(txt)}
      />
    </div>
  );
}
