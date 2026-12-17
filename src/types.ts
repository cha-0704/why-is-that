export type AppTab = 'todo' | 'check' | 'teen_care' | 'guide' | 'history';

export type TeenStageId = 'puberty' | 'middle' | 'high' | 'csat';

export interface TeenParentGuide {
  id: string;
  stage: TeenStageId;
  stageLabel: string;
  title: string;
  commonScene: string;
  whyItHappens: string;
  doSay: string;
  avoidSay: string;
  parentSteps: string[];
  expertSummary: string;
  suggestedTodo: {
    text: string;
    category: TodoCategory;
  };
}

export interface SelfCareReframeItem {
  id: string;
  stageLabel: string;
  anxiousThought: string;
  balancedThought: string;
  microAction: string;
}

export interface CsatTimelineTip {
  phase: string;
  parentRole: string;
  selfCareTip: string;
}

export type TodoCategory = 'study' | 'habit' | 'mind' | 'play';

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  category: TodoCategory;
  createdAt: string;
  completedAt?: string;
  fromExpert?: boolean;
}

export type HomeworkSubject =
  | 'korean'
  | 'math'
  | 'english'
  | 'science'
  | 'social'
  | 'etc';

export interface HomeworkSubmission {
  id: string;
  subject: HomeworkSubject;
  title: string;
  note: string;
  fileName?: string;
  fileSizeLabel?: string;
  imageDataUrl?: string;
  submittedAt: string;
  parentChecked: boolean;
}

export interface PraiseStamp {
  id: string;
  date: string;
  completedCount: number;
  message: string;
}

export type AgeGroupId = 'toddler' | 'lower_elem' | 'upper_elem' | 'teen';

export type RelationType = 'child' | 'self' | 'acquaintance';

export type DomainId =
  | 'emotion'
  | 'social'
  | 'focus'
  | 'communication'
  | 'autonomy';

export type DomainLevel = 'stable' | 'watch' | 'support';

export interface AgeGroupMeta {
  id: AgeGroupId;
  label: string;
  ageRange: string;
  shortDesc: string;
  keyMilestones: string[];
  expertFocus: string;
}

export interface DomainMeta {
  id: DomainId;
  label: string;
  shortDesc: string;
}

export interface AssessmentQuestion {
  id: string;
  ageGroup: AgeGroupId;
  domain: DomainId;
  prompt: string;
  helperTip: string;
  /**
   * When true, higher frequency means healthier/stronger developmental skill (4 = almost always).
   * When false, higher frequency signals a challenge that needs support (4 = almost always).
   */
  positiveIndicator: boolean;
}

export interface DomainScoreSummary {
  domain: DomainId;
  label: string;
  scorePercent: number; // 0 to 100 (higher = more stable/regulated)
  level: DomainLevel;
  levelLabel: string;
  interpretation: string;
  doSay: string;
  avoidSay: string;
  copingSteps: string[];
  recommendedTodo: {
    text: string;
    category: TodoCategory;
  };
}

export interface AssessmentReport {
  id: string;
  createdAt: string;
  childName: string;
  ageGroup: AgeGroupId;
  relation: RelationType;
  memo: string;
  overallPercent: number;
  overallLevel: DomainLevel;
  overallLevelLabel: string;
  overallSummary: string;
  strengths: string[];
  growthAreas: string[];
  domains: DomainScoreSummary[];
  immediateResponsePlan: string[];
  longTermCopingPlan: string[];
  expertConclusion: string;
  consultationGuidance: string;
  recommendedTodos: {
    text: string;
    category: TodoCategory;
    reason: string;
  }[];
}

export interface ExpertSituationGuide {
  id: string;
  ageGroup: AgeGroupId;
  domain: DomainId;
  title: string;
  situationSignal: string;
  interpretation: string;
  immediateResponse: {
    sayThis: string;
    avoidThis: string;
    action: string;
  };
  copingRoutine: string[];
  expertConclusion: string;
  suggestedTodo: {
    text: string;
    category: TodoCategory;
  };
}
