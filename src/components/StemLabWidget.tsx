import React, { useState } from 'react';
import { CheckCircle2, Cpu, FlaskConical, Wrench, Calculator, Sparkles } from 'lucide-react';
import { StoryScene } from '../types/game';

interface StemLabWidgetProps {
  scene: StoryScene;
  isLabCompleted: boolean;
  onCompleteLab: (sceneId: number, pillar: 'Science' | 'Technology' | 'Engineering' | 'Mathematics') => void;
}

export const StemLabWidget: React.FC<StemLabWidgetProps> = ({
  scene,
  isLabCompleted,
  onCompleteLab,
}) => {
  // Floor 1: Science (Optics Snell's Law)
  const [incidentAngle, setIncidentAngle] = useState(25);
  const [refractiveIndex, setRefractiveIndex] = useState(1.5);

  // Floor 2: Technology (4-bit Binary Decoder -> Target: 1011 = 11)
  const [bits, setBits] = useState<[number, number, number, number]>([1, 0, 0, 1]);

  // Floor 3: Engineering (Torque & Gear Ratio -> Target: >= 120 N·m with F=50N)
  const [leverLength, setLeverLength] = useState(1.6);
  const [gearTeethOut, setGearTeethOut] = useState(24);
  const gearTeethIn = 12;

  // Floor 4: Mathematics (Pendulum Period T = 2π sqrt(L / 9.8) -> Target: ~2.00 s at L = 1.00 m)
  const [pendulumLength, setPendulumLength] = useState(0.65);

  // Floor 5: STEM Synthesis (Reading Campaign Impact Planner)
  const [studentsCount, setStudentsCount] = useState(30);
  const [minutesPerDay, setMinutesPerDay] = useState(15);
  const [effectiveDays, setEffectiveDays] = useState(20);

  // Calculations
  // Floor 1
  const n1 = 1.0;
  const sinTheta2 = Math.min(1, (n1 * Math.sin((incidentAngle * Math.PI) / 180)) / refractiveIndex);
  const refractedAngle = (Math.asin(sinTheta2) * 180) / Math.PI;
  const opticsTargetMet = Math.abs(refractedAngle - 24) <= 2.5;

  // Floor 2
  const binaryDecimal = bits[0] * 8 + bits[1] * 4 + bits[2] * 2 + bits[3] * 1;
  const binaryTargetMet = binaryDecimal === 11;

  // Floor 3
  const appliedForce = 50; // Newton
  const gearRatio = gearTeethOut / gearTeethIn;
  const totalTorque = Number((appliedForce * leverLength * gearRatio).toFixed(1));
  const torqueTargetMet = totalTorque >= 200;

  // Floor 4
  const gravity = 9.8;
  const pendulumPeriod = Number((2 * Math.PI * Math.sqrt(pendulumLength / gravity)).toFixed(2));
  const pendulumTargetMet = Math.abs(pendulumPeriod - 2.0) <= 0.06;

  // Floor 5
  const totalPages = studentsCount * minutesPerDay * effectiveDays;
  const synthesisTargetMet = totalPages >= 6000;

  const toggleBit = (index: number) => {
    setBits((prev) => {
      const next: [number, number, number, number] = [...prev] as [number, number, number, number];
      next[index] = next[index] === 1 ? 0 : 1;
      return next;
    });
  };

  return (
    <div className="bg-slate-950/90 border border-cyan-500/35 rounded-xl p-4 space-y-3">
      <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2.5">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
            {scene.id === 1 && <FlaskConical className="w-3.5 h-3.5" />}
            {scene.id === 2 && <Cpu className="w-3.5 h-3.5" />}
            {scene.id === 3 && <Wrench className="w-3.5 h-3.5" />}
            {scene.id === 4 && <Calculator className="w-3.5 h-3.5" />}
            {scene.id === 5 && <Sparkles className="w-3.5 h-3.5" />}
            <span>Lab STEM: {scene.stemFocus.pillar}</span>
          </div>
          <h4 className="font-display text-sm font-bold text-white mt-0.5">{scene.stemFocus.title}</h4>
        </div>
        <span className="font-mono-num text-[11px] px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300">
          {scene.stemFocus.formulaOrPrinciple}
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">{scene.stemFocus.taskDescription}</p>

      {/* FLOOR 1: SCIENCE OPTICS */}
      {scene.id === 1 && (
        <div className="space-y-3">
          <svg viewBox="0 0 280 120" className="w-full h-28 bg-slate-900/90 rounded-lg border border-slate-800">
            <line x1="140" y1="8" x2="140" y2="112" stroke="#475569" strokeDasharray="4 3" strokeWidth="1" />
            <rect x="20" y="60" width="240" height="52" fill="rgba(56, 189, 248, 0.12)" stroke="#38bdf8" strokeWidth="1" />
            <text x="26" y="104" fill="#7dd3fc" fontSize="9">Medium Lensa Kristal (n₂ = {refractiveIndex.toFixed(2)})</text>
            {/* Target Pocket Watch engraving zone around x=164, y=110 */}
            <circle cx={140 + Math.tan((24 * Math.PI) / 180) * 50} cy="108" r="6" fill={opticsTargetMet ? '#10b981' : '#f59e0b'} opacity="0.9" />
            {/* Incident ray */}
            <line
              x1={140 - Math.tan((incidentAngle * Math.PI) / 180) * 52}
              y1="8"
              x2="140"
              y2="60"
              stroke="#fb923c"
              strokeWidth="2.5"
            />
            {/* Refracted ray */}
            <line
              x1="140"
              y1="60"
              x2={140 + Math.tan((refractedAngle * Math.PI) / 180) * 50}
              y2="110"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="block">
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Sudut Datang (θ₁)</span>
                <span className="font-mono-num text-amber-300 font-bold">{incidentAngle}°</span>
              </div>
              <input
                type="range"
                min={10}
                max={65}
                value={incidentAngle}
                onChange={(e) => setIncidentAngle(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Indeks Bias (n₂)</span>
                <span className="font-mono-num text-cyan-300 font-bold">{refractiveIndex.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={1.2}
                max={1.8}
                step={0.05}
                value={refractiveIndex}
                onChange={(e) => setRefractiveIndex(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>
          </div>

          <div className="flex items-center justify-between gap-2 bg-slate-900 rounded-lg px-3 py-2 border border-slate-800 text-xs">
            <span className="text-slate-300">
              Sudut Bias (θ₂): <strong className="font-mono-num text-cyan-300">{refractedAngle.toFixed(1)}°</strong> (Target: 22°–26°)
            </span>
            <button
              onClick={() => onCompleteLab(1, 'Science')}
              disabled={!opticsTargetMet || isLabCompleted}
              className={`px-3 py-1.5 rounded-lg font-semibold transition whitespace-nowrap ${
                isLabCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : opticsTargetMet
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isLabCompleted ? 'Lab Tuntas ✓' : opticsTargetMet ? 'Kunci Pembiasan (+15 XP)' : 'Sesuaikan Sudut'}
            </button>
          </div>
        </div>
      )}

      {/* FLOOR 2: TECHNOLOGY BINARY DECODER */}
      {scene.id === 2 && (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-2">
            {[8, 4, 2, 1].map((weight, i) => (
              <button
                key={weight}
                onClick={() => toggleBit(i)}
                className={`p-2.5 rounded-lg border text-center transition cursor-pointer ${
                  bits[i] === 1
                    ? 'bg-cyan-500/20 border-cyan-400 text-white'
                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
              >
                <div className="text-[10px] text-slate-400 font-mono-num">2^{3 - i} = {weight}</div>
                <div className="font-mono-num text-xl font-bold mt-0.5">{bits[i]}</div>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 bg-slate-900 rounded-lg px-3 py-2 border border-slate-800 text-xs">
            <div>
              <span className="text-slate-400">Hasil Dekoder: </span>
              <span className="font-mono-num font-bold text-cyan-300">
                {bits.join('')}₂ = {binaryDecimal}
              </span>
              <span className="text-slate-400"> (Target Sektor: 11)</span>
            </div>
            <button
              onClick={() => onCompleteLab(2, 'Technology')}
              disabled={!binaryTargetMet || isLabCompleted}
              className={`px-3 py-1.5 rounded-lg font-semibold transition whitespace-nowrap ${
                isLabCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : binaryTargetMet
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isLabCompleted ? 'Lab Tuntas ✓' : binaryTargetMet ? 'Buka Koordinat (+15 XP)' : 'Ubah Bit ke 11'}
            </button>
          </div>
        </div>
      )}

      {/* FLOOR 3: ENGINEERING TORQUE & GEAR RATIO */}
      {scene.id === 3 && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="block">
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Panjang Lengan Tuas (d)</span>
                <span className="font-mono-num text-amber-300 font-bold">{leverLength.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min={1.0}
                max={3.0}
                step={0.2}
                value={leverLength}
                onChange={(e) => setLeverLength(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Gigi Roda Keluaran (Z₂)</span>
                <span className="font-mono-num text-cyan-300 font-bold">{gearTeethOut} gigi (i={gearRatio.toFixed(1)}×)</span>
              </div>
              <input
                type="range"
                min={12}
                max={48}
                step={6}
                value={gearTeethOut}
                onChange={(e) => setGearTeethOut(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>
          </div>

          <div className="w-full bg-slate-900 rounded-lg p-2.5 border border-slate-800">
            <div className="flex justify-between text-[11px] text-slate-300 mb-1">
              <span>Torsi Total (F = 50 N × d × i)</span>
              <span className={`font-mono-num font-bold ${torqueTargetMet ? 'text-emerald-300' : 'text-amber-300'}`}>
                {totalTorque} N·m / 200 N·m
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${torqueTargetMet ? 'bg-emerald-400' : 'bg-amber-400'}`}
                style={{ width: `${Math.min(100, (totalTorque / 250) * 100)}%` }}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => onCompleteLab(3, 'Engineering')}
              disabled={!torqueTargetMet || isLabCompleted}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                isLabCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : torqueTargetMet
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isLabCompleted ? 'Gerbang Terbuka ✓' : torqueTargetMet ? 'Aktifkan Tuas Gerbang (+15 XP)' : 'Capai Torsi ≥ 200 N·m'}
            </button>
          </div>
        </div>
      )}

      {/* FLOOR 4: MATHEMATICS PENDULUM CALIBRATION */}
      {scene.id === 4 && (
        <div className="space-y-3">
          <label className="block text-xs">
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Panjang Tali Pendulum (L)</span>
              <span className="font-mono-num text-cyan-300 font-bold">{pendulumLength.toFixed(2)} m</span>
            </div>
            <input
              type="range"
              min={0.4}
              max={1.6}
              step={0.05}
              value={pendulumLength}
              onChange={(e) => setPendulumLength(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </label>

          <div className="flex items-center justify-between gap-2 bg-slate-900 rounded-lg px-3 py-2.5 border border-slate-800 text-xs">
            <div>
              <span className="text-slate-400">Periode Ayunan (T): </span>
              <span className={`font-mono-num font-bold ${pendulumTargetMet ? 'text-emerald-300' : 'text-amber-300'}`}>
                {pendulumPeriod.toFixed(2)} detik
              </span>
              <span className="text-slate-400"> (Target: 1,94 – 2,06 s)</span>
            </div>
            <button
              onClick={() => onCompleteLab(4, 'Mathematics')}
              disabled={!pendulumTargetMet || isLabCompleted}
              className={`px-3 py-1.5 rounded-lg font-semibold transition whitespace-nowrap ${
                isLabCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : pendulumTargetMet
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isLabCompleted ? 'Hologram Aktif ✓' : pendulumTargetMet ? 'Sinkronkan Jam (+15 XP)' : 'Atur L ≈ 1,00 m'}
            </button>
          </div>
        </div>
      )}

      {/* FLOOR 5: STEM SYNTHESIS LITERACY PLANNER */}
      {scene.id === 5 && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 text-xs">
            <label className="block">
              <span className="text-slate-400 block mb-1">Siswa ({studentsCount})</span>
              <input
                type="range"
                min={15}
                max={40}
                step={5}
                value={studentsCount}
                onChange={(e) => setStudentsCount(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>
            <label className="block">
              <span className="text-slate-400 block mb-1">Menit/Hari ({minutesPerDay})</span>
              <input
                type="range"
                min={5}
                max={30}
                step={5}
                value={minutesPerDay}
                onChange={(e) => setMinutesPerDay(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </label>
            <label className="block">
              <span className="text-slate-400 block mb-1">Hari ({effectiveDays})</span>
              <input
                type="range"
                min={10}
                max={30}
                step={5}
                value={effectiveDays}
                onChange={(e) => setEffectiveDays(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </label>
          </div>

          <div className="flex items-center justify-between gap-2 bg-slate-900 rounded-lg px-3 py-2 border border-slate-800 text-xs">
            <div>
              <span className="text-slate-400">Proyeksi Baca: </span>
              <span className="font-mono-num font-bold text-emerald-300">
                {totalPages.toLocaleString('id-ID')} halaman
              </span>
              <span className="text-slate-400"> (Min. 6.000)</span>
            </div>
            <button
              onClick={() => onCompleteLab(5, 'Mathematics')}
              disabled={!synthesisTargetMet || isLabCompleted}
              className={`px-3 py-1.5 rounded-lg font-semibold transition whitespace-nowrap ${
                isLabCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : synthesisTargetMet
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isLabCompleted ? 'Proyek Disahkan ✓' : synthesisTargetMet ? 'Sahkan Rencana (+15 XP)' : 'Naikkan Target'}
            </button>
          </div>
        </div>
      )}

      {isLabCompleted && (
        <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Eksperimen STEM berhasil! Temuan ini terhubung langsung dengan tantangan detektif adegan ini.</span>
        </div>
      )}
    </div>
  );
};
