import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Check,
  CheckSquare,
  PartyPopper,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  CELEBRATION_MESSAGES,
  IMAGE_PATHS,
  QUICK_TODO_PRESETS,
  TODO_CATEGORIES,
} from '../data/developmentData';
import { BORA_PORTRAITS } from '../data/comicEpisodes';
import { HomeworkSubmission, TodoCategory, TodoItem } from '../types';
import { HomeworkUploadSection } from './HomeworkUploadSection';
import { IllustrationCard } from './IllustrationCard';

interface TodoWorkspaceProps {
  todos: TodoItem[];
  homeworks: HomeworkSubmission[];
  praiseStampCount: number;
  hasTodayStamp: boolean;
  onAddTodo: (text: string, category: TodoCategory) => void;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onClearCompleted: () => void;
  onClaimPraiseStamp: (completedCount: number, message: string) => void;
  onAddHomework: (
    submission: Omit<HomeworkSubmission, 'id' | 'submittedAt' | 'parentChecked'>,
    alsoCompleteTodo: boolean
  ) => void;
  onToggleHomeworkCheck: (id: string) => void;
  onDeleteHomework: (id: string) => void;
  onNavigateToCheck: () => void;
  onNavigateToComic: () => void;
}

type FilterMode = 'all' | 'active' | 'done';

const CONFETTI_PIECES = [
  { left: '8%', delay: '0s', color: '#F7A8C4', shape: 'rounded-full w-3 h-3' },
  { left: '18%', delay: '0.4s', color: '#A8DEC2', shape: 'rounded-sm w-3 h-2' },
  { left: '30%', delay: '0.2s', color: '#FBD58B', shape: 'rounded-full w-2.5 h-2.5' },
  { left: '44%', delay: '0.7s', color: '#C6B8F5', shape: 'rounded-sm w-3 h-3' },
  { left: '58%', delay: '0.15s', color: '#F9B896', shape: 'rounded-full w-2.5 h-2.5' },
  { left: '72%', delay: '0.55s', color: '#F7A8C4', shape: 'rounded-sm w-3 h-2' },
  { left: '84%', delay: '0.3s', color: '#A8DEC2', shape: 'rounded-full w-3 h-3' },
  { left: '92%', delay: '0.8s', color: '#FBD58B', shape: 'rounded-sm w-2.5 h-3' },
];

