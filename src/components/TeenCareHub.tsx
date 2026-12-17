import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  HeartHandshake,
  MessageCircleHeart,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Wind,
} from 'lucide-react';
import { TODO_CATEGORIES } from '../data/developmentData';
import {
  CSAT_TIMELINE_TIPS,
  getStressPrescription,
  GROUNDING_STEPS,
  SELF_CARE_REFRAMES,
  TEEN_PARENT_GUIDES,
  TEEN_STAGES,
} from '../data/teenCareData';
import { TeenStageId, TodoCategory } from '../types';
import { ComicDialogueSection } from './ComicDialogueSection';

interface TeenCareHubProps {
  existingTodoTexts: string[];
  onAddRecommendedTodo: (text: string, category: TodoCategory) => void;
  onStartTeenCheck: () => void;
}

type HubMode = 'comic' | 'parent' | 'selfcare';

const BREATH_PHASES = [
  { label: '코로 천천히 들이마시기', seconds: 4, scale: 1.18, hint: '배가 풍선처럼 부드럽게 부풀어요' },
  { label: '숨을 편안하게 잠시 멈추기', seconds: 4, scale: 1.18, hint: '어깨 힘을 살짝 내려놓아 보세요' },
  { label: '입으로 길게 내쉬기', seconds: 4, scale: 0.9, hint: '긴장과 걱정을 숨과 함께 흘려보내요' },
] as const;

