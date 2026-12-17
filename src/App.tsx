import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  ClipboardList,
  FolderHeart,
  HeartHandshake,
} from 'lucide-react';
import { DevelopmentChecker } from './components/DevelopmentChecker';
import { ExpertGuideLibrary } from './components/ExpertGuideLibrary';
import { OfflineNotice, PWAInstallBanner } from './components/PWAInstallControls';
import { RecordHistory } from './components/RecordHistory';
import { TeenCareHub } from './components/TeenCareHub';
import { TodoWorkspace } from './components/TodoWorkspace';
import {
  AppTab,
  AssessmentReport,
  HomeworkSubmission,
  PraiseStamp,
  TodoCategory,
  TodoItem,
} from './types';

const STORAGE_KEYS = {
  todos: 'maumkongkong_todos_v1',
  homeworks: 'maumkongkong_homeworks_v1',
  reports: 'maumkongkong_reports_v1',
  stamps: 'maumkongkong_stamps_v1',
} as const;

const INITIAL_STARTER_TODOS: TodoItem[] = [
  {
    id: 'starter_1',
    text: '알림장 확인하고 내일 준비물 챙기기',
    completed: false,
    category: 'study',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter_2',
    text: '재미있는 책 15분 동안 읽기',
    completed: false,
    category: 'study',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'starter_3',
    text: '책상 위 5분 동안 반짝반짝 정리하기',
    completed: false,
    category: 'habit',
    createdAt: new Date().toISOString(),
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getTodayDateString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: typeof CheckSquare }[] = [
  { id: 'todo', label: '오늘의 할 일', icon: CheckSquare },
  { id: 'check', label: '행동발달 체크', icon: ClipboardList },
  { id: 'teen_care', label: '청소년·사춘기', icon: HeartHandshake },
  { id: 'guide', label: '전문가 가이드', icon: BookOpen },
  { id: 'history', label: '기록 보관함', icon: FolderHeart },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('todo');
  const [preferredCheckAge, setPreferredCheckAge] = useState<
    'toddler' | 'lower_elem' | 'upper_elem' | 'teen'
  >('lower_elem');
  const [todos, setTodos] = useState<TodoItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.todos, INITIAL_STARTER_TODOS)
  );
  const [homeworks, setHomeworks] = useState<HomeworkSubmission[]>(() =>
    loadFromStorage(STORAGE_KEYS.homeworks, [])
  );
  const [reports, setReports] = useState<AssessmentReport[]>(() =>
    loadFromStorage(STORAGE_KEYS.reports, [])
  );
  const [stamps, setStamps] = useState<PraiseStamp[]>(() =>
    loadFromStorage(STORAGE_KEYS.stamps, [])
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(todos));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [todos]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.homeworks,
        JSON.stringify(homeworks)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [homeworks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [reports]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.stamps, JSON.stringify(stamps));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [stamps]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const todayKey = useMemo(() => getTodayDateString(), []);
  const hasTodayStamp = useMemo(
    () => stamps.some((s) => s.date === todayKey),
    [stamps, todayKey]
  );

  const existingTodoTexts = useMemo(() => todos.map((t) => t.text), [todos]);

  const handleAddTodo = (
    text: string,
    category: TodoCategory,
    fromExpert = false
  ) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const next: TodoItem = {
      id: `todo_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      text: trimmed,
      completed: false,
      category,
      createdAt: new Date().toISOString(),
      fromExpert,
    };
    setTodos((prev) => [next, ...prev]);
    if (fromExpert) {
      showToast('오늘의 할 일에 전문가 추천 습관을 담았어요!');
    }
  };

  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
              completedAt: !item.completed ? new Date().toISOString() : undefined,
            }
          : item
      )
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos((prev) => prev.filter((item) => !item.completed));
    showToast('완료한 할 일을 깔끔하게 정리했어요.');
  };

  const handleClaimPraiseStamp = (completedCount: number, message: string) => {
    if (hasTodayStamp) return;
    const newStamp: PraiseStamp = {
      id: `stamp_${Date.now()}`,
      date: todayKey,
      completedCount,
      message,
    };
    setStamps((prev) => [newStamp, ...prev]);
    showToast('오늘의 칭찬 도장을 보관함에 꾹 찍었어요!');
  };

  const handleSaveReport = (report: AssessmentReport) => {
    setReports((prev) => [report, ...prev]);
    showToast('행동발달 체크 리포트가 기록 보관함에 저장되었어요.');
  };

  const handleDeleteReport = (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    showToast('선택한 기록을 삭제했어요.');
  };

  const handleAddHomework = (
    submission: Omit<HomeworkSubmission, 'id' | 'submittedAt' | 'parentChecked'>,
    alsoCompleteTodo: boolean
  ) => {
    const newItem: HomeworkSubmission = {
      ...submission,
      id: `hw_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      submittedAt: new Date().toISOString(),
      parentChecked: false,
    };
    setHomeworks((prev) => [newItem, ...prev]);

    if (alsoCompleteTodo) {
      const doneTodo: TodoItem = {
        id: `todo_hw_${Date.now()}`,
        text: `[숙제] ${submission.title}`,
        completed: true,
        category: 'study',
        createdAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
      };
      setTodos((prev) => [doneTodo, ...prev]);
    }
    showToast('숙제를 멋지게 올렸어요! 정말 수고했어요!');
  };

  const handleToggleHomeworkCheck = (id: string) => {
    setHomeworks((prev) =>
      prev.map((hw) =>
        hw.id === id ? { ...hw, parentChecked: !hw.parentChecked } : hw
      )
    );
  };

  const handleDeleteHomework = (id: string) => {
    setHomeworks((prev) => prev.filter((hw) => hw.id !== id));
    showToast('숙제 기록을 삭제했어요.');
  };

  const switchTab = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#382D3B]">
      {/* Strictly 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FFFDF9]/92 backdrop-blur-md border-b border-[#F2E6EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => switchTab('todo')}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#382D3B] hover:text-[#B84770] transition-colors whitespace-nowrap shrink-0"
          >
            마음콩콩
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`py-1.5 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    active
                      ? 'text-[#382D3B] border-[#E06D94] font-semibold'
                      : 'text-[#6D5F70] border-transparent hover:text-[#382D3B] hover:border-[#E7C6D6]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => switchTab(activeTab === 'check' ? 'todo' : 'check')}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#E06D94] hover:bg-[#CC5880] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {activeTab === 'check' ? '오늘의 할 일' : '발달 체크 시작'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-24 md:pb-14">
        {activeTab === 'todo' && (
          <TodoWorkspace
            todos={todos}
            homeworks={homeworks}
            praiseStampCount={stamps.length}
            hasTodayStamp={hasTodayStamp}
            onAddTodo={(text, cat) => handleAddTodo(text, cat, false)}
            onToggleTodo={handleToggleTodo}
            onDeleteTodo={handleDeleteTodo}
            onClearCompleted={handleClearCompleted}
            onClaimPraiseStamp={handleClaimPraiseStamp}
            onAddHomework={handleAddHomework}
            onToggleHomeworkCheck={handleToggleHomeworkCheck}
            onDeleteHomework={handleDeleteHomework}
            onNavigateToCheck={() => switchTab('check')}
            onNavigateToComic={() => switchTab('teen_care')}
          />
        )}

        {activeTab === 'check' && (
          <DevelopmentChecker
            key={preferredCheckAge}
            initialAgeGroup={preferredCheckAge}
            existingTodoTexts={existingTodoTexts}
            onSaveReport={handleSaveReport}
            onAddRecommendedTodo={(text, cat) => handleAddTodo(text, cat, true)}
          />
        )}

        {activeTab === 'teen_care' && (
          <TeenCareHub
            existingTodoTexts={existingTodoTexts}
            onAddRecommendedTodo={(text, cat) => handleAddTodo(text, cat, true)}
            onStartTeenCheck={() => {
              setPreferredCheckAge('teen');
              switchTab('check');
            }}
          />
        )}

        {activeTab === 'guide' && (
          <ExpertGuideLibrary
            existingTodoTexts={existingTodoTexts}
            onAddRecommendedTodo={(text, cat) => handleAddTodo(text, cat, true)}
            onStartCheck={() => switchTab('check')}
          />
        )}

        {activeTab === 'history' && (
          <RecordHistory
            reports={reports}
            stamps={stamps}
            existingTodoTexts={existingTodoTexts}
            onDeleteReport={handleDeleteReport}
            onAddRecommendedTodo={(text, cat) => handleAddTodo(text, cat, true)}
            onStartCheck={() => switchTab('check')}
            onGoToTodo={() => switchTab('todo')}
          />
        )}

        <div className="mt-10">
          <PWAInstallBanner />
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="hidden md:block border-t border-[#F2E6EE] bg-[#FFFDF9]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between gap-4 text-xs text-[#847488]">
          <span>마음콩콩 · 오늘의 할 일 &amp; 아동·청소년 행동발달 가이드</span>
          <span>
            본 행동발달 가이드는 이해와 실천을 돕는 참고 자료이며 의학적 진단을 대신하지 않습니다.
          </span>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (Thumb-Zone Ergonomics, <= 15% Sticky Cap) */}
      <nav
        aria-label="모바일 하단 메뉴"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#F0E2EB]"
      >
        <div className="grid grid-cols-5 h-15">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                  active ? 'text-[#B84770] font-semibold' : 'text-[#7D6C80]'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[10px] whitespace-nowrap truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Gentle Offline Indicator */}
      <OfflineNotice />

      {/* Gentle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-40 px-5 py-3 rounded-2xl bg-[#382D3B] text-white text-sm font-medium shadow-lg whitespace-nowrap animate-pop-settle"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