export function TodoWorkspace({
  todos,
  homeworks,
  praiseStampCount,
  hasTodayStamp,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  onClearCompleted,
  onClaimPraiseStamp,
  onAddHomework,
  onToggleHomeworkCheck,
  onDeleteHomework,
  onNavigateToCheck,
  onNavigateToComic,
}: TodoWorkspaceProps) {
  const [workspaceMode, setWorkspaceMode] = useState<'todo' | 'homework'>('todo');
  const [inputValue, setInputValue] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TodoCategory>('study');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [showCelebrationModal, setShowCelebrationModal] = useState(false);
  const [celebrationIndex, setCelebrationIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const completedCount = useMemo(
    () => todos.filter((item) => item.completed).length,
    [todos]
  );
  const totalCount = todos.length;
  const allCompleted = totalCount > 0 && completedCount === totalCount;
  const progressPercent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const prevAllCompletedRef = useRef(allCompleted);

  useEffect(() => {
    if (allCompleted && !prevAllCompletedRef.current) {
      setCelebrationIndex((prev) => (prev + 1) % CELEBRATION_MESSAGES.length);
      setShowCelebrationModal(true);
    }
    prevAllCompletedRef.current = allCompleted;
  }, [allCompleted]);

  const filteredTodos = useMemo(() => {
    if (filterMode === 'active') return todos.filter((t) => !t.completed);
    if (filterMode === 'done') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filterMode]);

  const todayFormatted = useMemo(() => {
    return new Intl.DateTimeFormat('ko-KR', {
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    }).format(new Date());
  }, []);

  const progressEncouragement = useMemo(() => {
    if (totalCount === 0) {
      return '오늘 해보고 싶은 작은 약속을 하나씩 적어 볼까요?';
    }
    if (allCompleted) {
      return '오늘 할 일을 모두 끝냈어요! 스스로 약속을 지킨 멋진 하루예요.';
    }
    if (completedCount === 0) {
      return '가장 쉬운 할 일부터 하나만 먼저 체크해 보세요!';
    }
    if (progressPercent >= 50) {
      return '벌써 절반 넘게 해냈어요! 끝까지 조금만 더 힘내 볼까요?';
    }
    return '아주 좋은 시작이에요! 하나씩 차근차근 줄을 그어 보아요.';
  }, [totalCount, allCompleted, completedCount, progressPercent]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    onAddTodo(trimmed, selectedCategory);
    setInputValue('');
    inputRef.current?.focus();
  };

  const activeCelebration = CELEBRATION_MESSAGES[celebrationIndex];

  const handleStampClick = () => {
    onClaimPraiseStamp(completedCount, activeCelebration.headline);
    setShowCelebrationModal(false);
  };

  return (
    <div className="space-y-8">
      {/* Hero Split Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-[#FFF7FA] border border-[#F3DFE8] rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-sm text-[#8B6A7B] font-medium">
              {todayFormatted}
              <span className="mx-2 text-[#D8B8C8]" aria-hidden="true">
                ·
              </span>
              모은 칭찬 도장{' '}
              <span className="tabular-nums font-semibold text-[#B84770]">
                {praiseStampCount}개
              </span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl text-[#382D3B] leading-snug text-balance">
              오늘의 할 일을 하나씩 콩콩 채워요
            </h1>
            <p className="text-[15px] text-[#6D5F70] leading-relaxed max-w-xl">
              {progressEncouragement}
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#F3DFE8]">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-[#5A4B5E]">
                오늘의 달성률
              </span>
              <div className="flex items-baseline gap-2 tabular-nums">
                <span className="font-display text-2xl text-[#382D3B]">
                  {completedCount} / {totalCount}
                </span>
                <span className="text-sm font-semibold text-[#B84770]">
                  {progressPercent}%
                </span>
              </div>
            </div>

            <div
              className="w-full h-3.5 bg-white rounded-full overflow-hidden border border-[#F1DBE5]"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="오늘의 할 일 달성률"
            >
              <div
                className="h-full rounded-full transition-all duration-300 ease-out"
                style={{
                  width: `${progressPercent}%`,
                  backgroundColor: allCompleted ? '#3D9970' : '#E06D94',
                }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#7D6C80]">
              <span>할 일을 누르면 줄이 그어지며 완료돼요</span>
              <button
                type="button"
                onClick={onNavigateToCheck}
                className="text-[#6F63B8] hover:text-[#5647A8] font-medium underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                우리 아이 행동발달 체크하러 가기
              </button>
            </div>
          </div>
        </div>

        <IllustrationCard
          src={IMAGE_PATHS.todoHero}
          alt="책상 앞에서 공책에 오늘의 할 일을 적는 귀여운 파스텔 토끼 그림"
          fallbackLabel="오늘의 할 일 친구 토끼"
          className="lg:col-span-5 rounded-3xl border border-[#F2E6DA] min-h-[220px] lg:min-h-0"
          imgClassName="w-full h-full object-cover lg:h-full"
        />
      </section>

      {/* Inline Celebration Banner whenever 100% done */}
      {allCompleted && (
        <section
          aria-live="polite"
          className="bg-[#EEF9F3] border border-[#CDEBD9] rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-5 animate-pop-settle"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#D4EEDF] flex items-center justify-center text-[#3D9970] shrink-0">
              <PartyPopper className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-xl text-[#235D43]">
                {activeCelebration.headline}
              </h2>
              <p className="text-sm text-[#3F6F58] mt-0.5">
                {activeCelebration.subtext}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            {!hasTodayStamp && (
              <button
                type="button"
                onClick={handleStampClick}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#3D9970] hover:bg-[#31815D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                칭찬 도장 받기
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowCelebrationModal(true)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#F7FCF9] border border-[#CDEBD9] text-[#235D43] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              축하 카드 다시 보기
            </button>
          </div>
        </section>
      )}

      {/* Workspace Mode Switch: Today's To-Do vs Homework Upload */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1.5 p-1.5 bg-white border border-[#EFE3EA] rounded-2xl"
          role="tablist"
          aria-label="할 일 및 숙제 보기 선택"
        >
          <button
            type="button"
            role="tab"
            aria-selected={workspaceMode === 'todo'}
            onClick={() => setWorkspaceMode('todo')}
            className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums ${
              workspaceMode === 'todo'
                ? 'bg-[#E06D94] text-white'
                : 'text-[#625467] hover:bg-[#FFF3F7]'
            }`}
          >
            <CheckSquare className="w-4 h-4" aria-hidden="true" />
            오늘의 할 일 ({totalCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workspaceMode === 'homework'}
            onClick={() => setWorkspaceMode('homework')}
            className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums ${
              workspaceMode === 'homework'
                ? 'bg-[#6F63B8] text-white'
                : 'text-[#5E5272] hover:bg-[#F5F1FF]'
            }`}
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            숙제 올리기 ({homeworks.length})
          </button>
        </div>

        <p className="text-xs text-[#7D6C80]">
          {workspaceMode === 'todo'
            ? '숙제 사진이나 파일을 제출하려면 오른쪽 탭을 눌러 주세요'
            : '과목별로 끝낸 숙제를 사진·파일과 함께 기록할 수 있어요'}
        </p>
      </div>

      {workspaceMode === 'homework' ? (
        <HomeworkUploadSection
          submissions={homeworks}
          onAddSubmission={onAddHomework}
          onToggleParentCheck={onToggleHomeworkCheck}
          onDeleteSubmission={onDeleteHomework}
        />
      ) : (
        /* Main Two-Column To-Do Workspace */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Add & Manage List */}
        <section className="lg:col-span-8 space-y-6">
          {/* Add Todo Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#EFE3EA] rounded-3xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label
                htmlFor="todo-input"
                className="font-display text-lg text-[#382D3B]"
              >
                새 할 일 적기
              </label>

              {/* Interactive Category Selector */}
              <div
                className="flex items-center gap-1.5 flex-wrap"
                role="group"
                aria-label="할 일 종류 선택"
              >
                {(Object.keys(TODO_CATEGORIES) as TodoCategory[]).map((cat) => {
                  const meta = TODO_CATEGORIES[cat];
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                        active
                          ? 'bg-[#382D3B] text-white border-[#382D3B]'
                          : 'bg-[#FAF6F8] text-[#6D5F70] border-[#EFE3EA] hover:bg-[#F4EBF0]'
                      }`}
                    >
                      {meta.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                ref={inputRef}
                id="todo-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="예: 알림장 확인하기, 동화책 15분 읽기"
                maxLength={80}
                className="flex-1 min-h-[48px] px-4 py-3 rounded-2xl bg-[#FFFDF9] border border-[#E7D8E2] text-[15px] text-[#382D3B] placeholder:text-[#A494A8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E06D94] focus:border-[#E06D94]"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#E06D94] hover:bg-[#CC5880] disabled:bg-[#EBD6DF] disabled:text-[#9A8390] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                할 일 추가
              </button>
            </div>
          </form>

          {/* List Controls & Items */}
          <div className="bg-white border border-[#EFE3EA] rounded-3xl overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-[#F3EAF0] flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex items-center gap-1 p-1 bg-[#FAF5F8] rounded-xl"
                role="tablist"
                aria-label="할 일 필터"
              >
                {(
                  [
                    { id: 'all', label: `전체 ${totalCount}` },
                    { id: 'active', label: `남은 일 ${totalCount - completedCount}` },
                    { id: 'done', label: `완료 ${completedCount}` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filterMode === tab.id}
                    onClick={() => setFilterMode(tab.id)}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      filterMode === tab.id
                        ? 'bg-white text-[#382D3B] shadow-xs'
                        : 'text-[#756679] hover:text-[#382D3B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={onClearCompleted}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium text-[#7D6C80] hover:text-[#B84770] hover:bg-[#FFF3F7] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  완료 항목 비우기
                </button>
              )}
            </div>

            {filteredTodos.length === 0 ? (
              <div className="px-6 py-12 text-center space-y-2">
                <p className="font-display text-lg text-[#5A4B5E]">
                  {totalCount === 0
                    ? '아직 적힌 할 일이 없어요'
                    : filterMode === 'active'
                      ? '남은 할 일이 하나도 없어요!'
                      : '아직 완료한 할 일이 없어요'}
                </p>
                <p className="text-sm text-[#8B7B8F]">
                  {totalCount === 0
                    ? '위 입력칸에 적거나 오른쪽의 추천 할 일을 눌러 쉽게 추가해 보세요.'
                    : filterMode === 'active'
                      ? '오늘 세운 목표를 모두 끝냈어요. 정말 훌륭해요!'
                      : '할 일을 끝내고 왼쪽 동그라미를 누르면 기분 좋게 줄이 그어져요.'}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#F5ECF2]">
                {filteredTodos.map((todo) => {
                  const catMeta = TODO_CATEGORIES[todo.category];
                  return (
                    <li
                      key={todo.id}
                      className={`group flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 transition-colors ${
                        todo.completed ? 'bg-[#F8FDFB]' : 'hover:bg-[#FFFBFD]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleTodo(todo.id)}
                        aria-pressed={todo.completed}
                        aria-label={`${todo.text} ${todo.completed ? '완료 취소' : '완료 표시'}`}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E06D94] rounded-xl"
                      >
                        <span
                          className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all duration-150 ${
                            todo.completed
                              ? 'bg-[#3D9970] border-[#3D9970] text-white scale-105'
                              : 'bg-white border-[#D9C6D3] group-hover:border-[#E06D94]'
                          }`}
                        >
                          {todo.completed && (
                            <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleTodo(todo.id)}
                        className="flex-1 text-left py-1 min-w-0 focus:outline-none"
                      >
                        <p
                          className={`text-[15px] sm:text-base font-medium transition-colors break-words ${
                            todo.completed
                              ? 'line-through decoration-2 decoration-[#3D9970]/70 text-[#8D9E96]'
                              : 'text-[#382D3B]'
                          }`}
                        >
                          {todo.text}
                        </p>
                        <p className="text-xs text-[#86768A] mt-0.5 flex items-center gap-1.5 flex-wrap">
                          <span style={{ color: catMeta.textColor }} className="font-medium">
                            {catMeta.label}
                          </span>
                          {todo.fromExpert && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#6F63B8]">전문가 추천 습관</span>
                            </>
                          )}
                          {todo.completed && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#2E7D5B]">완료됨</span>
                            </>
                          )}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteTodo(todo.id)}
                        aria-label={`${todo.text} 삭제`}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#A998AD] hover:text-[#C84B6E] hover:bg-[#FFF2F6] transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Right: Quick Kid-Friendly Presets & Daily Tip */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-[#F9F6FF] border border-[#E7E0FA] rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg text-[#382D3B]">
                빠르게 골라 담기
              </h2>
              <p className="text-xs text-[#6F6482] leading-relaxed">
                초등학생이 매일 실천하기 좋은 약속들이에요. 누르면 바로 오늘의 할 일에 들어가요.
              </p>
            </div>

            <div className="space-y-2">
              {QUICK_TODO_PRESETS.map((preset) => {
                const alreadyAdded = todos.some((t) => t.text === preset.text);
                const catMeta = TODO_CATEGORIES[preset.category];
                return (
                  <button
                    key={preset.text}
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => onAddTodo(preset.text, preset.category)}
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-2xl text-left border transition-colors flex items-center justify-between gap-3 ${
                      alreadyAdded
                        ? 'bg-white/60 border-[#ECE7FA] text-[#9E95B0] cursor-default'
                        : 'bg-white border-[#E5DDF8] hover:border-[#C5B7EE] text-[#382D3B]'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-medium truncate">
                        {preset.text}
                      </span>
                      <span
                        className="block text-[11px] mt-0.5"
                        style={{ color: alreadyAdded ? '#9E95B0' : catMeta.textColor }}
                      >
                        {catMeta.label}
                      </span>
                    </span>
                    <span className="text-xs font-semibold shrink-0 whitespace-nowrap text-[#6F63B8]">
                      {alreadyAdded ? '담김' : '+ 담기'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#FFF6FA] border border-[#F3DCE7] rounded-3xl p-5 flex items-center gap-4">
            <IllustrationCard
              src={BORA_PORTRAITS.cheerful}
              alt="귀엽게 웃는 열세 살 보라"
              fallbackLabel="보라"
              className="w-16 h-16 rounded-2xl border-2 border-white shrink-0"
            />
            <div className="min-w-0 space-y-1.5">
              <p className="text-xs font-semibold text-[#B84770]">
                열세 살 보라의 만화 토크
              </p>
              <p className="text-sm font-medium text-[#382D3B] leading-snug">
                &ldquo;사춘기·시험 고민, 만화 말풍선으로 같이 풀어 볼래?&rdquo;
              </p>
              <button
                type="button"
                onClick={onNavigateToComic}
                className="text-xs font-semibold text-[#6F63B8] hover:text-[#5647A8] underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                보라랑 만화 대화 시작하기
              </button>
            </div>
          </div>

          <div className="bg-[#FFF9F1] border border-[#F3E2CD] rounded-3xl p-5 sm:p-6 space-y-2">
            <h3 className="font-display text-base text-[#382D3B]">
              전문가의 작은 팁
            </h3>
            <p className="text-sm text-[#6B5B4D] leading-relaxed">
              초등학생에게는 하루에 3~5개의 작고 구체적인 할 일이 가장 좋아요.
              스스로 체크하고 줄을 긋는 경험이 성취감과 자기 조절력을 쑥쑥 키워 줍니다.
            </p>
          </div>
        </aside>
      </div>
      )}

      {/* Celebration Modal when all tasks completed */}
      {showCelebrationModal && allCompleted && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#382D3B]/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="celebration-modal-title"
        >
          <div className="relative w-full max-w-md bg-[#FFFDF9] border border-[#F3DFEA] rounded-3xl p-6 sm:p-8 shadow-xl overflow-hidden animate-pop-settle">
            {/* Gentle Floating Pastel Confetti */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-52 overflow-hidden" aria-hidden="true">
              {CONFETTI_PIECES.map((piece, idx) => (
                <span
                  key={idx}
                  className={`absolute top-0 animate-confetti ${piece.shape}`}
                  style={{
                    left: piece.left,
                    animationDelay: piece.delay,
                    backgroundColor: piece.color,
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowCelebrationModal(false)}
              aria-label="축하 창 닫기"
              className="absolute top-4 right-4 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#7D6C80] hover:bg-[#FAF1F6] transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative z-10 flex flex-col items-center text-center space-y-5">
              <IllustrationCard
                src={IMAGE_PATHS.celebration}
                alt="별을 들고 함께 축하해 주는 파스텔 토끼와 병아리 그림"
                fallbackLabel="모두 완료 축하해요!"
                className="w-44 h-44 rounded-3xl border border-[#F5E6D3]"
              />

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#3D9970] tabular-nums">
                  오늘의 할 일 {completedCount}개 모두 완료
                </p>
                <h2
                  id="celebration-modal-title"
                  className="font-display text-2xl sm:text-3xl text-[#382D3B] text-balance"
                >
                  {activeCelebration.headline}
                </h2>
                <p className="text-sm text-[#6D5F70] leading-relaxed">
                  {activeCelebration.subtext}
                </p>
              </div>

              <div className="w-full flex flex-col sm:flex-row gap-2.5 pt-1">
                {!hasTodayStamp ? (
                  <button
                    type="button"
                    onClick={handleStampClick}
                    className="flex-1 min-h-[48px] px-5 py-3 rounded-2xl bg-[#E06D94] hover:bg-[#CC5880] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Award className="w-4 h-4" aria-hidden="true" />
                    오늘의 칭찬 도장 받기
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowCelebrationModal(false)}
                    className="flex-1 min-h-[48px] px-5 py-3 rounded-2xl bg-[#3D9970] hover:bg-[#31815D] text-white font-semibold text-sm transition-colors whitespace-nowrap"
                  >
                    기분 좋게 확인했어요!
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setShowCelebrationModal(false);
                    setTimeout(() => inputRef.current?.focus(), 80);
                  }}
                  className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#FAF4F8] hover:bg-[#F3E7EE] text-[#5A4B5E] font-medium text-sm transition-colors whitespace-nowrap"
                >
                  새 할 일 더하기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