export function TeenCareHub({
  existingTodoTexts,
  onAddRecommendedTodo,
  onStartTeenCheck,
}: TeenCareHubProps) {
  const [mode, setMode] = useState<HubMode>('comic');
  const [selectedStage, setSelectedStage] = useState<TeenStageId | 'all'>('all');

  // Self-care states
  const [stressLevel, setStressLevel] = useState<number>(5);
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathState, setBreathState] = useState<{
    phaseIndex: number;
    secondsLeft: number;
    completedCycles: number;
  }>({
    phaseIndex: 0,
    secondsLeft: BREATH_PHASES[0].seconds,
    completedCycles: 0,
  });
  const [checkedGrounding, setCheckedGrounding] = useState<number[]>([]);
  const [revealedReframes, setRevealedReframes] = useState<string[]>([
    SELF_CARE_REFRAMES[0].id,
  ]);

  const filteredParentGuides = useMemo(() => {
    if (selectedStage === 'all') return TEEN_PARENT_GUIDES;
    return TEEN_PARENT_GUIDES.filter((g) => g.stage === selectedStage);
  }, [selectedStage]);

  const prescription = useMemo(
    () => getStressPrescription(stressLevel),
    [stressLevel]
  );

  // Interactive 4-4-4 breathing timer
  useEffect(() => {
    if (!isBreathing) return;
    const interval = window.setInterval(() => {
      setBreathState((prev) => {
        if (prev.secondsLeft > 1) {
          return { ...prev, secondsLeft: prev.secondsLeft - 1 };
        }
        const nextPhase = (prev.phaseIndex + 1) % BREATH_PHASES.length;
        return {
          phaseIndex: nextPhase,
          secondsLeft: BREATH_PHASES[nextPhase].seconds,
          completedCycles:
            nextPhase === 0 ? prev.completedCycles + 1 : prev.completedCycles,
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isBreathing]);

  const resetBreathing = () => {
    setIsBreathing(false);
    setBreathState({
      phaseIndex: 0,
      secondsLeft: BREATH_PHASES[0].seconds,
      completedCycles: 0,
    });
  };

  const toggleGroundingStep = (count: number) => {
    setCheckedGrounding((prev) =>
      prev.includes(count) ? prev.filter((c) => c !== count) : [...prev, count]
    );
  };

  const toggleReframeCard = (id: string) => {
    setRevealedReframes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeBreath = BREATH_PHASES[breathState.phaseIndex];
  const allGroundingDone = checkedGrounding.length === GROUNDING_STEPS.length;

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="bg-[#F6F3FF] border border-[#E3DCF6] rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-medium text-[#64578A]">
            사춘기 · 중학교 · 고등학교 · 수능·입시 집중 케어
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-[#382D3B] leading-snug text-balance">
            가장 대하기 어려운 청소년기, 부모 대처법과 자가 치유를 함께해요
          </h1>
          <p className="text-[15px] text-[#5B5070] leading-relaxed">
            사춘기 반항부터 중·고등학교 학업 스트레스, 수능 전후 극심한 불안까지
            부모님이 덜 상처받고 현명하게 대처하는 법과 청소년 스스로 마음을 다독이는 자가 치유 도구를 모았습니다.
          </p>
        </div>

        {/* Workspace Mode Switch (Inside workspace, never in top header) */}
        <div
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E5DDF7] rounded-2xl shrink-0 self-start lg:self-end"
          role="tablist"
          aria-label="청소년 케어 관점 선택"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'comic'}
            onClick={() => setMode('comic')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              mode === 'comic'
                ? 'bg-[#E06D94] text-white'
                : 'text-[#6B5461] hover:bg-[#FFF2F6]'
            }`}
          >
            <MessageCircleHeart className="w-4 h-4" aria-hidden="true" />
            보라 만화 대화
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'parent'}
            onClick={() => setMode('parent')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              mode === 'parent'
                ? 'bg-[#6F63B8] text-white'
                : 'text-[#5F5475] hover:bg-[#F5F1FF]'
            }`}
          >
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            부모님 대처법
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'selfcare'}
            onClick={() => setMode('selfcare')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              mode === 'selfcare'
                ? 'bg-[#3D9970] text-white'
                : 'text-[#39624F] hover:bg-[#EEF9F3]'
            }`}
          >
            <Wind className="w-4 h-4" aria-hidden="true" />
            자가 치유법
          </button>
        </div>
      </section>

      {mode === 'comic' ? (
        <ComicDialogueSection
          existingTodoTexts={existingTodoTexts}
          onAddRecommendedTodo={onAddRecommendedTodo}
        />
      ) : mode === 'parent' ? (
        <div className="space-y-8">
          {/* Stage Filter Bar */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="청소년 시기별 필터"
          >
            {TEEN_STAGES.map((stage) => {
              const active = selectedStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedStage(stage.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#382D3B] text-white border-[#382D3B]'
                      : 'bg-white text-[#5F5263] border-[#EAE0E7] hover:bg-[#FAF5F8]'
                  }`}
                >
                  {stage.label}
                </button>
              );
            })}
          </div>

          {/* Parent Coping Cards */}
          <div className="space-y-6">
            {filteredParentGuides.map((guide) => {
              const todoAdded = existingTodoTexts.includes(guide.suggestedTodo.text);
              const catMeta = TODO_CATEGORIES[guide.suggestedTodo.category];
              return (
                <article
                  key={guide.id}
                  className="bg-white border border-[#EAE0EC] rounded-3xl p-6 sm:p-8 space-y-6"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#6F63B8]">
                      {guide.stageLabel}
                      <span className="mx-2 text-[#D5C9E8]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#7D6C80] font-normal">
                        부모님 현장 대처 가이드
                      </span>
                    </p>
                    <h2 className="font-display text-2xl text-[#382D3B] leading-snug">
                      {guide.title}
                    </h2>
                    <p className="text-sm text-[#6D5F70]">
                      흔한 장면: {guide.commonScene}
                    </p>
                  </div>

                  {/* Why it happens */}
                  <div className="pt-4 border-t border-[#F4ECF2] space-y-1.5">
                    <h3 className="text-xs font-semibold text-[#5647A8]">
                      01. 왜 이런 행동이 나타날까요?
                    </h3>
                    <p className="text-[15px] text-[#453A4A] leading-relaxed">
                      {guide.whyItHappens}
                    </p>
                  </div>

                  {/* Dialogue comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[#EEF9F3] rounded-2xl p-5 space-y-1.5">
                      <p className="text-xs font-semibold text-[#246B4C]">
                        이렇게 말해 주세요 (마음을 여는 대화)
                      </p>
                      <p className="text-[15px] text-[#243B30] font-medium leading-relaxed">
                        {guide.doSay}
                      </p>
                    </div>
                    <div className="bg-[#FFF2F6] rounded-2xl p-5 space-y-1.5">
                      <p className="text-xs font-semibold text-[#9E2E52]">
                        갈등을 키우는 표현 (피해 주세요)
                      </p>
                      <p className="text-[15px] text-[#5C414B] leading-relaxed">
                        {guide.avoidSay}
                      </p>
                    </div>
                  </div>

                  {/* 3-Step Parent Action */}
                  <div className="pt-4 border-t border-[#F4ECF2] space-y-3">
                    <h3 className="text-xs font-semibold text-[#2B7A57]">
                      02. 부모님 3단계 대처 방법
                    </h3>
                    <ol className="space-y-2.5 text-sm text-[#4F4354] leading-relaxed">
                      {guide.parentSteps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-semibold text-[#3D9970] tabular-nums shrink-0">
                            0{idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Expert Summary + To-Do Bridge */}
                  <div className="bg-[#FFF9F2] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-2xl">
                      <p className="text-xs font-semibold text-[#8C5B2B]">
                        03. 전문가 핵심 결론
                      </p>
                      <p className="text-sm text-[#4A3C31] leading-relaxed">
                        {guide.expertSummary}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={todoAdded}
                      onClick={() =>
                        onAddRecommendedTodo(
                          guide.suggestedTodo.text,
                          guide.suggestedTodo.category
                        )
                      }
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                        todoAdded
                          ? 'bg-[#EDF9F3] text-[#246B4C] cursor-default'
                          : 'bg-[#E06D94] hover:bg-[#CC5880] text-white'
                      }`}
                    >
                      {todoAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          할 일에 담김
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          실천 할 일 담기 ({catMeta.label})
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* CSAT D-Day Timeline Roadmap */}
          <section className="bg-[#FFF8F2] border border-[#F2E0CE] rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#A46024]">
                  수능·입시 집중 시기별 가이드
                </p>
                <h2 className="font-display text-2xl text-[#382D3B]">
                  수능 D-100부터 시험 직후까지, 부모와 수험생의 마음 동행표
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMode('selfcare')}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-white border border-[#EED9C4] hover:bg-[#FFFDF9] text-xs font-semibold text-[#8C5220] transition-colors whitespace-nowrap shrink-0"
              >
                수험생 자가 치유 도구 열기
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CSAT_TIMELINE_TIPS.map((item) => (
                <div
                  key={item.phase}
                  className="bg-white border border-[#F1E2D3] rounded-2xl p-5 space-y-3"
                >
                  <h3 className="font-semibold text-[15px] text-[#382D3B]">
                    {item.phase}
                  </h3>
                  <div className="space-y-2 text-sm leading-relaxed">
                    <p className="text-[#56495B]">
                      <span className="font-semibold text-[#6F63B8]">부모님 역할: </span>
                      {item.parentRole}
                    </p>
                    <p className="text-[#56495B]">
                      <span className="font-semibold text-[#B84770]">수험생 자가 관리: </span>
                      {item.selfCareTip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* ==================== SELF-CARE / SELF-REGULATION LAB ==================== */
        <div className="space-y-8">
          {/* 1. Interactive Stress Thermometer & Self-Care Prescription */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-[#EFE2EA] rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#B84770]">
                  자가 치유 1단계 · 마음 온도계
                </p>
                <h2 className="font-display text-2xl text-[#382D3B]">
                  지금 내 마음의 스트레스·불안은 몇 점인가요?
                </h2>
                <p className="text-sm text-[#6D5F70]">
                  1점(매우 평온함)부터 10점(너무 버거움) 중 지금 기분에 가까운 숫자를 눌러 보세요.
                </p>
              </div>

              <div
                className="grid grid-cols-5 sm:grid-cols-10 gap-2"
                role="group"
                aria-label="현재 스트레스 점수 선택"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                  const active = stressLevel === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setStressLevel(num)}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl font-semibold text-sm tabular-nums transition-colors border ${
                        active
                          ? 'bg-[#E06D94] text-white border-[#E06D94]'
                          : 'bg-[#FFF9FB] text-[#5B4D60] border-[#EFE0E8] hover:border-[#E06D94]'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#FFF7FA] border border-[#F3DFE8] rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl text-[#382D3B]">
                    {prescription.stateTitle}
                  </h3>
                  <span className="text-xs font-semibold text-[#B84770] tabular-nums">
                    선택: {stressLevel}점 ({prescription.rangeLabel})
                  </span>
                </div>
                <p className="text-sm text-[#5A4C5E] leading-relaxed">
                  {prescription.message}
                </p>
                <ol className="space-y-2 text-sm text-[#453A4A] leading-relaxed pt-1">
                  {prescription.actions.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#E06D94] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ol>

                <div className="pt-2">
                  {(() => {
                    const added = existingTodoTexts.includes(
                      prescription.recommendedTodo.text
                    );
                    return (
                      <button
                        type="button"
                        disabled={added}
                        onClick={() =>
                          onAddRecommendedTodo(
                            prescription.recommendedTodo.text,
                            prescription.recommendedTodo.category
                          )
                        }
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
                          added
                            ? 'bg-[#EDF9F3] text-[#246B4C] cursor-default'
                            : 'bg-[#E06D94] hover:bg-[#CC5880] text-white'
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            오늘의 할 일에 담김
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            오늘의 할 일에 담기: {prescription.recommendedTodo.text}
                          </>
                        )}
                      </button>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* 2. Interactive 4-4-4 Breathing Guide */}
            <div className="lg:col-span-5 bg-[#EEF9F3] border border-[#CFEBD9] rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#2B7A57]">
                  자가 치유 2단계 · 1분 진정 호흡
                </p>
                <h2 className="font-display text-2xl text-[#214233]">
                  4-4-4 파스텔 호흡 타이머
                </h2>
                <p className="text-sm text-[#3F6654] leading-relaxed">
                  시험 직전 심장이 두근거리거나 화가 치밀어 오를 때 3세트만 따라 쉬어 보세요.
                </p>
              </div>

              <div className="flex flex-col items-center justify-center py-4 space-y-5">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  <div
                    className="absolute inset-3 rounded-full bg-[#C8EEDB] transition-transform duration-1000 ease-in-out"
                    style={{
                      transform: `scale(${isBreathing ? activeBreath.scale : 1})`,
                      opacity: isBreathing ? 0.85 : 0.55,
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 w-28 h-28 rounded-full bg-white border border-[#CBEBD8] flex flex-col items-center justify-center text-center shadow-xs">
                    <span className="font-display text-3xl text-[#235D43] tabular-nums">
                      {breathState.secondsLeft}초
                    </span>
                    <span className="text-[11px] font-medium text-[#4D7864] mt-0.5 tabular-nums">
                      완료 {breathState.completedCycles}세트
                    </span>
                  </div>
                </div>

                <div className="text-center space-y-1 min-h-[48px]">
                  <p className="font-semibold text-base text-[#214233]">
                    {isBreathing ? activeBreath.label : '시작 버튼을 눌러 함께 숨 쉬어 볼까요?'}
                  </p>
                  <p className="text-xs text-[#476B59]">
                    {isBreathing
                      ? activeBreath.hint
                      : '4초 들이마시기 → 4초 멈추기 → 4초 내쉬기'}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsBreathing((prev) => !prev)}
                  className="min-h-[46px] px-6 py-2.5 rounded-2xl bg-[#3D9970] hover:bg-[#31815D] text-white text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  {isBreathing ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      잠시 멈추기
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" aria-hidden="true" />
                      호흡 시작하기
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={resetBreathing}
                  aria-label="호흡 타이머 초기화"
                  className="min-h-[46px] px-4 py-2.5 rounded-2xl bg-white border border-[#CBEBD8] hover:bg-[#F6FCF9] text-[#2B664B] text-sm font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  초기화
                </button>
              </div>
            </div>
          </section>

          {/* 3. 5-4-3-2-1 Grounding + Cognitive Reframing */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 5-4-3-2-1 Grounding */}
            <div className="lg:col-span-5 bg-white border border-[#EAE0EC] rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#6F63B8]">
                    자가 치유 3단계 · 불안 멈추기
                  </p>
                  <h2 className="font-display text-xl text-[#382D3B]">
                    5-4-3-2-1 감각 그라운딩
                  </h2>
                  <p className="text-xs text-[#6D5F70] leading-relaxed">
                    생각이 꼬리를 물고 멈추지 않을 때 오감으로 지금 여기로 돌아오는 연습이에요.
                  </p>
                </div>
                {checkedGrounding.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedGrounding([])}
                    className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium text-[#7D6C80] hover:bg-[#FAF4F8] shrink-0 whitespace-nowrap"
                  >
                    다시 하기
                  </button>
                )}
              </div>

              <ul className="space-y-2.5">
                {GROUNDING_STEPS.map((step) => {
                  const checked = checkedGrounding.includes(step.count);
                  return (
                    <li key={step.count}>
                      <button
                        type="button"
                        onClick={() => toggleGroundingStep(step.count)}
                        aria-pressed={checked}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-colors flex items-start gap-3 ${
                          checked
                            ? 'bg-[#F4FCF8] border-[#CBEBD8]'
                            : 'bg-[#FCF9FE] border-[#EDE5F5] hover:border-[#CFC1EA]'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 tabular-nums ${
                            checked
                              ? 'bg-[#3D9970] text-white'
                              : 'bg-white border border-[#D4C7EA] text-[#6F63B8]'
                          }`}
                        >
                          {checked ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            step.count
                          )}
                        </span>
                        <span className="space-y-0.5">
                          <span
                            className={`block text-sm font-semibold ${
                              checked
                                ? 'line-through text-[#698B7A]'
                                : 'text-[#382D3B]'
                            }`}
                          >
                            {step.sense}
                          </span>
                          <span className="block text-xs text-[#6E6174] leading-relaxed">
                            {step.prompt}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {allGroundingDone && (
                <p className="text-sm font-medium text-[#246B4C] bg-[#EEF9F3] rounded-2xl p-4 text-center">
                  5단계 그라운딩을 마쳤어요. 지금 이 순간, 한결 차분해진 나를 느껴 보세요.
                </p>
              )}
            </div>

            {/* Cognitive Reframing Cards */}
            <div className="lg:col-span-7 bg-[#FAF7FF] border border-[#E6DFF6] rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#5647A8]">
                  자가 치유 4단계 · 시험·사춘기 생각 바꾸기
                </p>
                <h2 className="font-display text-xl text-[#382D3B]">
                  불안한 생각을 나를 지키는 생각으로 바꿔 봐요
                </h2>
                <p className="text-xs text-[#6A5E80] leading-relaxed">
                  마음이 흔들리는 문장을 눌러 균형 잡힌 자기 대화와 바로 해볼 행동을 확인해 보세요.
                </p>
              </div>

              <div className="space-y-3">
                {SELF_CARE_REFRAMES.map((card) => {
                  const revealed = revealedReframes.includes(card.id);
                  return (
                    <div
                      key={card.id}
                      className="bg-white border border-[#E7E0F6] rounded-2xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleReframeCard(card.id)}
                        aria-expanded={revealed}
                        className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-[#FCF9FE] transition-colors"
                      >
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs font-semibold text-[#9E2E52]">
                            {card.stageLabel} · 힘든 생각
                          </p>
                          <p className="text-sm sm:text-[15px] font-semibold text-[#382D3B]">
                            {card.anxiousThought}
                          </p>
                        </div>
                        <span className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#F4F0FF] text-[#5647A8] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0">
                          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                          {revealed ? '접기' : '생각 바꾸기'}
                        </span>
                      </button>

                      {revealed && (
                        <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-[#F1ECF9] bg-[#F8FDFB] space-y-2">
                          <p className="text-xs font-semibold text-[#246B4C]">
                            나를 지키는 균형 생각
                          </p>
                          <p className="text-sm sm:text-[15px] text-[#213B2F] font-medium leading-relaxed">
                            {card.balancedThought}
                          </p>
                          <p className="text-xs text-[#4F6B5D] pt-1">
                            <span className="font-semibold text-[#2B7A57]">
                              지금 해볼 작은 행동:{' '}
                            </span>
                            {card.microAction}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Safe Self-Care Boundary & Professional Help Note */}
          <section className="bg-[#FFF9F2] border border-[#F1E0CE] rounded-3xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#F0DEC9] text-[#A46024] flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg text-[#382D3B]">
                  자가 치유로 버겁다면 도움을 청하는 것이 가장 큰 용기예요
                </h3>
                <p className="text-sm text-[#665445] leading-relaxed">
                  호흡과 그라운딩은 일상 불안과 시험 긴장을 낮추는 데 큰 도움이 되지만,
                  2주 이상 심한 불면·우울·공황·자해 충동이 이어진다면 혼자 견디지 말고
                  청소년전화 1388(24시간 무료 문자·카톡·전화), 학교 Wee클래스, 또는 정신건강상담전화 1577-0199에 꼭 연결해 주세요.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onStartTeenCheck}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6F63B8] hover:bg-[#5B4FA4] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              청소년 행동발달 체크하기
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
