import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ClipboardCheck } from 'lucide-react';
import {
  AGE_GROUPS,
  ASSESSMENT_QUESTIONS,
  DOMAINS,
  evaluateAssessment,
  FREQUENCY_OPTIONS,
  IMAGE_PATHS,
  RELATION_OPTIONS,
} from '../data/developmentData';
import {
  AgeGroupId,
  AssessmentReport,
  RelationType,
  TodoCategory,
} from '../types';
import { AssessmentReportView } from './AssessmentReportView';
import { IllustrationCard } from './IllustrationCard';

interface DevelopmentCheckerProps {
  initialAgeGroup?: AgeGroupId;
  existingTodoTexts: string[];
  onSaveReport: (report: AssessmentReport) => void;
  onAddRecommendedTodo: (text: string, category: TodoCategory) => void;
}

type CheckerStep = 'setup' | 'questions' | 'report';

export function DevelopmentChecker({
  initialAgeGroup = 'lower_elem',
  existingTodoTexts,
  onSaveReport,
  onAddRecommendedTodo,
}: DevelopmentCheckerProps) {
  const [step, setStep] = useState<CheckerStep>('setup');
  const [ageGroup, setAgeGroup] = useState<AgeGroupId>(initialAgeGroup);
  const [relation, setRelation] = useState<RelationType>('child');
  const [childName, setChildName] = useState('');
  const [memo, setMemo] = useState('');
  const [domainStepIndex, setDomainStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [activeReport, setActiveReport] = useState<AssessmentReport | null>(null);

  const selectedAgeMeta = useMemo(
    () => AGE_GROUPS.find((a) => a.id === ageGroup) ?? AGE_GROUPS[1],
    [ageGroup]
  );

  const ageQuestions = useMemo(
    () => ASSESSMENT_QUESTIONS.filter((q) => q.ageGroup === ageGroup),
    [ageGroup]
  );

  const currentDomainMeta = DOMAINS[domainStepIndex];

  const currentDomainQuestions = useMemo(
    () => ageQuestions.filter((q) => q.domain === currentDomainMeta.id),
    [ageQuestions, currentDomainMeta.id]
  );

  const answeredCount = useMemo(
    () => ageQuestions.filter((q) => answers[q.id] !== undefined).length,
    [ageQuestions, answers]
  );

  const isCurrentDomainComplete = currentDomainQuestions.every(
    (q) => answers[q.id] !== undefined
  );

  const handleStartQuestions = () => {
    setAnswers({});
    setDomainStepIndex(0);
    setStep('questions');
  };

  const handleAnswer = (questionId: string, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNextDomain = () => {
    if (domainStepIndex < DOMAINS.length - 1) {
      setDomainStepIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const generated = evaluateAssessment({
      ageGroup,
      relation,
      childName,
      memo,
      answers,
    });
    setActiveReport(generated);
    onSaveReport(generated);
    setStep('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setStep('setup');
    setAnswers({});
    setDomainStepIndex(0);
    setActiveReport(null);
  };

  if (step === 'report' && activeReport) {
    return (
      <AssessmentReportView
        report={activeReport}
        existingTodoTexts={existingTodoTexts}
        onAddRecommendedTodo={onAddRecommendedTodo}
        onStartNewCheck={handleReset}
      />
    );
  }

  if (step === 'questions') {
    const progressPercent = Math.round(
      (answeredCount / ageQuestions.length) * 100
    );

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Progress Header */}
        <section className="bg-white border border-[#EAE0EC] rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep('setup')}
              className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium text-[#6D5F70] hover:bg-[#FAF4F8] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              연령·대상 다시 선택
            </button>

            <p className="text-xs sm:text-sm text-[#6D5F70] tabular-nums">
              {selectedAgeMeta.label} ({selectedAgeMeta.ageRange})
              <span className="mx-2 text-[#D5C5D2]" aria-hidden="true">
                ·
              </span>
              전체 {ageQuestions.length}문항 중{' '}
              <span className="font-semibold text-[#5647A8]">{answeredCount}문항</span>{' '}
              응답
            </p>
          </div>

          <div className="w-full h-2.5 bg-[#F4EFF8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#6F63B8] rounded-full transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Domain Step Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {DOMAINS.map((domain, idx) => {
              const domainQs = ageQuestions.filter((q) => q.domain === domain.id);
              const done = domainQs.every((q) => answers[q.id] !== undefined);
              const active = idx === domainStepIndex;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setDomainStepIndex(idx)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 border ${
                    active
                      ? 'bg-[#6F63B8] text-white border-[#6F63B8]'
                      : done
                        ? 'bg-[#EDF9F3] text-[#246B4C] border-[#CBEBD9]'
                        : 'bg-[#FAF8FC] text-[#6E637D] border-[#ECE6F4] hover:bg-[#F3EEFA]'
                  }`}
                >
                  {done && !active && (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span className="tabular-nums">{idx + 1}.</span> {domain.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Current Domain Questions */}
        <section className="bg-white border border-[#EAE0EC] rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1 pb-4 border-b border-[#F3EAF1]">
            <p className="text-xs font-semibold text-[#6F63B8] tabular-nums">
              영역 {domainStepIndex + 1} / {DOMAINS.length}
            </p>
            <h2 className="font-display text-2xl text-[#382D3B]">
              {currentDomainMeta.label}
            </h2>
            <p className="text-sm text-[#6D5F70]">{currentDomainMeta.shortDesc}</p>
          </div>

          <div className="space-y-7">
            {currentDomainQuestions.map((question, qIdx) => {
              const selectedVal = answers[question.id];
              return (
                <fieldset
                  key={question.id}
                  className="space-y-3 pb-6 border-b border-[#F5EEF3] last:border-b-0 last:pb-0"
                >
                  <legend className="text-[15px] sm:text-base font-semibold text-[#382D3B] leading-relaxed">
                    <span className="text-[#6F63B8] mr-2 tabular-nums">
                      Q{domainStepIndex * 3 + qIdx + 1}.
                    </span>
                    {question.prompt}
                  </legend>
                  <p className="text-xs text-[#7D6C80] leading-relaxed">
                    관찰 팁: {question.helperTip}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    {FREQUENCY_OPTIONS.map((opt) => {
                      const active = selectedVal === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleAnswer(question.id, opt.value)}
                          aria-pressed={active}
                          className={`min-h-[46px] px-3 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-colors border text-center whitespace-nowrap ${
                            active
                              ? 'bg-[#6F63B8] text-white border-[#6F63B8]'
                              : 'bg-[#FCF9FE] text-[#4C4054] border-[#E7DFF2] hover:border-[#C7BBE8] hover:bg-[#F6F1FC]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3EAF1]">
            <button
              type="button"
              disabled={domainStepIndex === 0}
              onClick={() => setDomainStepIndex((prev) => Math.max(0, prev - 1))}
              className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#FAF4F8] hover:bg-[#F1E6EE] disabled:opacity-40 text-sm font-medium text-[#5A4B5E] transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              이전 영역
            </button>

            <div className="flex items-center gap-3">
              {!isCurrentDomainComplete && (
                <span className="text-xs text-[#9C5C74]">
                  현재 영역의 3문항을 모두 선택해 주세요
                </span>
              )}
              <button
                type="button"
                disabled={!isCurrentDomainComplete}
                onClick={handleNextDomain}
                className="min-h-[46px] px-6 py-2.5 rounded-2xl bg-[#6F63B8] hover:bg-[#5B4FA4] disabled:bg-[#DDD7EE] disabled:text-[#8E85A8] text-white text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                {domainStepIndex === DOMAINS.length - 1 ? (
                  <>
                    <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                    전문가 리포트 보기
                  </>
                ) : (
                  <>
                    다음 영역
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Stage 1: Setup
  return (
    <div className="space-y-8">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-[#F7F4FF] border border-[#E5DDF7] rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#6B5E8C]">
              유아(만 3세)부터 청소년(18세)까지
              <span className="mx-2 text-[#C8BEE3]" aria-hidden="true">
                ·
              </span>
              5대 핵심 행동발달 영역
            </p>
            <h1 className="font-display text-3xl sm:text-4xl text-[#382D3B] leading-snug text-balance">
              아이의 행동 신호를 이해하고 따뜻한 대응을 찾아요
            </h1>
            <p className="text-[15px] text-[#5F5472] leading-relaxed max-w-xl">
              우리 아이, 나 자신, 혹은 마음이 쓰이는 지인의 아이까지 연령에 맞는 15개 관찰 문항으로 점검해 보세요.
              체크 결과에 따라 발달 해석, 실제 대화 스크립트, 대처 루틴, 전문가 결론을 한눈에 정리해 드립니다.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E5DDF7] space-y-2">
            <p className="text-xs font-semibold text-[#5647A8]">
              선택한 시기({selectedAgeMeta.label} · {selectedAgeMeta.ageRange})의 발달 포인트
            </p>
            <p className="text-sm text-[#4F4563] leading-relaxed">
              {selectedAgeMeta.expertFocus}
            </p>
          </div>
        </div>

        <IllustrationCard
          src={IMAGE_PATHS.devGuide}
          alt="유아, 초등학생, 청소년이 각자의 시기에 맞게 성장하는 따뜻한 파스텔 공원 그림"
          fallbackLabel="유아부터 청소년까지의 성장 여정"
          className="lg:col-span-5 rounded-3xl border border-[#E7DFF5] min-h-[220px] lg:min-h-0"
          imgClassName="w-full h-full object-cover lg:h-full"
        />
      </section>

      {/* Setup Form & Age Milestone Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white border border-[#EAE0EC] rounded-3xl p-6 sm:p-8 space-y-7">
          {/* 1. Age Group */}
          <div className="space-y-3">
            <label className="block font-display text-lg text-[#382D3B]">
              1. 연령대를 선택해 주세요
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AGE_GROUPS.map((group) => {
                const active = ageGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setAgeGroup(group.id)}
                    aria-pressed={active}
                    className={`min-h-[68px] p-4 rounded-2xl text-left border transition-colors ${
                      active
                        ? 'bg-[#F5F1FF] border-[#6F63B8] text-[#382D3B]'
                        : 'bg-[#FFFDF9] border-[#ECE3EC] hover:border-[#D4C7E8] text-[#4C4054]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-[15px]">{group.label}</span>
                      <span className="text-xs text-[#6F63B8] font-medium">
                        {group.ageRange}
                      </span>
                    </div>
                    <p className="text-xs text-[#72647A] mt-1 leading-relaxed">
                      {group.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Relationship */}
          <div className="space-y-3 pt-5 border-t border-[#F3EAF1]">
            <label className="block font-display text-lg text-[#382D3B]">
              2. 누구의 행동발달을 살펴보시나요?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {RELATION_OPTIONS.map((opt) => {
                const active = relation === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRelation(opt.id)}
                    aria-pressed={active}
                    className={`min-h-[68px] p-4 rounded-2xl text-left border transition-colors ${
                      active
                        ? 'bg-[#FFF3F8] border-[#E06D94] text-[#382D3B]'
                        : 'bg-[#FFFDF9] border-[#ECE3EC] hover:border-[#E7C6D5] text-[#4C4054]'
                    }`}
                  >
                    <span className="block font-semibold text-sm">{opt.label}</span>
                    <span className="block text-xs text-[#786A7D] mt-1 leading-relaxed">
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Optional Nickname & Memo */}
          <div className="space-y-4 pt-5 border-t border-[#F3EAF1]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="child-nickname"
                  className="block text-sm font-semibold text-[#382D3B]"
                >
                  애칭 또는 이름 (선택)
                </label>
                <input
                  id="child-nickname"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="예: 하늘이, 민준이"
                  maxLength={24}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#FFFDF9] border border-[#E7DAE4] text-sm text-[#382D3B] placeholder:text-[#A495A9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F63B8]"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="observation-memo"
                  className="block text-sm font-semibold text-[#382D3B]"
                >
                  최근 신경 쓰이는 상황 한 줄 (선택)
                </label>
                <input
                  id="observation-memo"
                  type="text"
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder="예: 숙제할 때 금방 화를 내요"
                  maxLength={100}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#FFFDF9] border border-[#E7DAE4] text-sm text-[#382D3B] placeholder:text-[#A495A9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F63B8]"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#7D6C80]">
                총 15문항 · 예상 소요 시간 약 2~3분 · 체크 결과는 기기에 안전하게 저장돼요
              </p>
              <button
                type="button"
                onClick={handleStartQuestions}
                className="min-h-[48px] px-7 py-3 rounded-2xl bg-[#6F63B8] hover:bg-[#5B4FA4] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                발달 체크 시작하기
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Selected Age Milestones */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-[#EEF9F3] border border-[#D1ECDC] rounded-3xl p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#2B7A57]">
                {selectedAgeMeta.ageRange} 주요 발달 특징
              </p>
              <h2 className="font-display text-xl text-[#244737]">
                {selectedAgeMeta.label}에는 이런 힘이 자라요
              </h2>
            </div>

            <ul className="space-y-3 text-sm text-[#355A49] leading-relaxed">
              {selectedAgeMeta.keyMilestones.map((milestone, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-semibold text-[#3D9970] tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{milestone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FFF9F1] border border-[#F2E1CD] rounded-3xl p-6 space-y-2">
            <h3 className="font-display text-base text-[#382D3B]">
              지인의 아이를 살필 때의 마음가짐
            </h3>
            <p className="text-sm text-[#6B5B4D] leading-relaxed">
              주변 아이의 행동이 걱정될 때는 단정 짓기보다 &ldquo;요즘 이 부분이 조금 힘들어 보이던데,
              이런 방법이 도움이 된다고 하더라&rdquo;처럼 보호자의 마음을 먼저 지지해 주는 것이 가장 효과적이에요.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
