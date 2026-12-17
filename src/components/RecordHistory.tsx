import { useState } from 'react';
import { Award, ChevronRight, ClipboardCheck, Trash2 } from 'lucide-react';
import { AGE_GROUPS, RELATION_OPTIONS } from '../data/developmentData';
import { AssessmentReport, PraiseStamp, TodoCategory } from '../types';
import { AssessmentReportView } from './AssessmentReportView';

interface RecordHistoryProps {
  reports: AssessmentReport[];
  stamps: PraiseStamp[];
  existingTodoTexts: string[];
  onDeleteReport: (id: string) => void;
  onAddRecommendedTodo: (text: string, category: TodoCategory) => void;
  onStartCheck: () => void;
  onGoToTodo: () => void;
}

export function RecordHistory({
  reports,
  stamps,
  existingTodoTexts,
  onDeleteReport,
  onAddRecommendedTodo,
  onStartCheck,
  onGoToTodo,
}: RecordHistoryProps) {
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  const selectedReport = reports.find((r) => r.id === selectedReportId) ?? null;

  if (selectedReport) {
    return (
      <AssessmentReportView
        report={selectedReport}
        existingTodoTexts={existingTodoTexts}
        onAddRecommendedTodo={onAddRecommendedTodo}
        onBackToHistory={() => setSelectedReportId(null)}
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="bg-[#FFF7FA] border border-[#F3DFE8] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#8B6A7B] tabular-nums">
            저장된 발달 리포트 {reports.length}건
            <span className="mx-2 text-[#D8B8C8]" aria-hidden="true">
              ·
            </span>
            모은 칭찬 도장 {stamps.length}개
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-[#382D3B]">
            우리의 성장 기록 보관함
          </h1>
          <p className="text-[15px] text-[#6D5F70]">
            완료한 행동발달 체크 리포트를 다시 열어 보거나, 오늘의 할 일을 끝내며 모은 칭찬 도장을 확인해 보세요.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartCheck}
          className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#6F63B8] hover:bg-[#5B4FA4] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          새 발달 체크 시작
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Saved Assessment Reports */}
        <section className="lg:col-span-8 bg-white border border-[#EAE0EC] rounded-3xl overflow-hidden">
          <div className="px-6 py-5 border-b border-[#F3EAF1] flex items-center justify-between gap-3">
            <h2 className="font-display text-xl text-[#382D3B]">
              행동발달 체크 기록
            </h2>
            <span className="text-xs text-[#7D6C80] tabular-nums">
              총 {reports.length}건
            </span>
          </div>

          {reports.length === 0 ? (
            <div className="px-6 py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F4FF] text-[#6F63B8] flex items-center justify-center mx-auto">
                <ClipboardCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-display text-lg text-[#382D3B]">
                  아직 저장된 행동발달 리포트가 없어요
                </p>
                <p className="text-sm text-[#7D6C80]">
                  2~3분 만에 5개 영역을 체크하고 전문가 조언을 받아 보세요.
                </p>
              </div>
              <button
                type="button"
                onClick={onStartCheck}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6F63B8] hover:bg-[#5B4FA4] text-white text-sm font-semibold transition-colors"
              >
                첫 행동발달 체크하기
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#F4ECF2]">
              {reports.map((report) => {
                const ageMeta = AGE_GROUPS.find((a) => a.id === report.ageGroup);
                const relMeta = RELATION_OPTIONS.find((r) => r.id === report.relation);
                const dateLabel = new Intl.DateTimeFormat('ko-KR', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                }).format(new Date(report.createdAt));

                return (
                  <li
                    key={report.id}
                    className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 hover:bg-[#FCF9FC] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedReportId(report.id)}
                      className="flex-1 text-left min-w-0 py-1 space-y-1 focus:outline-none"
                    >
                      <p className="text-xs text-[#7D6C80]">
                        {dateLabel}
                        <span className="mx-1.5 text-[#D8C5D4]" aria-hidden="true">
                          ·
                        </span>
                        {ageMeta?.label} ({ageMeta?.ageRange})
                        <span className="mx-1.5 text-[#D8C5D4]" aria-hidden="true">
                          ·
                        </span>
                        {relMeta?.label}
                      </p>
                      <p className="font-semibold text-[15px] text-[#382D3B] truncate">
                        {report.childName} — {report.overallLevelLabel}{' '}
                        <span className="tabular-nums text-[#6F63B8]">
                          ({report.overallPercent}점)
                        </span>
                      </p>
                      <p className="text-xs text-[#72647A] truncate">
                        관심 영역: {report.growthAreas.join(', ')}
                      </p>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedReportId(report.id)}
                        aria-label={`${report.childName} 리포트 상세 보기`}
                        className="min-h-[44px] px-3 rounded-xl text-xs font-semibold text-[#6F63B8] hover:bg-[#F5F1FF] transition-colors flex items-center gap-1 whitespace-nowrap"
                      >
                        리포트 보기
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteReport(report.id)}
                        aria-label={`${report.childName} 리포트 삭제`}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#A998AD] hover:text-[#C84B6E] hover:bg-[#FFF2F6] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Right: Praise Stamp Collection */}
        <aside className="lg:col-span-4 bg-[#FFFDF4] border border-[#F3E5C8] rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl text-[#382D3B]">
              칭찬 도장 모음판
            </h2>
            <span className="text-xs font-semibold text-[#B5741D] tabular-nums">
              {stamps.length}개 달성
            </span>
          </div>

          {stamps.length === 0 ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF4DC] text-[#D98B2B] flex items-center justify-center mx-auto">
                <Award className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-sm text-[#6E5D49] leading-relaxed">
                오늘의 할 일을 모두 체크하고 축하 메시지에서 첫 번째 칭찬 도장을 받아 보세요!
              </p>
              <button
                type="button"
                onClick={onGoToTodo}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#E06D94] hover:bg-[#CC5880] text-white text-xs font-semibold transition-colors"
              >
                오늘의 할 일로 가기
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {stamps.map((stamp) => (
                <li
                  key={stamp.id}
                  className="bg-white border border-[#F3E7CE] rounded-2xl p-4 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFF4DC] text-[#D98B2B] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#8C775E] tabular-nums">
                      {stamp.date}
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      할 일 {stamp.completedCount}개 완료
                    </p>
                    <p className="text-sm font-semibold text-[#382D3B] truncate">
                      {stamp.message}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}
