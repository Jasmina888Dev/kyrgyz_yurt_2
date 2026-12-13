import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  AlertCircle,
  Volume2,
  VolumeX,
  RotateCcw,
  GripVertical,
  Sparkles,
} from 'lucide-react';
import { Language } from '../types/yurt';
import { UI_TRANSLATIONS } from '../data/translations';
import { BUILD_STAGES } from '../data/yurtContent';
import {
  playWoodKnock,
  playFeltSoft,
  playSuccessChime,
  playErrorTone,
} from '../utils/soundEffects';
import { TundukEmblem } from './KyrgyzOrnaments';

interface BuildYurtGameProps {
  language: Language;
}

export const BuildYurtGame: React.FC<BuildYurtGameProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language];

  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [draggedOptionId, setDraggedOptionId] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  const stage = BUILD_STAGES[currentStageIdx];
  const hasKerege = completedStages.includes(0);
  const hasTunduk = completedStages.includes(1);
  const hasUuk = completedStages.includes(2);
  const hasFelt = completedStages.includes(3);
  const hasInterior = completedStages.includes(4);

  const handlePlaceOption = (optionId: string) => {
    if (isComplete) return;
    const chosen = stage.options.find((o) => o.id === optionId);
    if (!chosen) return;

    if (!chosen.isCorrect) {
      playErrorTone(soundEnabled);
      setFeedback({
        type: 'error',
        message: chosen.errorFeedback[language],
      });
      return;
    }

    // Correct placement!
    if (currentStageIdx === 3) {
      playFeltSoft(soundEnabled);
    } else if (currentStageIdx === 4) {
      playSuccessChime(soundEnabled);
    } else {
      playWoodKnock(soundEnabled);
    }

    const nextCompleted = [...completedStages, currentStageIdx];
    setCompletedStages(nextCompleted);
    setFeedback({
      type: 'success',
      message: stage.successNote[language],
    });

    if (currentStageIdx + 1 >= BUILD_STAGES.length) {
      setTimeout(() => {
        playSuccessChime(soundEnabled);
        setIsComplete(true);
      }, 550);
    } else {
      setTimeout(() => {
        setCurrentStageIdx((prev) => prev + 1);
      }, 700);
    }
  };

  const handleReset = () => {
    setCurrentStageIdx(0);
    setCompletedStages([]);
    setFeedback(null);
    setIsComplete(false);
  };

  const progressPercent = Math.round((completedStages.length / BUILD_STAGES.length) * 100);

  return (
    <section id="build" className="py-20 sm:py-28 bg-[#E9D8B8]/35 text-[#172D27]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Audio/Reset toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#963E32] mb-2">
              {t.builder.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#172D27] mb-3">
              {t.builder.title}
            </h2>
            <p className="text-base text-[#172D27]/80 leading-relaxed">{t.builder.subtitle}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#986B45]/30 bg-[#F6F0E5] hover:bg-white text-xs font-semibold text-[#172D27] transition-colors min-h-[40px] whitespace-nowrap"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#963E32]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#172D27]/50" />
              )}
              <span>{soundEnabled ? t.builder.soundOn : t.builder.soundOff}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#986B45]/30 bg-[#F6F0E5] hover:bg-white text-xs font-semibold text-[#172D27] transition-colors min-h-[40px] whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 text-[#986B45]" />
              <span>{t.builder.resetGame}</span>
            </button>
          </div>
        </div>

        {/* 5-Stage Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#172D27]/75 mb-2 tabular-nums">
            <span>
              {t.builder.stageLabel} {Math.min(currentStageIdx + 1, BUILD_STAGES.length)}{' '}
              {t.builder.ofLabel} {BUILD_STAGES.length}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#986B45]/20 overflow-hidden">
            <div
              className="h-full bg-[#963E32] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="grid grid-cols-5 gap-2 mt-3">
            {BUILD_STAGES.map((st, idx) => {
              const done = completedStages.includes(idx);
              const active = !isComplete && idx === currentStageIdx;
              return (
                <div
                  key={st.id}
                  className={`px-2.5 py-2 rounded-md text-xs border transition-colors ${
                    done
                      ? 'bg-[#172D27] text-[#E9D8B8] border-[#172D27]'
                      : active
                        ? 'bg-[#F6F0E5] text-[#172D27] border-[#963E32] font-semibold'
                        : 'bg-[#F6F0E5]/50 text-[#172D27]/50 border-[#986B45]/15'
                  }`}
                >
                  <span className="font-mono tabular-nums mr-1">0{st.stepNumber}.</span>
                  <span className="hidden sm:inline">
                    {st.title[language].split(':')[1]?.trim() || st.title[language]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Construction Arena */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Visual Assembly Stage (Drop Target) */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingOver(true);
            }}
            onDragLeave={() => setIsDraggingOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDraggingOver(false);
              const optId = e.dataTransfer.getData('text/plain') || draggedOptionId;
              if (optId) handlePlaceOption(optId);
            }}
            className={`lg:col-span-7 rounded-xl border-2 transition-colors relative overflow-hidden flex flex-col justify-between min-h-[420px] sm:min-h-[480px] ${
              isDraggingOver
                ? 'border-[#963E32] bg-[#E9D8B8]/50'
                : 'border-[#986B45]/30 bg-gradient-to-b from-[#17243B] via-[#2b3f54] to-[#566b4c]'
            }`}
          >
            {/* Top label inside stage */}
            <div className="relative z-10 flex items-center justify-between px-5 pt-4 text-xs text-[#E9D8B8]">
              <span className="font-semibold tracking-wider uppercase">
                {t.builder.dropZoneTitle}
              </span>
              <span className="opacity-80">{t.builder.dropZoneHint}</span>
            </div>

            {/* Layered SVG Architectural Construction Canvas */}
            <div className="relative flex-1 flex items-center justify-center p-4">
              <svg
                viewBox="0 0 640 420"
                className="w-full max-w-2xl h-auto select-none"
                role="img"
                aria-label="Interactive Kyrgyz Yurt Construction Canvas"
              >
                {/* Tien Shan Mountain Backdrop */}
                <path
                  d="M0 295 L110 215 L195 255 L310 185 L430 248 L535 205 L640 275 L640 420 L0 420 Z"
                  fill="#172D27"
                  fillOpacity="0.48"
                />
                {/* Meadow Ground */}
                <ellipse cx="320" cy="348" rx="260" ry="44" fill="#3D5239" />
                <ellipse
                  cx="320"
                  cy="346"
                  rx="165"
                  ry="26"
                  fill="#6E5438"
                  fillOpacity={hasKerege ? 0.55 : 0.25}
                  stroke="#E9D8B8"
                  strokeDasharray="6 6"
                  strokeOpacity={hasKerege ? 0.2 : 0.55}
                  strokeWidth="1.5"
                />

                {/* Stage 5: Interior Shyrdak, Sandyk & Hearth (visible before felt closes or via cutaway glow!) */}
                {hasInterior && (
                  <g>
                    <ellipse cx="320" cy="345" rx="135" ry="18" fill="#963E32" />
                    <ellipse
                      cx="320"
                      cy="345"
                      rx="115"
                      ry="14"
                      fill="none"
                      stroke="#E9D8B8"
                      strokeWidth="2.5"
                      strokeDasharray="8 4"
                    />
                    {/* Sandyk Chests at Tör */}
                    <rect x="288" y="316" width="64" height="20" rx="2" fill="#6B3F22" />
                    <rect x="294" y="308" width="52" height="9" rx="2" fill="#963E32" />
                    {/* Warm Hearth Smoke from Tündük */}
                    <path
                      d="M320 92 C312 68 332 52 322 28"
                      stroke="#F6F0E5"
                      strokeOpacity="0.55"
                      strokeWidth="5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                )}

                {/* Stage 1: Kerege Lattice Wall & Bosogo Doorway */}
                {hasKerege && (
                  <g>
                    {/* Back curved lattice */}
                    <path
                      d="M168 334 L168 238 Q320 218 472 238 L472 334"
                      fill="none"
                      stroke="#A6764C"
                      strokeWidth="3"
                    />
                    {/* Lattice cross-hatching */}
                    {Array.from({ length: 15 }).map((_, i) => {
                      const x = 175 + i * 20;
                      return (
                        <g key={i} stroke="#986B45" strokeWidth="2.2" strokeOpacity="0.85">
                          <line x1={x} y1={236} x2={x + 18} y2={336} />
                          <line x1={x + 18} y1={236} x2={x} y2={336} />
                        </g>
                      );
                    })}
                    {/* Bosogo Carved Door Frame */}
                    <rect
                      x="295"
                      y="244"
                      width="50"
                      height="96"
                      fill="#5A341B"
                      stroke="#E9D8B8"
                      strokeWidth="2"
                    />
                    <rect x="303" y="254" width="16" height="82" fill="#875633" />
                    <rect x="321" y="254" width="16" height="82" fill="#875633" />
                  </g>
                )}

                {/* Stage 2: Bakan Pole & Tündük Crown */}
                {hasTunduk && (
                  <g>
                    {!hasUuk && (
                      /* Temporary bakan hoisting pole while uuk are not yet connected */
                      <line
                        x1="320"
                        y1="345"
                        x2="320"
                        y2="115"
                        stroke="#875633"
                        strokeWidth="5"
                        strokeDasharray="4 2"
                      />
                    )}
                    {/* Tunduk Birch Ring & Chambarak Cross-Slats */}
                    <ellipse
                      cx="320"
                      cy="108"
                      rx="50"
                      ry="16"
                      fill="#17243B"
                      fillOpacity="0.35"
                      stroke="#875633"
                      strokeWidth="7"
                    />
                    <path d="M276 105 Q320 90 364 105" stroke="#875633" strokeWidth="3.5" fill="none" />
                    <path d="M276 111 Q320 124 364 111" stroke="#875633" strokeWidth="3.5" fill="none" />
                    <line x1="320" y1="92" x2="320" y2="124" stroke="#875633" strokeWidth="3.5" />
                  </g>
                )}

                {/* Stage 3: Curved Kyrgyz Uuk Roof Poles */}
                {hasUuk && (
                  <g stroke="#A6764C" strokeWidth="3" fill="none">
                    {Array.from({ length: 17 }).map((_, i) => {
                      const tNorm = i / 16;
                      const wallX = 168 + tNorm * 304;
                      const wallY = 238;
                      const tundukX = 272 + tNorm * 96;
                      const tundukY = 112;
                      const ctrlX = wallX + (tundukX - wallX) * 0.25;
                      const ctrlY = wallY - 68;
                      return (
                        <path
                          key={i}
                          d={`M ${wallX} ${wallY} Q ${ctrlX} ${ctrlY} ${tundukX} ${tundukY}`}
                        />
                      );
                    })}
                  </g>
                )}

                {/* Stage 4: Tuurduk, Üzük, Tündük Jabuu & Tegirich Band */}
                {hasFelt && (
                  <g>
                    {/* Wall Felt (Tuurduk) */}
                    <path
                      d="M166 238 L166 336 Q320 356 474 336 L474 238 Z"
                      fill="#F4EFE4"
                      fillOpacity="0.94"
                      stroke="#D7C7AE"
                      strokeWidth="2"
                    />
                    {/* Roof Felt (Üzük) */}
                    <path
                      d="M166 238 Q195 155 272 110 L368 110 Q445 155 474 238 Q320 258 166 238 Z"
                      fill="#F6F0E5"
                      fillOpacity="0.96"
                      stroke="#D7C7AE"
                      strokeWidth="2"
                    />
                    {/* Heritage Red Patterned Tegirich Band */}
                    <path
                      d="M166 244 Q320 264 474 244 L474 260 Q320 280 166 260 Z"
                      fill="#963E32"
                    />
                    {/* Re-draw Doorway & Tunduk top rim cleanly over felt */}
                    <rect
                      x="295"
                      y="252"
                      width="50"
                      height="92"
                      fill="#5A341B"
                      stroke="#E9D8B8"
                      strokeWidth="2"
                    />
                    <rect x="302" y="260" width="16" height="80" fill="#875633" />
                    <rect x="322" y="260" width="16" height="80" fill="#875633" />
                    {/* Tunduk crown & half-open felt jabuu */}
                    <ellipse
                      cx="320"
                      cy="108"
                      rx="50"
                      ry="15"
                      fill="#17243B"
                      fillOpacity="0.55"
                      stroke="#875633"
                      strokeWidth="6"
                    />
                    <path d="M278 106 Q320 92 362 106" stroke="#875633" strokeWidth="3" fill="none" />
                    <path d="M278 110 Q320 122 362 110" stroke="#875633" strokeWidth="3" fill="none" />
                    <path
                      d="M270 104 Q320 84 370 104 L356 90 Q320 76 284 90 Z"
                      fill="#EFE7D6"
                      stroke="#CBB99B"
                      strokeWidth="1.5"
                    />
                    {/* Tension Ropes */}
                    <path d="M220 175 L166 250 M420 175 L474 250 M320 124 L295 252" stroke="#986B45" strokeWidth="1.5" />
                  </g>
                )}

                {/* Interior Cutaway Window Badge when completed */}
                {hasInterior && (
                  <g>
                    <circle cx="320" cy="298" r="24" fill="#963E32" fillOpacity="0.85" />
                    <path d="M306 298 L334 298 M320 284 L320 312" stroke="#E9D8B8" strokeWidth="2.5" />
                    <circle cx="320" cy="298" r="16" fill="none" stroke="#E9D8B8" strokeWidth="1.5" />
                  </g>
                )}
              </svg>
            </div>

            {/* Feedback Banner inside stage */}
            <div className="px-5 pb-4 min-h-[56px]">
              <AnimatePresence mode="wait">
                {feedback && (
                  <motion.div
                    key={feedback.message}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`rounded-md px-4 py-2.5 text-xs sm:text-sm font-medium flex items-center gap-2.5 ${
                      feedback.type === 'success'
                        ? 'bg-[#172D27] text-[#E9D8B8] border border-[#E9D8B8]/25'
                        : 'bg-[#963E32] text-[#F6F0E5]'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#E9D8B8]" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{feedback.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Stage Instructions & Draggable/Clickable Component Tray OR Celebration */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#986B45]/25 bg-[#F6F0E5] p-6 sm:p-8">
            {isComplete ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center my-auto py-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#172D27] text-[#E9D8B8] flex items-center justify-center mb-5">
                  <TundukEmblem size={36} />
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#963E32] mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.builder.stepCompleted} · 5 / 5</span>
                </div>
                <h3 className="font-serif text-3xl font-semibold text-[#172D27] mb-3">
                  {t.builder.congratsTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#172D27]/80 leading-relaxed mb-8">
                  {t.builder.congratsSubtitle}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#963E32] hover:bg-[#7d3228] text-[#F6F0E5] text-sm font-semibold tracking-wider transition-colors min-h-[44px]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.builder.playAgain}</span>
                </button>
              </motion.div>
            ) : (
              <>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#172D27] mb-3">
                    {stage.title[language]}
                  </h3>
                  <p className="text-sm sm:text-base text-[#172D27]/85 leading-relaxed mb-4">
                    {stage.instruction[language]}
                  </p>
                  <p className="text-xs font-medium text-[#986B45] mb-6">
                    {stage.hint[language]}
                  </p>

                  <div className="text-xs font-semibold uppercase tracking-wider text-[#172D27]/60 mb-3">
                    {t.builder.dragOrClickHint}
                  </div>

                  <div className="space-y-3">
                    {stage.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          setDraggedOptionId(opt.id);
                          e.dataTransfer.setData('text/plain', opt.id);
                        }}
                        onDragEnd={() => {
                          setDraggedOptionId(null);
                          setIsDraggingOver(false);
                        }}
                        onClick={() => handlePlaceOption(opt.id)}
                        className="w-full text-left p-4 rounded-lg border border-[#986B45]/30 bg-white/80 hover:bg-white hover:border-[#963E32] transition-all cursor-grab active:cursor-grabbing flex items-center justify-between gap-3 group min-h-[60px]"
                      >
                        <div>
                          <div className="text-sm sm:text-base font-semibold text-[#172D27] group-hover:text-[#963E32] transition-colors">
                            {opt.label[language]}
                          </div>
                          <div className="text-xs text-[#986B45] mt-0.5">
                            {opt.materialTag[language]}
                          </div>
                        </div>
                        <GripVertical className="w-4 h-4 text-[#986B45]/50 group-hover:text-[#963E32] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
