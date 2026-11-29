import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { FINAL_EXAM_QUESTIONS } from '../data/curriculumData';
import { StemDiscipline } from '../types/game';

interface FinalExamProps {
  onAnswerRecorded: (element: string, stemTag: StemDiscipline | undefined, isCorrect: boolean) => void;
  onFinishExam: (scoreOutOf100: number) => void;
}

export const FinalExam: React.FC<FinalExamProps> = ({
  onAnswerRecorded,
  onFinishExam,
}) => {
  const [examIndex, setExamIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const q = FINAL_EXAM_QUESTIONS[examIndex];
  const currentAns = answers[examIndex];
  const hasAnswered = typeof currentAns === 'number';

  const handleSelect = (idx: number) => {
    if (hasAnswered) return;
    setAnswers((prev) => ({ ...prev, [examIndex]: idx }));
    onAnswerRecorded(q.element, q.stemTag, idx === q.correct);
  };

  const handleNext = () => {
    if (examIndex + 1 < FINAL_EXAM_QUESTIONS.length) {
      setExamIndex((i) => i + 1);
    } else {
      let correctTotal = 0;
      FINAL_EXAM_QUESTIONS.forEach((item, i) => {
        if (answers[i] === item.correct) correctTotal++;
      });
      const scoreOutOf100 = Math.round((correctTotal / FINAL_EXAM_QUESTIONS.length) * 100);
      onFinishExam(scoreOutOf100);
    }
  };

  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="hud-panel rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-medium text-cyan-300">
              Evaluasi Akhir · Bahasa Indonesia IX &amp; Pendekatan STEM
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
              Ujian Kompetensi Detektif Cerita
            </h2>
          </div>
          <span className="font-mono-num text-xs font-bold text-amber-300">
            Soal {examIndex + 1} / {FINAL_EXAM_QUESTIONS.length}
          </span>
        </div>

        {/* Progress Bars */}
        <div className="flex gap-1.5">
          {FINAL_EXAM_QUESTIONS.map((item, i) => {
            const ans = answers[i];
            let barClass = 'bg-slate-800';
            if (typeof ans === 'number') {
              barClass = ans === item.correct ? 'bg-emerald-400' : 'bg-rose-400';
            } else if (i === examIndex) {
              barClass = 'bg-cyan-400';
            }
            return <div key={i} className={`h-2 flex-1 rounded-full ${barClass} transition-colors`} />;
          })}
        </div>

        <div className="text-xs text-slate-300 font-medium">
          Fokus Unsur: <strong className="text-cyan-300">{q.element}</strong>
          {q.stemTag && (
            <>
              <span className="mx-2 text-slate-600">·</span>
              <span>Pendekatan STEM: <strong className="text-amber-300">{q.stemTag}</strong></span>
            </>
          )}
        </div>

        <div className="bg-slate-950/85 border border-slate-800 rounded-xl p-5">
          <p className="text-sm sm:text-base font-medium text-white leading-relaxed">{q.question}</p>
        </div>

        <div className="space-y-2.5">
          {q.options.map((opt, idx) => {
            let cls = 'bg-slate-900/90 border-slate-700 hover:border-cyan-400 text-slate-200';
            if (hasAnswered) {
              if (idx === q.correct) {
                cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
              } else if (idx === currentAns) {
                cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
              } else {
                cls = 'bg-slate-950/60 border-slate-800 text-slate-500';
              }
            }
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={hasAnswered}
                className={`w-full text-left p-4 rounded-xl border transition flex items-start gap-3 cursor-pointer ${cls}`}
              >
                <span className="w-7 h-7 rounded-lg bg-slate-950 border border-slate-700 flex items-center justify-center font-mono-num font-bold text-xs shrink-0 mt-0.5">
                  {letters[idx]}
                </span>
                <span className="text-xs sm:text-sm leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>

        {hasAnswered && (
          <div
            className={`rounded-xl p-4 border ${
              currentAns === q.correct
                ? 'bg-emerald-950/60 border-emerald-400 text-emerald-100'
                : 'bg-rose-950/60 border-rose-400 text-rose-100'
            }`}
          >
            <div className="flex items-center gap-2 font-display font-bold text-sm mb-1">
              {currentAns === q.correct ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Jawaban Benar (+10 XP)</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span>Jawaban Belum Tepat</span>
                </>
              )}
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">{q.explanation}</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <button
            onClick={() => examIndex > 0 && setExamIndex((i) => i - 1)}
            disabled={examIndex === 0}
            className="px-4 py-2 rounded-lg bg-slate-900 disabled:opacity-40 text-xs font-semibold text-slate-300 border border-slate-700 flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Sebelumnya</span>
          </button>

          {hasAnswered ? (
            <button
              onClick={handleNext}
              className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span>
                {examIndex + 1 < FINAL_EXAM_QUESTIONS.length
                  ? 'Soal Berikutnya'
                  : 'Selesaikan Evaluasi & Lihat Hasil'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-xs text-slate-400">Pilih jawaban untuk melanjutkan</span>
          )}
        </div>
      </div>
    </div>
  );
};
