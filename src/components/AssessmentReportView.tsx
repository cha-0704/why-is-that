import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Info,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { AGE_GROUPS, RELATION_OPTIONS, TODO_CATEGORIES } from '../data/developmentData';
import { AssessmentReport, DomainLevel, TodoCategory } from '../types';

interface AssessmentReportViewProps {
  report: AssessmentReport;
  existingTodoTexts: string[];
  onAddRecommendedTodo: (text: string, category: TodoCategory) => void;
  onStartNewCheck?: () => void;
  onBackToHistory?: () => void;
}

function getLevelStyle(level: DomainLevel): {
  barColor: string;
  textColor: string;
  softBg: string;
  icon: typeof CheckCircle2;
} {
  if (level === 'stable') {
    return {
      barColor: '#3D9970',
      textColor: '#246B4C',
      softBg: '#EDF9F3',
      icon: CheckCircle2,
    };
  }
  if (level === 'watch') {
    return {
      barColor: '#D9822B',
      textColor: '#9E5814',
      softBg: '#FFF6EC',
      icon: Info,
    };
  }
  return {
    barColor: '#D1547B',
    textColor: '#9E2E52',
    softBg: '#FFF0F5',
    icon: AlertCircle,
  };
}

export function AssessmentReportView({
  report,
  existingTodoTexts,
  onAddRecommendedTodo,
  onStartNewCheck,
  onBackToHistory,
}: AssessmentReportViewProps) {
  const [selectedDomainId, setSelectedDomainId] = useState(
    [...report.domains].sort((a, b) => a.scorePercent - b.scorePercent)[0]?.domain ?? 'emotion'
  );
  const [copied, setCopied] = useState(false);

  const ageMeta = AGE_GROUPS.find((a) => a.id === report.ageGroup);
  const relationMeta = RELATION_OPTIONS.find((r) => r.id === report.relation);
  const overallStyle = getLevelStyle(report.overallLevel);
  const OverallIcon = overallStyle.icon;

  const formattedDate = new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(report.createdAt));

  const activeDomain =
    report.domains.find((d) => d.domain === selectedDomainId) ?? report.domains[0];

  const handleCopySummary = async () => {
    const lines = [
      `[마음콩콩 행동발달 체크 리포트]`,
      `대상: ${report.childName} (${ageMeta?.label ?? ''} ${ageMeta?.ageRange ?? ''} · ${relationMeta?.label ?? ''})`,
      `작성일: ${formattedDate}`,
      `종합 상태: ${report.overallLevelLabel} (${report.overallPercent}점)`,
      ``,
      `1. 종합 해석`,
      report.overallSummary,
      ``,
      `2. 영역별 결과`,
      ...report.domains.map(
        (d) => `- ${d.label}: ${d.scorePercent}점 (${d.levelLabel}) — ${d.interpretation}`
      ),
      ``,
      `3. 즉각 대응`,
      ...report.immediateResponsePlan.map((step, i) => `${i + 1}) ${step}`),
      ``,
      `4. 전문가 결론`,
      report.expertConclusion,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {onBackToHistory && (
            <button
              type="button"
              onClick={onBackToHistory}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-[#EAE0E7] hover:bg-[#FAF5F8] text-sm font-medium text-[#5A4B5E] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              기록 목록으로
            </button>
          )}
          <p className="text-xs sm:text-sm text-[#7D6C80]">
            {formattedDate}
            <span className="mx-2 text-[#D8C5D2]" aria-hidden="true">
              ·
            </span>
            {ageMeta?.label} ({ageMeta?.ageRange})
            <span className="mx-2 text-[#D8C5D2]" aria-hidden="true">
              ·
            </span>
            {relationMeta?.label}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-white border border-[#E5DDF5] hover:bg-[#F7F4FF] text-xs sm:text-sm font-medium text-[#5647A8] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                요약 복사됨
              </>
            ) : (
              <>
                <ClipboardCopy className="w-4 h-4" aria-hidden="true" />
                요약 복사
              </>
            )}
          </button>

          {onStartNewCheck && (
            <button
              type="button"
              onClick={onStartNewCheck}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FAF4F8] hover:bg-[#F2E6EE] text-xs sm:text-sm font-medium text-[#5A4B5E] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              다시 체크하기
            </button>
          )}
        </div>
      </div>

      {/* Summary Banner */}
      <section className="bg-white border border-[#EAE0EC] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div
              className="inline-flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: overallStyle.textColor }}
            >
              <OverallIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>종합 발달 균형 상태: {report.overallLevelLabel}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl text-[#382D3B] text-balance">
              {report.childName} 행동발달 해석 및 전문가 조언 리포트
            </h2>
            <p className="text-[15px] text-[#5F5263] leading-relaxed">
              {report.overallSummary}
            </p>
          </div>

          <div
            className="rounded-2xl p-5 min-w-[190px] flex flex-col justify-center items-start md:items-end shrink-0"
            style={{ backgroundColor: overallStyle.softBg }}
          >
            <span className="text-xs font-medium text-[#6D5F70]">
              5개 영역 균형 지수
            </span>
            <p
              className="font-display text-4xl mt-1 tabular-nums"
              style={{ color: overallStyle.textColor }}
            >
              {report.overallPercent}
              <span className="text-lg ml-0.5">점</span>
            </p>
            <span
              className="text-xs font-semibold mt-1"
              style={{ color: overallStyle.textColor }}
            >
              {report.overallLevelLabel}
            </span>
          </div>
        </div>

        {/* Strengths & Growth Areas cleanly separated by hairline divider */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#F2E9F0]">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#2E7D5B]">
              잘 자라고 있는 강점 영역
            </p>
            <p className="text-sm sm:text-[15px] text-[#382D3B] font-medium">
              {report.strengths.join(' · ')}
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#B84770]">
              따뜻한 관심과 실천이 도움이 되는 영역
            </p>
            <p className="text-sm sm:text-[15px] text-[#382D3B] font-medium">
              {report.growthAreas.join(' · ')}
            </p>
          </div>
        </div>

        {report.memo && (
          <div className="pt-4 border-t border-[#F2E9F0]">
            <p className="text-xs font-semibold text-[#7D6C80] mb-1">
              함께 기록한 관찰 메모
            </p>
            <p className="text-sm text-[#4F4354] leading-relaxed">{report.memo}</p>
          </div>
        )}
      </section>

      {/* 01. Domain-by-Domain Interpretation */}
      <section className="bg-white border border-[#EAE0EC] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h3 className="font-display text-xl sm:text-2xl text-[#382D3B]">
            01. 영역별 행동발달 해석
          </h3>
          <p className="text-sm text-[#6D5F70]">
            각 영역을 누르면 해당 영역의 맞춤 대화법과 대처 루틴을 바로 확인할 수 있어요.
          </p>
        </div>

        <div className="divide-y divide-[#F3EAF1]">
          {report.domains.map((d) => {
            const style = getLevelStyle(d.level);
            const Icon = style.icon;
            const isSelected = d.domain === activeDomain.domain;

            return (
              <div
                key={d.domain}
                className={`py-4 first:pt-1 last:pb-1 transition-colors ${
                  isSelected ? 'bg-[#FCF9FE] -mx-4 px-4 rounded-2xl' : ''
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDomainId(d.domain)}
                    className="text-left flex items-center gap-2 focus:outline-none focus-visible:underline"
                  >
                    <span className="font-semibold text-[15px] text-[#382D3B]">
                      {d.label}
                    </span>
                    <span className="text-xs text-[#7D6C80]">
                      {isSelected ? '(대화법 보기 중)' : '대화법 보기'}
                    </span>
                  </button>

                  <div className="flex items-center gap-3 tabular-nums">
                    <span
                      className="inline-flex items-center gap-1 text-xs font-semibold"
                      style={{ color: style.textColor }}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      {d.levelLabel}
                    </span>
                    <span className="text-sm font-bold text-[#382D3B] w-11 text-right">
                      {d.scorePercent}점
                    </span>
                  </div>
                </div>

                <div className="w-full h-2.5 bg-[#F4EFF5] rounded-full overflow-hidden mb-2.5">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${d.scorePercent}%`,
                      backgroundColor: style.barColor,
                    }}
                  />
                </div>

                <p className="text-sm text-[#5A4D5E] leading-relaxed">
                  {d.interpretation}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 02. Response & Coping Dialogue Playbook */}
      <section className="bg-[#F9F6FF] border border-[#E5DDF7] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-xl sm:text-2xl text-[#382D3B]">
              02. 맞춤 대응과 대화 스크립트
            </h3>
            <p className="text-sm text-[#665B7A]">
              영역을 선택해 일상에서 바로 써먹을 수 있는 공감 문장과 대처 순서를 확인하세요.
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {report.domains.map((d) => (
              <button
                key={d.domain}
                type="button"
                onClick={() => setSelectedDomainId(d.domain)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                  activeDomain.domain === d.domain
                    ? 'bg-[#6F63B8] text-white border-[#6F63B8]'
                    : 'bg-white text-[#5F5475] border-[#E3DCF5] hover:bg-[#F3EEFF]'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-[#D4EEDF] rounded-2xl p-5 space-y-2">
            <p className="text-xs font-semibold text-[#246B4C]">
              이렇게 말해 주세요 ({activeDomain.label})
            </p>
            <p className="text-[15px] text-[#283B32] font-medium leading-relaxed">
              {activeDomain.doSay}
            </p>
          </div>

          <div className="bg-white border border-[#F3DCE4] rounded-2xl p-5 space-y-2">
            <p className="text-xs font-semibold text-[#9E2E52]">
              이 표현은 피해 주세요
            </p>
            <p className="text-[15px] text-[#5C444D] leading-relaxed">
              {activeDomain.avoidSay}
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E7E0F7] rounded-2xl p-5 sm:p-6 space-y-3">
          <h4 className="font-semibold text-sm text-[#382D3B]">
            {activeDomain.label}을(를) 돕는 3단계 실천 대처법
          </h4>
          <ol className="space-y-2.5 text-sm text-[#544A64] leading-relaxed">
            {activeDomain.copingSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="font-semibold text-[#6F63B8] tabular-nums shrink-0">
                  0{index + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03. Immediate & Long-Term Coping Plan + Expert Conclusion */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white border border-[#EAE0EC] rounded-3xl p-6 sm:p-7 space-y-5">
          <h3 className="font-display text-xl text-[#382D3B]">
            03. 단계별 대응 및 대처 로드맵
          </h3>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#B84770]">
              지금 바로 해볼 즉각 대응
            </p>
            <ul className="space-y-2.5 text-sm text-[#524657] leading-relaxed">
              {report.immediateResponsePlan.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#E06D94] font-semibold tabular-nums shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-[#F3EAF1] space-y-3">
            <p className="text-xs font-semibold text-[#5647A8]">
              앞으로 2~4주 지속 대처 가이드
            </p>
            <ul className="space-y-2.5 text-sm text-[#524657] leading-relaxed">
              {report.longTermCopingPlan.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#6F63B8] font-semibold tabular-nums shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#FFF9F2] border border-[#F1E0CD] rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h3 className="font-display text-xl text-[#382D3B]">
              04. 전문가 조언 및 결론
            </h3>
            <p className="text-[15px] text-[#463A32] leading-relaxed">
              {report.expertConclusion}
            </p>
          </div>

          <div className="pt-5 border-t border-[#EFE0CE] space-y-2">
            <p className="text-xs font-semibold text-[#8C5B2B]">
              전문 상담 연계 및 참고 안내
            </p>
            <p className="text-xs sm:text-sm text-[#6B5847] leading-relaxed">
              {report.consultationGuidance}
            </p>
          </div>
        </div>
      </section>

      {/* 05. Bridge directly to Today's To-Do */}
      <section className="bg-[#FFF6FA] border border-[#F3DCE7] rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <h3 className="font-display text-xl sm:text-2xl text-[#382D3B]">
            05. 오늘의 할 일로 부드럽게 실천하기
          </h3>
          <p className="text-sm text-[#6D5F70]">
            리포트에서 추천하는 작은 일상 습관을 아이의 &lsquo;오늘의 할 일&rsquo;에 바로 담아 보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {report.recommendedTodos.map((item) => {
            const added = existingTodoTexts.includes(item.text);
            const catMeta = TODO_CATEGORIES[item.category];
            return (
              <div
                key={item.text}
                className="bg-white border border-[#F1DFE8] rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-medium" style={{ color: catMeta.textColor }}>
                    {catMeta.label}
                  </p>
                  <p className="font-semibold text-[15px] text-[#382D3B] leading-snug">
                    {item.text}
                  </p>
                  <p className="text-xs text-[#7D6C80] leading-relaxed">
                    {item.reason}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={added}
                  onClick={() => onAddRecommendedTodo(item.text, item.category)}
                  className={`min-h-[42px] w-full px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
                    added
                      ? 'bg-[#EDF9F3] text-[#2B7A57] cursor-default'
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
                      오늘의 할 일에 추가
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
