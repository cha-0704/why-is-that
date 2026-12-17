import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  MessageCircleHeart,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { TODO_CATEGORIES } from '../data/developmentData';
import {
  BORA_PORTRAITS,
  BoraMood,
  COMIC_EPISODES,
  ComicChoice,
} from '../data/comicEpisodes';
import { TodoCategory } from '../types';
import { IllustrationCard } from './IllustrationCard';

interface ComicDialogueSectionProps {
  existingTodoTexts: string[];
  onAddRecommendedTodo: (text: string, category: TodoCategory) => void;
}

interface ComicBeatHistory {
  stepId: string;
  sceneCaption: string;
  boraIntroMood: BoraMood;
  boraIntroLine: string;
  boraIntroSfx: string;
  choice: ComicChoice;
}

export function ComicDialogueSection({
  existingTodoTexts,
  onAddRecommendedTodo,
}: ComicDialogueSectionProps) {
  const [episodeIndex, setEpisodeIndex] = useState(0);
  const [history, setHistory] = useState<ComicBeatHistory[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const episode = COMIC_EPISODES[episodeIndex];
  const currentStep = episode.steps[currentStepIndex];

  const activeBoraMood: BoraMood = useMemo(() => {
    if (isFinished) return episode.ending.boraMood;
    if (history.length > 0 && currentStepIndex === history.length) {
      return currentStep.boraMood;
    }
    return currentStep?.boraMood ?? episode.coverMood;
  }, [isFinished, episode, history.length, currentStepIndex, currentStep]);

  const selectEpisode = (idx: number) => {
    setEpisodeIndex(idx);
    setHistory([]);
    setCurrentStepIndex(0);
    setIsFinished(false);
  };

  const handleRestartEpisode = () => {
    setHistory([]);
    setCurrentStepIndex(0);
    setIsFinished(false);
  };

  const handleChoose = (choice: ComicChoice) => {
    if (!currentStep) return;

    const beat: ComicBeatHistory = {
      stepId: currentStep.id,
      sceneCaption: currentStep.sceneCaption,
      boraIntroMood: currentStep.boraMood,
      boraIntroLine: currentStep.boraLine,
      boraIntroSfx: currentStep.sfx,
      choice,
    };

    setHistory((prev) => [...prev, beat]);

    if (currentStepIndex + 1 < episode.steps.length) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const nextEpisodeIndex = (episodeIndex + 1) % COMIC_EPISODES.length;
  const endingTodoAdded = existingTodoTexts.includes(
    episode.ending.suggestedTodo.text
  );
  const endingTodoCat = TODO_CATEGORIES[episode.ending.suggestedTodo.category];

  return (
    <div className="space-y-6">
      {/* Character Intro + Episode Picker */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-[#FFF6FA] border border-[#F3DCE7] rounded-3xl p-5 sm:p-6 flex items-center gap-4">
          <IllustrationCard
            src={BORA_PORTRAITS[activeBoraMood]}
            alt="보라빛 꽃핀을 꽂고 환하게 웃는 열세 살 중학생 보라 일러스트"
            fallbackLabel="열세 살 보라"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl border-2 border-white shadow-xs shrink-0"
          />
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-semibold text-[#B84770]">
              열세 살 중1 친구 · 보라의 만화 토크
            </p>
            <h2 className="font-display text-xl sm:text-2xl text-[#382D3B] leading-snug">
              &ldquo;말풍선을 골라 같이 풀어 볼래?&rdquo;
            </h2>
            <p className="text-xs sm:text-sm text-[#6D5F70] leading-relaxed">
              사춘기·시험·친구 고민을 만화 컷처럼 주고받으며 서로의 속마음을 귀엽고 편안하게 이해해요.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#EAE0EC] rounded-3xl p-5 sm:p-6 space-y-3">
          <p className="text-xs font-semibold text-[#6F63B8]">
            보고 싶은 만화 에피소드 고르기
          </p>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
            role="tablist"
            aria-label="만화 에피소드 선택"
          >
            {COMIC_EPISODES.map((ep, idx) => {
              const active = idx === episodeIndex;
              return (
                <button
                  key={ep.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectEpisode(idx)}
                  className={`min-h-[60px] p-3.5 rounded-2xl text-left border transition-colors ${
                    active
                      ? 'bg-[#FFF3F8] border-[#E06D94] text-[#382D3B]'
                      : 'bg-[#FFFDF9] border-[#EFE4EC] hover:border-[#DEC6D5] text-[#55485A]'
                  }`}
                >
                  <p className="text-[11px] font-semibold text-[#B84770]">
                    {ep.episodeNumber}
                    <span className="mx-1.5 text-[#DFC4D2]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#7B6B80] font-medium">
                      {ep.stageLabel}
                    </span>
                  </p>
                  <p className="text-sm font-semibold mt-0.5 truncate">
                    {ep.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Pastel Comic Strip Board */}
      <section className="bg-[#FFFDF9] border-2 border-[#EEDEE9] rounded-3xl p-5 sm:p-8 space-y-6">
        {/* Comic Strip Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F3E8F0]">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#6F63B8]">
              {episode.episodeNumber} · {episode.stageLabel}
            </p>
            <h3 className="font-display text-2xl text-[#382D3B]">
              {episode.title}
            </h3>
            <p className="text-sm text-[#6D5F70]">{episode.subtitle}</p>
          </div>

          {history.length > 0 && (
            <button
              type="button"
              onClick={handleRestartEpisode}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FAF4F8] hover:bg-[#F2E6EE] text-xs font-semibold text-[#5E5063] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              다른 대답으로 다시 보기
            </button>
          )}
        </div>

        {/* Completed Comic Panels */}
        <div className="space-y-6">
          {history.map((beat, idx) => (
            <div
              key={`${beat.stepId}_${idx}`}
              className="space-y-4 pb-6 border-b border-dashed border-[#EADBE5] animate-pop-settle"
            >
              <p className="text-xs font-semibold text-[#8A758E]">
                {beat.sceneCaption}
              </p>

              {/* Cut A: Bora's opening bubble */}
              <div className="flex items-start gap-3.5 sm:gap-4">
                <IllustrationCard
                  src={BORA_PORTRAITS[beat.boraIntroMood]}
                  alt="말하는 보라 표정"
                  fallbackLabel="보라"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-[#F3DCE7] shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-[#B84770]">보라 (13세)</span>
                    <span className="text-[#9E88A3] font-display">
                      {beat.boraIntroSfx}
                    </span>
                  </div>
                  <div className="bg-white border-2 border-[#F1DCE7] rounded-3xl rounded-tl-md px-5 py-4 text-[15px] text-[#382D3B] leading-relaxed">
                    {beat.boraIntroLine}
                  </div>
                </div>
              </div>

              {/* Cut B: User's selected reply bubble (right-aligned comic speech bubble) */}
              <div className="flex justify-end pl-8 sm:pl-20">
                <div className="max-w-xl space-y-1 text-right">
                  <p className="text-xs font-semibold text-[#5647A8]">
                    나의 말풍선 · {beat.choice.label}
                  </p>
                  <div className="bg-[#F3EEFF] border-2 border-[#DCD2F6] rounded-3xl rounded-tr-md px-5 py-3.5 text-[15px] text-[#362C4D] font-medium leading-relaxed text-left">
                    {beat.choice.userBubble}
                  </div>
                </div>
              </div>

              {/* Cut C: Bora's reaction bubble */}
              <div className="flex items-start gap-3.5 sm:gap-4">
                <IllustrationCard
                  src={BORA_PORTRAITS[beat.choice.boraMood]}
                  alt="반응하는 보라 표정"
                  fallbackLabel="보라"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-[#D4EEDF] shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-[#2B7A57]">보라의 반응</span>
                    <span className="text-[#8E7C94] font-display">
                      {beat.choice.sfx}
                    </span>
                    <span aria-hidden="true" className="text-[#D4C5D8]">
                      ·
                    </span>
                    <span className="text-[#6F63B8] font-medium">
                      {beat.choice.insightTag}
                    </span>
                  </div>
                  <div className="bg-[#F2FBF6] border-2 border-[#D2ECDD] rounded-3xl rounded-tl-md px-5 py-4 text-[15px] text-[#243B30] leading-relaxed">
                    {beat.choice.boraReply}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Current Interactive Step (if not finished) */}
          {!isFinished && currentStep && (
            <div className="space-y-5 animate-pop-settle">
              <p className="text-xs font-semibold text-[#8A758E]">
                {currentStep.sceneCaption}
              </p>

              <div className="flex items-start gap-3.5 sm:gap-4">
                <IllustrationCard
                  src={BORA_PORTRAITS[currentStep.boraMood]}
                  alt="이야기하는 열세 살 보라"
                  fallbackLabel="보라"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border-2 border-[#F1DCE7] shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-[#B84770]">보라 (13세)</span>
                    <span className="text-[#9E88A3] font-display">
                      {currentStep.sfx}
                    </span>
                  </div>
                  <div className="bg-white border-2 border-[#E06D94]/45 rounded-3xl rounded-tl-md px-5 py-4 text-[15px] sm:text-base text-[#382D3B] leading-relaxed">
                    {currentStep.boraLine}
                  </div>
                </div>
              </div>

              {/* Reply Choices */}
              <div className="pl-0 sm:pl-28 space-y-2.5">
                <p className="text-xs font-semibold text-[#6F63B8] flex items-center gap-1.5">
                  <MessageCircleHeart className="w-4 h-4" aria-hidden="true" />
                  보라에게 어떻게 답해 줄까요? (눌러서 다음 컷 이어가기)
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentStep.choices.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => handleChoose(choice)}
                      className="min-h-[76px] p-4 rounded-2xl bg-[#FCF9FF] hover:bg-[#F4EEFF] border-2 border-[#E4DBF7] hover:border-[#6F63B8] text-left transition-colors space-y-1.5"
                    >
                      <span className="block text-xs font-semibold text-[#6F63B8]">
                        {choice.label}
                      </span>
                      <span className="block text-sm text-[#382D3B] font-medium leading-relaxed">
                        {choice.userBubble}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Ending Panel */}
          {isFinished && (
            <div className="bg-[#FFF9F2] border-2 border-[#F2DFCA] rounded-3xl p-5 sm:p-6 space-y-5 animate-pop-settle">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <IllustrationCard
                  src={BORA_PORTRAITS[episode.ending.boraMood]}
                  alt="밝게 응원해 주는 열세 살 보라"
                  fallbackLabel="응원하는 보라"
                  className="w-24 h-24 rounded-3xl border-2 border-white shrink-0"
                />
                <div className="space-y-2.5 flex-1">
                  <p className="text-xs font-semibold text-[#A46024]">
                    만화 에피소드 완료 · 보라의 마지막 응원
                  </p>
                  <p className="text-[15px] sm:text-base font-medium text-[#382D3B] leading-relaxed">
                    &ldquo;{episode.ending.boraClosing}&rdquo;
                  </p>
                  <p className="text-xs sm:text-sm text-[#6B5847] leading-relaxed pt-2 border-t border-[#EFE0CE]">
                    {episode.ending.expertNote}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={endingTodoAdded}
                  onClick={() =>
                    onAddRecommendedTodo(
                      episode.ending.suggestedTodo.text,
                      episode.ending.suggestedTodo.category
                    )
                  }
                  className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
                    endingTodoAdded
                      ? 'bg-[#EDF9F3] text-[#246B4C] cursor-default'
                      : 'bg-[#E06D94] hover:bg-[#CC5880] text-white'
                  }`}
                >
                  {endingTodoAdded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      오늘의 할 일에 담김
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      오늘의 할 일에 담기 ({endingTodoCat.label})
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRestartEpisode}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-[#EAD8C3] hover:bg-[#FFFDF9] text-xs sm:text-sm font-medium text-[#5E4E40] transition-colors whitespace-nowrap"
                  >
                    다른 선택지 해보기
                  </button>
                  <button
                    type="button"
                    onClick={() => selectEpisode(nextEpisodeIndex)}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#6F63B8] hover:bg-[#5B4FA4] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    다음 만화 보기
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
