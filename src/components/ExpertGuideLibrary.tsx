import { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Plus } from 'lucide-react';
import {
  AGE_GROUPS,
  DOMAINS,
  EXPERT_SITUATION_GUIDES,
  TODO_CATEGORIES,
} from '../data/developmentData';
import { AgeGroupId, TodoCategory } from '../types';

interface ExpertGuideLibraryProps {
  existingTodoTexts: string[];
  onAddRecommendedTodo: (text: string, category: TodoCategory) => void;
  onStartCheck: () => void;
}

export function ExpertGuideLibrary({
  existingTodoTexts,
  onAddRecommendedTodo,
  onStartCheck,
}: ExpertGuideLibraryProps) {
  const [selectedAge, setSelectedAge] = useState<AgeGroupId | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string>(
    EXPERT_SITUATION_GUIDES[0].id
  );

  const filteredGuides = useMemo(() => {
    if (selectedAge === 'all') return EXPERT_SITUATION_GUIDES;
    return EXPERT_SITUATION_GUIDES.filter((g) => g.ageGroup === selectedAge);
  }, [selectedAge]);

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <section className="bg-[#EEF9F3] border border-[#D2ECDD] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-[#2B7A57]">
            발달심리·양육 실천 백과
            <span className="mx-2 text-[#A7D8BE]" aria-hidden="true">
              ·
            </span>
            해석 · 즉각 대응 · 지속 대처 · 결론
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-[#234334] text-balance">
            자주 마주치는 행동 상황별 전문가 가이드
          </h1>
          <p className="text-[15px] text-[#3F6352] leading-relaxed">
            유아부터 청소년까지 일상에서 흔히 겪는 고민들을 연령별로 정리했어요.
            당황스러운 순간에 바로 건넬 수 있는 공감 대화와 실천 방법을 확인해 보세요.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartCheck}
          className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#3D9970] hover:bg-[#31815D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          우리 아이 맞춤 체크하기
        </button>
      </section>

      {/* Age Filter Tabs */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="연령별 가이드 필터"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedAge === 'all'}
          onClick={() => setSelectedAge('all')}
          className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border ${
            selectedAge === 'all'
              ? 'bg-[#382D3B] text-white border-[#382D3B]'
              : 'bg-white text-[#5F5263] border-[#EAE0E7] hover:bg-[#FAF5F8]'
          }`}
        >
          전체 연령 ({EXPERT_SITUATION_GUIDES.length})
        </button>

        {AGE_GROUPS.map((age) => {
          const count = EXPERT_SITUATION_GUIDES.filter(
            (g) => g.ageGroup === age.id
          ).length;
          const active = selectedAge === age.id;
          return (
            <button
              key={age.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedAge(age.id);
                const first = EXPERT_SITUATION_GUIDES.find(
                  (g) => g.ageGroup === age.id
                );
                if (first) setExpandedId(first.id);
              }}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-[#382D3B] text-white border-[#382D3B]'
                  : 'bg-white text-[#5F5263] border-[#EAE0E7] hover:bg-[#FAF5F8]'
              }`}
            >
              {age.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Situation Guide Accordion List */}
      <div className="space-y-4">
        {filteredGuides.map((guide) => {
          const ageMeta = AGE_GROUPS.find((a) => a.id === guide.ageGroup);
          const domainMeta = DOMAINS.find((d) => d.id === guide.domain);
          const isOpen = expandedId === guide.id;
          const todoAdded = existingTodoTexts.includes(guide.suggestedTodo.text);
          const todoCat = TODO_CATEGORIES[guide.suggestedTodo.category];

          return (
            <article
              key={guide.id}
              className="bg-white border border-[#EAE0EC] rounded-3xl overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? '' : guide.id)}
                aria-expanded={isOpen}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FCF9FC] transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-xs text-[#7B6B80] font-medium">
                    <span className="text-[#6F63B8] font-semibold">
                      {ageMeta?.label} ({ageMeta?.ageRange})
                    </span>
                    <span className="mx-2 text-[#D8C5D4]" aria-hidden="true">
                      ·
                    </span>
                    <span>{domainMeta?.label}</span>
                  </p>
                  <h2 className="font-display text-xl text-[#382D3B] leading-snug">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-[#6D5F70]">{guide.situationSignal}</p>
                </div>

                <span className="min-h-[40px] min-w-[40px] rounded-xl bg-[#FAF4F8] flex items-center justify-center text-[#6D5F70] shrink-0">
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5" aria-hidden="true" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-[#F4EBF1] space-y-6">
                  {/* Interpretation */}
                  <div className="space-y-1.5 pt-2">
                    <h3 className="text-xs font-semibold text-[#5647A8]">
                      01. 발달 심리 해석
                    </h3>
                    <p className="text-[15px] text-[#453A4A] leading-relaxed">
                      {guide.interpretation}
                    </p>
                  </div>

                  {/* Immediate Response */}
                  <div className="space-y-3 pt-4 border-t border-[#F4EBF1]">
                    <h3 className="text-xs font-semibold text-[#B84770]">
                      02. 즉각 대응 (이렇게 말해 주세요)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#EEF9F3] rounded-2xl p-4 space-y-1">
                        <p className="text-xs font-semibold text-[#246B4C]">
                          추천 공감 대화
                        </p>
                        <p className="text-sm text-[#243B30] font-medium leading-relaxed">
                          {guide.immediateResponse.sayThis}
                        </p>
                      </div>
                      <div className="bg-[#FFF2F6] rounded-2xl p-4 space-y-1">
                        <p className="text-xs font-semibold text-[#9E2E52]">
                          피해야 할 표현
                        </p>
                        <p className="text-sm text-[#573E47] leading-relaxed">
                          {guide.immediateResponse.avoidThis}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-[#5B4E60] leading-relaxed">
                      <span className="font-semibold text-[#382D3B]">
                        현장 행동 가이드:{' '}
                      </span>
                      {guide.immediateResponse.action}
                    </p>
                  </div>

                  {/* Coping Routine */}
                  <div className="space-y-2.5 pt-4 border-t border-[#F4EBF1]">
                    <h3 className="text-xs font-semibold text-[#2B7A57]">
                      03. 지속 대처 루틴
                    </h3>
                    <ol className="space-y-2 text-sm text-[#4F4354] leading-relaxed">
                      {guide.copingRoutine.map((step, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-semibold text-[#3D9970] tabular-nums shrink-0">
                            {i + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Expert Conclusion + To-Do Bridge */}
                  <div className="pt-4 border-t border-[#F4EBF1] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#FFF9F2] rounded-2xl p-4 sm:p-5">
                    <div className="space-y-1 max-w-2xl">
                      <p className="text-xs font-semibold text-[#8C5B2B]">
                        04. 전문가 결론
                      </p>
                      <p className="text-sm text-[#4B3D32] leading-relaxed">
                        {guide.expertConclusion}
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
                          실천 할 일 담기 ({todoCat.label})
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Trusted Public Support Directory */}
      <section className="bg-[#FAF7FD] border border-[#E7E0F4] rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl text-[#382D3B]">
            전문가의 도움이 필요할 때 연결할 수 있는 공공 상담 기관
          </h2>
          <p className="text-sm text-[#685C75]">
            아이의 정서적 어려움이나 행동 변화가 4주 이상 이어진다면 혼자 고민하지 말고 아래 전문 기관과 가볍게 상의해 보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {[
            {
              name: '청소년전화 1388',
              contact: '국번 없이 1388 (24시간)',
              desc: '초·중·고 청소년 및 보호자 무료 심리·진로·위기 상담',
            },
            {
              name: '학교 Wee클래스 · Wee센터',
              contact: '재학 학교 및 지역 교육지원청',
              desc: '학교생활 적응, 또래 관계, 정서 어려움 전문 상담 연계',
            },
            {
              name: '육아종합지원센터',
              contact: '지역별 센터 (중앙 1577-0756)',
              desc: '영유아 발달 상담, 양육 코칭, 놀이 치료 연계 지원',
            },
            {
              name: '정신건강상담전화',
              contact: '1577-0199 (24시간)',
              desc: '심한 불안·우울·수면 장애 시 전문 의료기관 및 상담 안내',
            },
          ].map((org) => (
            <div
              key={org.name}
              className="bg-white border border-[#EAE2F5] rounded-2xl p-4 space-y-1.5"
            >
              <p className="font-semibold text-sm text-[#382D3B]">{org.name}</p>
              <p className="text-xs font-semibold text-[#6F63B8] tabular-nums">
                {org.contact}
              </p>
              <p className="text-xs text-[#6E627B] leading-relaxed">{org.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
