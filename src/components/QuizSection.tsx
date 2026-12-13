import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { Language } from '../types/yurt';
import { UI_TRANSLATIONS } from '../data/translations';
import { QUIZ_QUESTIONS } from '../data/yurtContent';
import { OrnamentDivider, TundukEmblem } from './KyrgyzOrnaments';

interface QuizSectionProps {
  language: Language;
}

const STORAGE_KEY = 'kyrgyz_yurt_quiz_best_score';

export const QuizSection: React.FC<QuizSectionProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!Number.isNaN(parsed)) setBestScore(parsed);
      }
    } catch {
      // Ignore storage restriction
    }
  }, []);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const total = QUIZ_QUESTIONS.length;
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= total) {
      const finalScore = score;
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        try {
          localStorage.setItem(STORAGE_KEY, String(finalScore));
        } catch {
          // Ignore storage error
        }
      }
      setFinished(true);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const accuracy = Math.round((score / total) * 100);
  const rankTitle =
    accuracy >= 85
      ? t.quiz.rankMaster
      : accuracy >= 55
        ? t.quiz.rankKeeper
        : t.quiz.rankTraveler;

  const formattedDate = new Date().toLocaleDateString(
    language === 'ky' ? 'ky-KG' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <section id="quiz" className="py-20 sm:py-28 bg-[#E9D8B8]/40 text-[#172D27]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#963E32] mb-2">
            {t.quiz.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#172D27] mb-3">
            {t.quiz.title}
          </h2>
          <p className="text-sm sm:text-base text-[#172D27]/80 leading-relaxed">
            {t.quiz.subtitle}
          </p>
        </div>

        {finished ? (
          /* Certificate-Style Completion Screen */
          <div className="rounded-xl bg-[#FBF8F2] border-2 border-[#986B45]/50 p-6 sm:p-12 shadow-sm relative">
            <div className="border border-[#963E32]/30 rounded-lg p-6 sm:p-10 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#172D27] text-[#E9D8B8] flex items-center justify-center">
                <TundukEmblem size={38} />
              </div>

              <p className="text-xs font-mono tracking-widest uppercase text-[#963E32] mb-2">
                {t.quiz.certificateKicker}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#172D27] mb-2">
                {t.quiz.certificateTitle}
              </h3>
              <p className="text-sm text-[#986B45] mb-6">
                {t.quiz.certificateIssuedTo}:{' '}
                <strong className="text-[#172D27]">{t.quiz.visitorDefaultName}</strong>
              </p>

              <OrnamentDivider className="my-6 max-w-md mx-auto" />

              <div className="inline-flex items-center gap-2 text-lg sm:text-xl font-serif font-semibold text-[#963E32] mb-8">
                <Award className="w-5 h-5" />
                <span>{rankTitle}</span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-[#986B45]/20 py-6 mb-8">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#986B45]">
                    {t.quiz.scoreResult}
                  </dt>
                  <dd className="font-serif text-3xl font-semibold text-[#172D27] tabular-nums mt-1">
                    {score} / {total}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#986B45]">
                    {t.quiz.accuracyLabel}
                  </dt>
                  <dd className="font-serif text-3xl font-semibold text-[#172D27] tabular-nums mt-1">
                    {accuracy}%
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#986B45]">
                    {t.quiz.dateLabel}
                  </dt>
                  <dd className="text-sm font-medium text-[#172D27] mt-2.5">
                    {formattedDate}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#172D27] hover:bg-[#17243B] text-[#F6F0E5] text-sm font-semibold tracking-wider transition-colors min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.quiz.restartQuiz}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Active Quiz Card */
          <div className="rounded-xl bg-[#FBF8F2] border border-[#986B45]/25 p-6 sm:p-10 shadow-sm">
            {/* Progress & Score Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold uppercase tracking-wider text-[#172D27]/70 mb-3 tabular-nums">
              <span>
                {t.quiz.questionLabel} {currentIdx + 1} / {total} ·{' '}
                <span className="text-[#963E32]">{currentQuestion.topic[language]}</span>
              </span>
              <div className="flex items-center gap-4">
                <span>
                  {t.quiz.scoreLabel}: {score}
                </span>
                {bestScore > 0 && (
                  <span className="text-[#986B45]">
                    {t.quiz.bestScoreLabel}: {bestScore}/{total}
                  </span>
                )}
              </div>
            </div>

            <div className="h-1.5 w-full rounded-full bg-[#986B45]/15 overflow-hidden mb-8">
              <div
                className="h-full bg-[#963E32] transition-all duration-300"
                style={{ width: `${((currentIdx + (hasAnswered ? 1 : 0)) / total) * 100}%` }}
              />
            </div>

            {/* Question */}
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#172D27] leading-snug mb-7">
              {currentQuestion.question[language]}
            </h3>

            {/* Answer Choices */}
            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isAnswerCorrect = idx === currentQuestion.correctIndex;

                let btnStyle =
                  'border-[#986B45]/25 bg-white hover:border-[#963E32] text-[#172D27]';
                if (hasAnswered) {
                  if (isAnswerCorrect) {
                    btnStyle = 'border-[#172D27] bg-[#172D27] text-[#F6F0E5]';
                  } else if (isSelected && !isAnswerCorrect) {
                    btnStyle = 'border-[#963E32] bg-[#963E32]/15 text-[#963E32]';
                  } else {
                    btnStyle = 'border-[#986B45]/15 bg-white/50 text-[#172D27]/50';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left px-5 py-4 rounded-lg border text-sm sm:text-base font-medium transition-colors flex items-center justify-between gap-4 min-h-[54px] ${btnStyle}`}
                  >
                    <span>{opt[language]}</span>
                    {hasAnswered && isAnswerCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-[#E9D8B8] shrink-0" />
                    )}
                    {hasAnswered && isSelected && !isAnswerCorrect && (
                      <XCircle className="w-5 h-5 text-[#963E32] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Immediate Educational Feedback & Next Action */}
            {hasAnswered && (
              <div className="mt-7 pt-6 border-t border-[#986B45]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      isCorrect ? 'text-[#172D27]' : 'text-[#963E32]'
                    }`}
                  >
                    {isCorrect ? t.quiz.correctBadge : t.quiz.incorrectBadge}
                  </div>
                  <p className="text-sm text-[#172D27]/85 leading-relaxed">
                    {currentQuestion.explanation[language]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#963E32] hover:bg-[#7d3228] text-[#F6F0E5] text-sm font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>
                    {currentIdx + 1 >= total ? t.quiz.finishQuiz : t.quiz.nextQuestion}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
