import {
  AgeGroupId,
  AgeGroupMeta,
  AssessmentQuestion,
  AssessmentReport,
  DomainId,
  DomainLevel,
  DomainMeta,
  DomainScoreSummary,
  ExpertSituationGuide,
  RelationType,
  TodoCategory,
} from '../types';

export const IMAGE_PATHS = {
  todoHero: '/src/assets/images/mascot_todo_hero_1797490443043.jpg',
  celebration: '/src/assets/images/celebration_confetti_bunny_1797490445787.jpg',
  devGuide: '/src/assets/images/dev_guide_illustration_1797490446016.jpg',
} as const;

export const TODO_CATEGORIES: Record<
  TodoCategory,
  { label: string; dotColor: string; softBg: string; textColor: string }
> = {
  study: {
    label: '공부·숙제',
    dotColor: '#7C6FD6',
    softBg: '#F4F1FF',
    textColor: '#5647A8',
  },
  habit: {
    label: '생활습관',
    dotColor: '#3D9970',
    softBg: '#EDF9F3',
    textColor: '#2B7A57',
  },
  mind: {
    label: '마음·감정',
    dotColor: '#E06D94',
    softBg: '#FFF1F6',
    textColor: '#B84770',
  },
  play: {
    label: '놀이·휴식',
    dotColor: '#E08645',
    softBg: '#FFF5EB',
    textColor: '#B55D21',
  },
};

export const QUICK_TODO_PRESETS: { text: string; category: TodoCategory }[] = [
  { text: '알림장 확인하고 준비물 챙기기', category: 'study' },
  { text: '재미있는 책 15분 읽기', category: 'study' },
  { text: '일어나서 이불 정리하고 양치하기', category: 'habit' },
  { text: '책상 위 5분 동안 반짝반짝 정리하기', category: 'habit' },
  { text: '오늘 기분 좋았던 일 한 가지 말해보기', category: 'mind' },
  { text: '화날 때 5초 숨 고르기 연습하기', category: 'mind' },
  { text: '바깥에서 20분 신나게 몸 움직이기', category: 'play' },
  { text: '물 한 컵 맛있게 마시기', category: 'habit' },
];

export const CELEBRATION_MESSAGES = [
  {
    headline: '와아! 오늘 할 일을 모두 끝냈어요!',
    subtext: '스스로 정한 약속을 끝까지 해낸 오늘의 주인공이에요. 정말 멋져요!',
  },
  {
    headline: '반짝반짝 별 도장 획득! 최고예요!',
    subtext: '하나씩 차근차근 해낸 꾸준함이 마음을 더 단단하게 키워 줘요.',
  },
  {
    headline: '오늘의 미션 100% 성공! 대단해요!',
    subtext: '이제 편안하게 쉬거나 좋아하는 놀이 시간을 마음껏 즐겨 보세요.',
  },
];

export const AGE_GROUPS: AgeGroupMeta[] = [
  {
    id: 'toddler',
    label: '유아기',
    ageRange: '만 3~6세',
    shortDesc: '감정의 이름을 배우고 놀이로 세상과 규칙을 익히는 시기',
    keyMilestones: [
      '기본 감정(기쁨·화남·속상함)을 말로 조금씩 표현하기 시작해요.',
      '놀잇감을 나누고 차례를 기다리는 기초 사회성을 연습해요.',
      '손 씻기, 정리하기 등 짧은 생활 습관을 어른과 함께 익혀요.',
    ],
    expertFocus:
      '유아기에는 충동 조절 전두엽이 아직 자라는 중입니다. 훈육보다 감정을 먼저 읽어 주고 짧고 명확한 행동 지침을 반복하는 것이 핵심입니다.',
  },
  {
    id: 'lower_elem',
    label: '초등 저학년',
    ageRange: '7~9세 (1~3학년)',
    shortDesc: '학교 규칙에 적응하며 성취감과 또래 우정을 쌓는 시기',
    keyMilestones: [
      '20분 안팎의 과제에 집중하고 스스로 준비물을 챙기기 시작해요.',
      '친구의 입장을 조금씩 헤아리며 놀이 규칙을 지켜요.',
      '칭찬과 작은 성공 경험을 통해 자신감(근면성)이 자라나요.',
    ],
    expertFocus:
      '초등 저학년은 가정에서 학교로 세계가 넓어지며 긴장과 피로가 잦습니다. 할 일을 작게 쪼개 성공 경험을 자주 만들어 주는 것이 중요합니다.',
  },
  {
    id: 'upper_elem',
    label: '초등 고학년',
    ageRange: '10~12세 (4~6학년)',
    shortDesc: '자아의식이 뚜렷해지고 또래 집단과 자기 조절력이 깊어지는 시기',
    keyMilestones: [
      '계획을 세워 시간과 과제를 스스로 관리하는 연습이 가능해요.',
      '또래 사이의 비교와 평가에 민감해지며 소속감을 중요하게 여겨요.',
      '초기 사춘기 변화로 감정 기복이나 프라이버시 욕구가 커질 수 있어요.',
    ],
    expertFocus:
      '지시형 대화보다 선택권을 주는 존중형 대화가 효과적입니다. 결과보다 시도 과정과 노력에 초점을 맞춰 자존감을 지켜 주세요.',
  },
  {
    id: 'teen',
    label: '청소년기',
    ageRange: '13~18세 (중·고등)',
    shortDesc: '정체성을 탐색하며 독립심과 감정·스트레스 관리가 중요한 시기',
    keyMilestones: [
      '자신의 가치관, 진로, 인간관계에 대해 깊이 고민해요.',
      '학업·관계 스트레스를 건강하게 해소하는 자기 조절 전략이 필요해요.',
      '부모·교사의 통제보다 신뢰와 경청 속에서 책임감을 길러요.',
    ],
    expertFocus:
      '청소년기의 침묵이나 예민함은 반항이 아니라 뇌의 재구성 및 심리적 부담의 신호일 수 있습니다. 판단을 유보하고 안전한 대화 창구를 유지해 주세요.',
  },
];

export const DOMAINS: DomainMeta[] = [
  {
    id: 'emotion',
    label: '정서·감정 조절',
    shortDesc: '화남·불안·좌절감을 인식하고 진정하는 힘',
  },
  {
    id: 'social',
    label: '사회성·또래 관계',
    shortDesc: '타인의 마음을 헤아리고 어울리며 갈등을 푸는 힘',
  },
  {
    id: 'focus',
    label: '주의집중·생활 습관',
    shortDesc: '할 일에 머무르고 일과·정리를 이어가는 힘',
  },
  {
    id: 'communication',
    label: '의사소통·자기표현',
    shortDesc: '생각과 부탁을 적절한 말로 전하고 경청하는 힘',
  },
  {
    id: 'autonomy',
    label: '자율성·규칙 이해',
    shortDesc: '약속을 지키고 스스로 선택·책임지는 힘',
  },
];

export const RELATION_OPTIONS: {
  id: RelationType;
  label: string;
  desc: string;
}[] = [
  {
    id: 'child',
    label: '우리 아이',
    desc: '자녀·보호 중인 아이의 일상 행동을 살펴봐요',
  },
  {
    id: 'acquaintance',
    label: '지인의 아이',
    desc: '조카·친구 자녀·학생 등 주변 아이를 이해하고 도울 방법을 찾아요',
  },
  {
    id: 'self',
    label: '나 자신',
    desc: '초등 고학년·청소년이 스스로의 마음과 습관을 점검해요',
  },
];

export const FREQUENCY_OPTIONS = [
  { value: 4, label: '거의 항상 그래요' },
  { value: 3, label: '자주 그래요' },
  { value: 2, label: '가끔 그래요' },
  { value: 1, label: '거의 그렇지 않아요' },
] as const;

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // ==================== TODDLER (3~6세) ====================
  {
    id: 't_e1',
    ageGroup: 'toddler',
    domain: 'emotion',
    prompt: '속상하거나 화가 났을 때 어른의 도움을 받아 5~10분 안에 진정할 수 있나요?',
    helperTip: '울음이 오래가더라도 안아 주거나 달래면 서서히 가라앉는지를 보세요.',
    positiveIndicator: true,
  },
  {
    id: 't_e2',
    ageGroup: 'toddler',
    domain: 'emotion',
    prompt: '뜻대로 되지 않을 때 물건을 던지거나 바닥에 눕는 등 거친 행동이 잦은가요?',
    helperTip: '최근 2~4주 동안 주 3회 이상 반복되는지를 떠올려 보세요.',
    positiveIndicator: false,
  },
  {
    id: 't_e3',
    ageGroup: 'toddler',
    domain: 'emotion',
    prompt: '새로운 장소나 낯선 상황에서 지나치게 위축되지 않고 서서히 적응하나요?',
    helperTip: '처음 10분간 수줍어하다가 호기심을 보이면 안정적인 반응입니다.',
    positiveIndicator: true,
  },
  {
    id: 't_s1',
    ageGroup: 'toddler',
    domain: 'social',
    prompt: '또래 친구와 장난감을 번갈아 쓰거나 함께 역할 놀이를 하려고 하나요?',
    helperTip: '잠깐이라도 차례를 나누거나 옆에서 같이 노는 모습을 확인해 보세요.',
    positiveIndicator: true,
  },
  {
    id: 't_s2',
    ageGroup: 'toddler',
    domain: 'social',
    prompt: '친구가 울거나 아파할 때 관심을 보이거나 걱정하는 표정을 짓나요?',
    helperTip: '기초 공감 능력의 자연스러운 발달 신호입니다.',
    positiveIndicator: true,
  },
  {
    id: 't_s3',
    ageGroup: 'toddler',
    domain: 'social',
    prompt: '놀이 중 의견이 다를 때 말보다 밀치거나 빼앗는 행동이 먼저 나오나요?',
    helperTip: '언어 표현이 아직 서툰 시기에 자주 나타날 수 있는 행동입니다.',
    positiveIndicator: false,
  },
  {
    id: 't_f1',
    ageGroup: 'toddler',
    domain: 'focus',
    prompt: '좋아하는 그림책 보기나 블록 쌓기에 10분 이상 머물러 놀 수 있나요?',
    helperTip: '유아기 집중 시간은 보통 10~15분 정도면 충분합니다.',
    positiveIndicator: true,
  },
  {
    id: 't_f2',
    ageGroup: 'toddler',
    domain: 'focus',
    prompt: '식사 시간이나 정리 시간에 자리에 머물기 어렵고 끊임없이 돌아다니나요?',
    helperTip: '피곤할 때가 아니라 평소 일상에서 반복되는지를 살펴보세요.',
    positiveIndicator: false,
  },
  {
    id: 't_f3',
    ageGroup: 'toddler',
    domain: 'focus',
    prompt: '어른이 한두 단계로 말한 간단한 부탁(예: 신발 정리하고 손 씻자)을 기억해 실행하나요?',
    helperTip: '시선을 맞추고 천천히 말했을 때의 반응을 기준으로 보세요.',
    positiveIndicator: true,
  },
  {
    id: 't_c1',
    ageGroup: 'toddler',
    domain: 'communication',
    prompt: '원하는 것이나 싫은 이유를 울음 대신 짧은 말로 표현하려고 노력하나요?',
    helperTip: '"나도 할래", "싫어, 아파" 같은 간단한 표현도 포함됩니다.',
    positiveIndicator: true,
  },
  {
    id: 't_c2',
    ageGroup: 'toddler',
    domain: 'communication',
    prompt: '이름을 부르거나 이야기를 걸었을 때 눈을 맞추고 반응하나요?',
    helperTip: '놀이에 몰입했을 때를 제외한 평소 상호작용을 살펴보세요.',
    positiveIndicator: true,
  },
  {
    id: 't_c3',
    ageGroup: 'toddler',
    domain: 'communication',
    prompt: '어른의 질문을 이해하기 어려워하거나 대화 흐름이 자주 끊기나요?',
    helperTip: '말을 이해하고 주고받는 상호작용의 자연스러움을 확인합니다.',
    positiveIndicator: false,
  },
  {
    id: 't_a1',
    ageGroup: 'toddler',
    domain: 'autonomy',
    prompt: '손 씻기, 옷 입기, 장난감 치우기를 어른이 도우면 스스로 해보려 하나요?',
    helperTip: '서툴더라도 "내가 해볼래" 하는 시도가 중요합니다.',
    positiveIndicator: true,
  },
  {
    id: 't_a2',
    ageGroup: 'toddler',
    domain: 'autonomy',
    prompt: '안전과 관련된 약속(길에서 손잡기 등)을 반복 안내하면 지키려고 하나요?',
    helperTip: '완벽하지 않아도 규칙이 있다는 것을 인지하는지 보세요.',
    positiveIndicator: true,
  },
  {
    id: 't_a3',
    ageGroup: 'toddler',
    domain: 'autonomy',
    prompt: '놀이에서 다음 일과(목욕, 잠자기 등)로 넘어갈 때마다 심한 저항이 반복되나요?',
    helperTip: '미리 5분 전 예고를 했는데도 전환이 매우 힘든지 살펴보세요.',
    positiveIndicator: false,
  },

  // ==================== LOWER ELEMENTARY (7~9세) ====================
  {
    id: 'le_e1',
    ageGroup: 'lower_elem',
    domain: 'emotion',
    prompt: '놀이에서 지거나 실수했을 때 잠시 속상해하다가도 다시 마음을 추스를 수 있나요?',
    helperTip: '승부욕이 있더라도 금세 회복하는 탄력성을 살펴봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'le_e2',
    ageGroup: 'lower_elem',
    domain: 'emotion',
    prompt: '작은 지적이나 변경에도 크게 화를 내거나 "나는 못해"라며 금방 포기하나요?',
    helperTip: '좌절에 대한 민감도와 자기 비난 경향을 확인합니다.',
    positiveIndicator: false,
  },
  {
    id: 'le_e3',
    ageGroup: 'lower_elem',
    domain: 'emotion',
    prompt: '학교나 학원에서 있었던 기분 좋은 일·속상한 일을 어른에게 나눌 수 있나요?',
    helperTip: '하루 감정을 말로 꺼내는 것은 정서 건강의 좋은 신호입니다.',
    positiveIndicator: true,
  },
  {
    id: 'le_s1',
    ageGroup: 'lower_elem',
    domain: 'social',
    prompt: '친구들과 규칙이 있는 놀이(보드게임, 술래잡기 등)를 큰 다툼 없이 즐기나요?',
    helperTip: '규칙을 이해하고 순서를 지키는 사회성을 봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'le_s2',
    ageGroup: 'lower_elem',
    domain: 'social',
    prompt: '친구의 말이나 표정을 보고 기분이 상했는지 눈치채고 배려하려 하나요?',
    helperTip: '상대방의 입장을 생각하는 조망 수용 능력을 살펴봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'le_s3',
    ageGroup: 'lower_elem',
    domain: 'social',
    prompt: '친구에게 먼저 다가가기 어려워하거나 또래 갈등 때문에 등교를 부담스러워하나요?',
    helperTip: '배가 아프다거나 가기 싫다는 표현이 잦은지도 함께 보세요.',
    positiveIndicator: false,
  },
  {
    id: 'le_f1',
    ageGroup: 'lower_elem',
    domain: 'focus',
    prompt: '숙제나 읽기 활동에 15~20분 정도 집중해 끝마칠 수 있나요?',
    helperTip: '중간에 한두 번 딴짓하더라도 다시 돌아와 마무리하면 양호합니다.',
    positiveIndicator: true,
  },
  {
    id: 'le_f2',
    ageGroup: 'lower_elem',
    domain: 'focus',
    prompt: '알림장·준비물을 자주 빠뜨리거나 과제 시작까지 시간이 지나치게 오래 걸리나요?',
    helperTip: '실행 기능(시작하기·기억하기)에 도움이 필요한지 확인합니다.',
    positiveIndicator: false,
  },
  {
    id: 'le_f3',
    ageGroup: 'lower_elem',
    domain: 'focus',
    prompt: '하루 일과(숙제, 정리, 취침)의 순서를 대략 알고 따르려고 하나요?',
    helperTip: '체크리스트나 시간표가 있을 때 잘 따라오는지도 포함됩니다.',
    positiveIndicator: true,
  },
  {
    id: 'le_c1',
    ageGroup: 'lower_elem',
    domain: 'communication',
    prompt: '오늘 있었던 일을 순서대로 이야기하고 자신의 생각을 또렷하게 전할 수 있나요?',
    helperTip: '누구와 무엇을 했는지 핵심을 전달할 수 있는지 살펴봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'le_c2',
    ageGroup: 'lower_elem',
    domain: 'communication',
    prompt: '상대방이 말할 때 끝까지 듣고 차례를 기다려 대답하나요?',
    helperTip: '신나서 가끔 끼어드는 수준이 아니라 반복적인 중단 여부를 보세요.',
    positiveIndicator: true,
  },
  {
    id: 'le_c3',
    ageGroup: 'lower_elem',
    domain: 'communication',
    prompt: '도움이 필요할 때 말로 부탁하지 못하고 짜증이나 침묵으로 표현하는 경우가 많나요?',
    helperTip: '적절한 도움 요청 기술을 연습할 필요가 있는지 확인합니다.',
    positiveIndicator: false,
  },
  {
    id: 'le_a1',
    ageGroup: 'lower_elem',
    domain: 'autonomy',
    prompt: '오늘 해야 할 일 중 1~2가지는 잔소리 없이도 스스로 시작해 보려 하나요?',
    helperTip: '할 일 표를 보며 스스로 체크하는 경험이 자율성을 키워 줍니다.',
    positiveIndicator: true,
  },
  {
    id: 'le_a2',
    ageGroup: 'lower_elem',
    domain: 'autonomy',
    prompt: '미디어(유튜브·게임) 이용 시간 약속을 정했을 때 마무리를 받아들이나요?',
    helperTip: '5분 전 예고 후 끌 수 있는지를 떠올려 보세요.',
    positiveIndicator: true,
  },
  {
    id: 'le_a3',
    ageGroup: 'lower_elem',
    domain: 'autonomy',
    prompt: '자신이 실수했을 때 책임을 피하거나 남 탓·거짓말로 넘어가려는 일이 잦나요?',
    helperTip: '혼날까 봐 두려워서 방어적으로 반응하는 경우가 많습니다.',
    positiveIndicator: false,
  },

  // ==================== UPPER ELEMENTARY (10~12세) ====================
  {
    id: 'ue_e1',
    ageGroup: 'upper_elem',
    domain: 'emotion',
    prompt: '스트레스나 짜증이 올라올 때 나만의 진정 방법(잠깐 쉬기, 산책, 대화 등)을 쓰나요?',
    helperTip: '감정이 폭발하기 전에 알아차리고 조절하는 힘을 봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_e2',
    ageGroup: 'upper_elem',
    domain: 'emotion',
    prompt: '감정 기복이 심하거나 이유 없이 무기력하고 예민한 날이 2주 이상 이어지나요?',
    helperTip: '초기 사춘기 변화와 정서적 피로를 구분해 살펴볼 필요가 있습니다.',
    positiveIndicator: false,
  },
  {
    id: 'ue_e3',
    ageGroup: 'upper_elem',
    domain: 'emotion',
    prompt: '실패하거나 기대보다 낮은 결과를 받아도 자신의 가치를 크게 부정하지 않나요?',
    helperTip: '건강한 자존감과 회복 탄력성을 확인합니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_s1',
    ageGroup: 'upper_elem',
    domain: 'social',
    prompt: '친한 친구와 마음을 나누고 서로 다른 의견을 조율할 수 있나요?',
    helperTip: '단짝 중심에서 건강한 다자 관계로 확장되는 시기입니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_s2',
    ageGroup: 'upper_elem',
    domain: 'social',
    prompt: '온라인(메신저·게임)에서도 상대방의 기분을 배려하는 예절을 지키나요?',
    helperTip: '초등 고학년은 디지털 또래 관계 갈등이 시작되는 시기입니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_s3',
    ageGroup: 'upper_elem',
    domain: 'social',
    prompt: '또래 눈치를 지나치게 보거나 소외될까 봐 불안해하는 모습이 잦은가요?',
    helperTip: '친구의 말 한마디에 오랫동안 위축되는지 확인해 보세요.',
    positiveIndicator: false,
  },
  {
    id: 'ue_f1',
    ageGroup: 'upper_elem',
    domain: 'focus',
    prompt: '해야 할 숙제나 시험 준비를 우선순위에 따라 나누어 진행할 수 있나요?',
    helperTip: '어른과 함께 세운 계획이라도 스스로 체크하며 실행하면 좋습니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_f2',
    ageGroup: 'upper_elem',
    domain: 'focus',
    prompt: '스마트폰·영상 때문에 해야 할 일을 밤늦게까지 미루고 수면이 부족한가요?',
    helperTip: '자기 통제와 생활 리듬 균형을 확인하는 문항입니다.',
    positiveIndicator: false,
  },
  {
    id: 'ue_f3',
    ageGroup: 'upper_elem',
    domain: 'focus',
    prompt: '어려운 문제가 나와도 바로 덮지 않고 힌트를 찾거나 질문하며 해결하려 하나요?',
    helperTip: '학습 지구력과 문제 해결 태도를 봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_c1',
    ageGroup: 'upper_elem',
    domain: 'communication',
    prompt: '어른이나 친구와 의견이 다를 때 비난하지 않고 내 입장을 설명할 수 있나요?',
    helperTip: '나-전달법처럼 차분히 의견을 말하는 능력을 봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_c2',
    ageGroup: 'upper_elem',
    domain: 'communication',
    prompt: '고민이나 힘든 일이 생겼을 때 믿고 이야기할 어른이나 친구가 있나요?',
    helperTip: '정서적 지지 자원의 존재 여부를 확인합니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_c3',
    ageGroup: 'upper_elem',
    domain: 'communication',
    prompt: '대화를 시도하면 "몰라", "됐어"라며 닫아버리거나 방어적으로 반응하는 일이 잦나요?',
    helperTip: '대화 방식이나 심리적 거리감을 점검할 신호일 수 있습니다.',
    positiveIndicator: false,
  },
  {
    id: 'ue_a1',
    ageGroup: 'upper_elem',
    domain: 'autonomy',
    prompt: '스스로 정한 약속이나 오늘의 할 일을 책임감 있게 마무리하려 하나요?',
    helperTip: '작은 목표라도 스스로 점검하는 습관을 확인합니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_a2',
    ageGroup: 'upper_elem',
    domain: 'autonomy',
    prompt: '용돈·시간·소지품 관리를 연령에 맞게 주도적으로 해내고 있나요?',
    helperTip: '실수를 통해 배우고 조정하는 경험도 포함됩니다.',
    positiveIndicator: true,
  },
  {
    id: 'ue_a3',
    ageGroup: 'upper_elem',
    domain: 'autonomy',
    prompt: '규칙이 왜 필요한지 납득하기보다 무조건 반발하거나 몰래 어기는 일이 반복되나요?',
    helperTip: '통제감 부족에서 비롯된 반항일 수 있습니다.',
    positiveIndicator: false,
  },

  // ==================== TEEN (13~18세) ====================
  {
    id: 'tn_e1',
    ageGroup: 'teen',
    domain: 'emotion',
    prompt: '학업·관계 스트레스를 느낄 때 운동, 음악, 대화 등 건강한 방식으로 풀 수 있나요?',
    helperTip: '스트레스 대처 레퍼토리가 있는지 확인합니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_e2',
    ageGroup: 'teen',
    domain: 'emotion',
    prompt: '우울감, 심한 불안, 수면·식욕 변화가 2주 이상 지속되어 일상이 버겁나요?',
    helperTip: '지속적인 정서 저하는 전문가의 따뜻한 점검이 큰 도움이 됩니다.',
    positiveIndicator: false,
  },
  {
    id: 'tn_e3',
    ageGroup: 'teen',
    domain: 'emotion',
    prompt: '자신의 장점과 좋아하는 것을 한두 가지 이상 떠올리고 긍정적으로 바라보나요?',
    helperTip: '청소년기 자기 효능감과 정체성의 기초입니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_s1',
    ageGroup: 'teen',
    domain: 'social',
    prompt: '서로 존중하고 편안하게 지낼 수 있는 또래 친구가 1명 이상 있나요?',
    helperTip: '친구 수보다 신뢰할 수 있는 관계의 질이 훨씬 중요합니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_s2',
    ageGroup: 'teen',
    domain: 'social',
    prompt: '무리한 요구나 불편한 상황에서 거절 의사를 표현하며 건강한 경계를 지키나요?',
    helperTip: '또래 압력 속에서 자신을 보호하는 힘입니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_s3',
    ageGroup: 'teen',
    domain: 'social',
    prompt: '대인관계 갈등이나 고립감 때문에 방 안에만 머물며 만남을 피하는 일이 잦나요?',
    helperTip: '사회적 철수가 길어지지 않도록 세심한 관심이 필요합니다.',
    positiveIndicator: false,
  },
  {
    id: 'tn_f1',
    ageGroup: 'teen',
    domain: 'focus',
    prompt: '시험·과제·일상을 나만의 계획표나 체크리스트로 관리하며 실행하고 있나요?',
    helperTip: '완벽하지 않더라도 계획을 세우고 수정해 보는 힘을 봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_f2',
    ageGroup: 'teen',
    domain: 'focus',
    prompt: '밤낮이 바뀌거나 디지털 기기 과몰입으로 등교·집중이 크게 흔들리고 있나요?',
    helperTip: '수면 리듬은 청소년 감정 조절과 집중력의 핵심 토대입니다.',
    positiveIndicator: false,
  },
  {
    id: 'tn_f3',
    ageGroup: 'teen',
    domain: 'focus',
    prompt: '해야 할 일이 밀렸을 때 포기하지 않고 가장 작은 일부터 다시 시작할 수 있나요?',
    helperTip: '완벽주의로 인한 미루기를 이겨내는 실천력을 봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_c1',
    ageGroup: 'teen',
    domain: 'communication',
    prompt: '가족이나 신뢰하는 어른과 가벼운 일상이나 생각을 주 1~2회 이상 나누나요?',
    helperTip: '깊은 상담이 아니더라도 짧은 안부 대화가 안전망이 됩니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_c2',
    ageGroup: 'teen',
    domain: 'communication',
    prompt: '갈등이 생겼을 때 감정이 가라앉은 뒤 대화로 오해를 풀려고 시도하나요?',
    helperTip: '성숙한 갈등 해결 능력을 살펴봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_c3',
    ageGroup: 'teen',
    domain: 'communication',
    prompt: '마음속 힘든 이야기를 아무에게도 털어놓지 못하고 혼자 끌어안는 편인가요?',
    helperTip: '혼자 버티는 시간이 길어지면 정서적 소진이 빨라집니다.',
    positiveIndicator: false,
  },
  {
    id: 'tn_a1',
    ageGroup: 'teen',
    domain: 'autonomy',
    prompt: '자신의 선택에 따르는 결과를 미리 생각하고 책임지려고 노력하나요?',
    helperTip: '독립적인 의사결정 능력의 성숙도를 봅니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_a2',
    ageGroup: 'teen',
    domain: 'autonomy',
    prompt: '진로·취미·관심사에 대해 스스로 찾아보거나 작은 도전을 해보고 있나요?',
    helperTip: '거창한 목표보다 소소한 호기심을 탐색하는 태도가 중요합니다.',
    positiveIndicator: true,
  },
  {
    id: 'tn_a3',
    ageGroup: 'teen',
    domain: 'autonomy',
    prompt: '무엇을 해야 할지 몰라 무기력하거나 주변의 기대에 짓눌려 스스로 결정하기 어렵나요?',
    helperTip: '과도한 부담감이나 자율성 위축 신호를 살펴봅니다.',
    positiveIndicator: false,
  },
];

interface DomainPlaybook {
  stableInterpretation: string;
  watchInterpretation: string;
  supportInterpretation: string;
  doSay: string;
  avoidSay: string;
  copingSteps: string[];
  recommendedTodo: { text: string; category: TodoCategory };
}

const DOMAIN_PLAYBOOK: Record<AgeGroupId, Record<DomainId, DomainPlaybook>> = {
  toddler: {
    emotion: {
      stableInterpretation:
        '감정의 파도가 올라와도 어른의 따뜻한 지지 속에서 비교적 잘 진정하는 안정적인 정서 흐름을 보이고 있어요.',
      watchInterpretation:
        '감정이 커질 때 아직 말보다 행동으로 먼저 표현되는 순간이 있어요. 감정 이름 붙이기 연습이 큰 도움이 되는 시기예요.',
      supportInterpretation:
        '좌절이나 분노를 다루는 데 아이 스스로 꽤 큰 에너지를 쓰고 있어요. 혼내기보다 안전한 진정 공간을 먼저 만들어 주는 돌봄이 필요해요.',
      doSay: '"장난감이 무너져서 속상했구나. 화가 많이 났네. 천천히 숨 쉬고 같이 다시 쌓아 볼까?"',
      avoidSay: '"그만 울어! 별것도 아닌데 왜 또 떼를 써!"',
      copingSteps: [
        '감정이 폭발한 순간에는 설명을 멈추고 아이 눈높이에 앉아 안전하게 곁을 지켜 주세요.',
        '"화났어 / 속상해 / 무서워"처럼 간단한 감정 단어를 그림 카드나 표정으로 자주 들려주세요.',
        '진정된 뒤에 "다음엔 화날 때 쿠션을 톡톡 쳐 보자"처럼 대체 행동을 하나만 약속해요.',
      ],
      recommendedTodo: { text: '오늘 기분 날씨(맑음·구름·비) 말해보기', category: 'mind' },
    },
    social: {
      stableInterpretation:
        '또래에게 관심을 보이고 놀이 속에서 차례와 공감을 자연스럽게 배워가고 있어요.',
      watchInterpretation:
        '함께 놀고 싶은 마음은 있지만 양보하거나 순서를 기다리는 것이 아직 조금 벅찰 수 있어요.',
      supportInterpretation:
        '또래 갈등 상황에서 밀치거나 위축되는 패턴이 자주 보인다면 어른이 놀이 코치처럼 옆에서 대화 문장을 모델링해 주어야 해요.',
      doSay: '"친구 장난감이 재밌어 보였구나. \'나도 한 번만 빌려줘\' 하고 말로 물어볼까?"',
      avoidSay: '"넌 왜 맨날 친구 걸 뺏어? 양보 좀 해야지!"',
      copingSteps: [
        '모래시계나 타이머를 사용해 3분씩 번갈아 노는 눈에 보이는 규칙을 만들어 주세요.',
        '인형 놀이로 "빌려줘 / 고마워 / 미안해" 대사를 미리 재미있게 연습해 보세요.',
        '친구를 배려한 아주 작은 순간을 놓치지 말고 구체적으로 칭찬해 주세요.',
      ],
      recommendedTodo: { text: '가족이나 친구에게 "고마워" 한 번 말하기', category: 'mind' },
    },
    focus: {
      stableInterpretation:
        '연령에 알맞은 시간 동안 놀이에 몰입하고 짧은 생활 안내도 잘 따라오고 있어요.',
      watchInterpretation:
        '주변 자극에 쉽게 시선이 옮겨가곤 해요. 한 번에 한 가지 활동만 꺼내 두는 환경 정돈이 효과적이에요.',
      supportInterpretation:
        '자리에 머무르거나 지시를 따라가는 데 어려움이 반복되고 있어요. 신체 에너지 발산 시간과 짧은 5분 집중 놀이를 번갈아 배치해 보세요.',
      doSay: '"지금은 블록 5개만 쌓고 나서 신나게 뛰어놀자. 시작해 볼까?"',
      avoidSay: '"잠시도 가만히 못 있니? 도대체 몇 번을 말해야 들어!"',
      copingSteps: [
        '지시할 때는 멀리서 부르지 말고 어깨를 가볍게 터치하며 눈을 맞추고 한 문장씩 말하세요.',
        '놀이 전에는 책상이나 매트 위에 지금 쓸 장난감 1종류만 남겨 시선 분산을 줄여 주세요.',
        '바깥 산책이나 대근육 놀이로 에너지를 먼저 충분히 푼 뒤 차분한 활동을 이어 가세요.',
      ],
      recommendedTodo: { text: '좋아하는 그림책 1권 끝까지 함께 보기', category: 'study' },
    },
    communication: {
      stableInterpretation:
        '눈맞춤과 짧은 문장으로 자신의 욕구와 마음을 비교적 편안하게 표현하고 있어요.',
      watchInterpretation:
        '마음속 말을 문장으로 꺼내는 데 시간이 조금 더 걸릴 수 있어요. 어른이 기다려 주며 문장을 확장해 주면 쑥쑥 자라나요.',
      supportInterpretation:
        '상호작용이나 말 이해에 어려움이 자주 보인다면 일상에서 천천히 반복해 들려주고 필요 시 언어·발달 점검을 고려해 볼 수 있어요.',
      doSay: '"물 마시고 싶었구나! \'물 주세요\' 하고 말해 줘서 엄마/아빠가 바로 알았어."',
      avoidSay: '"울지 말고 똑바로 말해! 무슨 말인지 하나도 모르겠잖아."',
      copingSteps: [
        '아이가 단어 하나로 말하면 어른이 부드럽게 완전한 문장으로 되받아 확장해 주세요.',
        '질문을 연달아 던지기보다 아이가 대답할 수 있도록 최소 5초 이상 여유 있게 기다려 주세요.',
        '하루 10분 그림책을 보며 "강아지는 지금 어떤 기분일까?"처럼 가볍게 주고받아 보세요.',
      ],
      recommendedTodo: { text: '원하는 것을 울지 않고 말로 부탁해 보기', category: 'mind' },
    },
    autonomy: {
      stableInterpretation:
        '스스로 해보려는 호기심과 기초 생활 약속을 지키려는 태도가 건강하게 자라고 있어요.',
      watchInterpretation:
        '놀이에서 다음 일과로 전환할 때 아쉬움이 커서 실랑이가 생길 수 있어요. 예고와 선택권이 큰 힘이 됩니다.',
      supportInterpretation:
        '일과 전환과 규칙 수용에서 잦은 충돌이 나타나고 있어요. 하루 리듬을 그림 일과표로 시각화해 예측 가능성을 높여 주세요.',
      doSay: '"5분 뒤에 정리하고 목욕할 거야. 파란 컵이랑 노란 컵 중에 어떤 걸 먼저 가져갈래?"',
      avoidSay: '"지금 당장 치워! 말 안 들으면 장난감 다 버린다!"',
      copingSteps: [
        '일과를 바꾸기 5분 전·1분 전에 미리 예고해 아이가 마음의 준비를 하도록 도와주세요.',
        '어른이 정한 큰 틀 안에서 두 가지 중 하나를 아이가 고르게 해 주도감을 채워 주세요.',
        '정리나 양치를 노래·타이머 놀이로 연결해 즐거운 습관으로 만들어 보세요.',
      ],
      recommendedTodo: { text: '놀고 난 장난감 제자리에 3개 이상 치우기', category: 'habit' },
    },
  },

  lower_elem: {
    emotion: {
      stableInterpretation:
        '실수나 좌절 뒤에도 다시 도전할 수 있는 회복력과 감정 표현력이 안정적으로 자리 잡고 있어요.',
      watchInterpretation:
        '승부욕이나 완벽하게 하고 싶은 마음 때문에 가끔 속상함이 크게 올라올 수 있어요. 실패해도 괜찮다는 메시지가 중요해요.',
      supportInterpretation:
        '작은 실수에도 자기 비난이나 분노가 빠르게 커지는 경향이 보여요. 결과보다 노력 과정을 인정하며 감정 진정 루틴을 함께 연습해요.',
      doSay: '"열심히 했는데 틀려서 속상했지? 실수는 뇌가 자라는 중이라는 신호야. 잠깐 물 마시고 다시 해볼까?"',
      avoidSay: '"이걸로 울면 어떡해? 벌써 초등학생인데 참아야지."',
      copingSteps: [
        '화가 날 때 숫자 5까지 천천히 세며 배로 숨 쉬는 "풍선 호흡"을 평소에 같이 연습해 두세요.',
        '하루를 마무리할 때 "오늘 제일 뿌듯했던 일 1가지, 조금 아쉬웠던 일 1가지"를 가볍게 나눠요.',
        '아이의 감정은 100% 공감하되, 소리를 지르거나 던지는 행동의 한계는 차분히 알려 주세요.',
      ],
      recommendedTodo: { text: '속상할 때 5초 풍선 호흡 해보기', category: 'mind' },
    },
    social: {
      stableInterpretation:
        '또래 친구들과 규칙을 지키며 어울리고 상대의 마음을 헤아리는 사회성이 잘 자라고 있어요.',
      watchInterpretation:
        '학교생활이 아직 낯설거나 친구 관계에서 작은 오해가 생길 때 위축될 수 있어요. 구체적인 대화 예시를 함께 연습하면 좋아져요.',
      supportInterpretation:
        '친구와 어울리거나 갈등을 푸는 데 부담을 느끼고 있어요. 담임 선생님과 학교 내 모습을 공유하고 소규모 놀이 경험부터 늘려 보세요.',
      doSay: '"친구가 같이 안 놀아줘서 마음이 많이 쓰였구나. 내일은 어떤 말로 먼저 걸어보면 좋을지 같이 연습해 볼까?"',
      avoidSay: '"네가 먼저 양보하고 밝게 다가가야 친구가 생기지."',
      copingSteps: [
        '아이가 학교 친구 이야기를 할 때 해결책을 바로 주지 말고 "그래서 기분이 어땠어?" 먼저 물어보세요.',
        '1~2명의 편안한 친구와 짧은 시간(1시간 이내) 함께 노는 성공적인 만남을 만들어 주세요.',
        '등교 거부나 신체 증상(복통·두통)이 2주 이상 반복되면 담임 선생님·Wee클래스와 상의해 보세요.',
      ],
      recommendedTodo: { text: '친구에게 먼저 밝게 인사하기', category: 'mind' },
    },
    focus: {
      stableInterpretation:
        '초등 저학년에 알맞은 집중 시간과 기본적인 학교 일과 리듬을 잘 유지하고 있어요.',
      watchInterpretation:
        '숙제를 시작하기까지 시간이 걸리거나 준비물을 가끔 깜빡할 수 있어요. 눈에 보이는 체크리스트가 최고의 도우미예요.',
      supportInterpretation:
        '과제 시작과 집중 유지에서 아이가 많은 피로를 느끼고 있어요. 10분 단위 짧은 집중과 즉각적인 칭찬으로 부담을 낮춰 주세요.',
      doSay: '"숙제가 많아 보여서 막막하지? 먼저 10분 타이머 맞추고 1쪽만 끝낸 다음 쉬자!"',
      avoidSay: '"책상에 앉은 지가 언젠데 아직도 첫 줄이야? 집중 좀 해!"',
      copingSteps: [
        '숙제 양을 한꺼번에 펼치지 말고 "1단계 10분 → 5분 스트레칭"처럼 작게 쪼개 진행해요.',
        '전날 저녁 가방 싸기를 오늘의 할 일 체크리스트의 고정 항목으로 만들어 주세요.',
        '공부 공간에서는 장난감과 화면을 치워 시선이 분산되지 않게 단순화해 주세요.',
      ],
      recommendedTodo: { text: '10분 타이머 맞추고 숙제 한 가지 끝내기', category: 'study' },
    },
    communication: {
      stableInterpretation:
        '하루 있었던 일을 자연스럽게 나누고 상대의 말에 귀 기울이는 소통 습관이 잘 형성되어 있어요.',
      watchInterpretation:
        '도움이 필요할 때 바로 말로 표현하기보다 짜증이나 침묵으로 먼저 나타날 때가 있어요. 부탁 문장을 알려 주면 훨씬 편해져요.',
      supportInterpretation:
        '자신의 생각과 필요를 말로 전달하는 데 어려움이 있어요. 압박 없는 놀이·산책 시간에 편안히 말문을 트는 연습이 필요해요.',
      doSay: '"혼자 하다가 막혀서 답답했구나. 그럴 땐 \'이 부분 도와주세요\'라고 말하면 언제든 도와줄게."',
      avoidSay: '"말을 해야 알지! 입 다물고 있으면 엄마/아빠가 어떻게 알아!"',
      copingSteps: [
        '저녁 식사나 잠자리 10분 동안은 훈계 없이 아이 이야기에 고개 끄덕이며 맞장구만 쳐 주세요.',
        '"오늘 학교 어땠어?" 대신 "오늘 급식 중에 뭐가 제일 맛있었어?"처럼 구체적이고 쉬운 질문을 던지세요.',
        '부탁·거절·사과 표현을 가족 안에서 먼저 모델링해 보여 주세요.',
      ],
      recommendedTodo: { text: '오늘 학교에서 있었던 일 한 가지 들려주기', category: 'mind' },
    },
    autonomy: {
      stableInterpretation:
        '스스로 해야 할 일을 챙기고 정한 약속을 지키려는 주도성이 건강하게 크고 있어요.',
      watchInterpretation:
        '미디어 마무리나 실수 인정처럼 아직 어른의 부드러운 가이드가 필요한 영역이 있어요. 함께 약속을 정하는 과정이 효과적이에요.',
      supportInterpretation:
        '지시와 통제에 대한 부담으로 회피나 실랑이가 잦아질 수 있어요. 아이가 직접 고르고 체크하는 오늘의 할 일 습관으로 주도권을 넘겨 주세요.',
      doSay: '"게임 시간이 5분 남았네. 지금 하는 판 끝나면 스스로 끄기로 한 약속 지켜 줄 수 있지?"',
      avoidSay: '"약속 안 지킬 거면 앞으로 평생 못 하게 뺏어 버린다!"',
      copingSteps: [
        '규칙은 일방적으로 통보하지 말고 아이와 함께 종이에 적어 눈에 잘 띄는 곳에 붙여 두세요.',
        '실수했을 때 다그치기보다 "솔직하게 말해 줘서 고마워, 어떻게 해결하면 좋을까?"로 반응해 주세요.',
        '오늘의 할 일을 모두 끝냈을 때 작은 칭찬 도장이나 자유 놀이 시간을 확실히 보장해 주세요.',
      ],
      recommendedTodo: { text: '스스로 알림장 보고 내일 준비물 챙기기', category: 'habit' },
    },
  },

  upper_elem: {
    emotion: {
      stableInterpretation:
        '감정 변화를 스스로 알아차리고 건강한 방식으로 마음을 추스르는 내면의 힘이 잘 자라고 있어요.',
      watchInterpretation:
        '학업과 또래 비교가 늘면서 가끔 예민하거나 자신감이 흔들릴 때가 있어요. 비교 없는 따뜻한 격려가 큰 버팀목이 돼요.',
      supportInterpretation:
        '감정 기복이나 무기력감이 길어지고 있어요. 사춘기 시작으로 넘기기보다 최근 마음의 부담 요인을 차분히 들어주고 필요 시 상담을 고려해 보세요.',
      doSay: '"요즘 신경 쓸 일이 많아서 지쳤구나. 당장 해결 못 해도 괜찮아, 네 편에서 같이 생각해 볼게."',
      avoidSay: '"다들 그 정도는 참고 해. 별일 아닌데 왜 이렇게 예민해?"',
      copingSteps: [
        '감정이 격해졌을 때는 그 자리에서 결론 내지 말고 "20분 쉬었다가 다시 얘기하자"고 제안하세요.',
        '다른 친구나 형제와의 비교 표현을 완전히 멈추고 아이만의 어제와 오늘을 비교해 칭찬해요.',
        '충분한 수면(9시간 내외)과 주말 휴식 시간이 확보되어 있는지 생활 스케줄을 점검해 주세요.',
      ],
      recommendedTodo: { text: '오늘 나를 칭찬하고 싶은 점 한 줄 적기', category: 'mind' },
    },
    social: {
      stableInterpretation:
        '친구와 마음을 나누고 온·오프라인 관계의 예절을 지키며 건강한 또래 관계를 유지하고 있어요.',
      watchInterpretation:
        '또래의 시선이나 단톡방 분위기에 신경을 많이 쓰는 시기예요. 건강한 친구 관계의 기준을 함께 이야기해 보면 좋아요.',
      supportInterpretation:
        '또래 관계에서의 긴장이나 소외 불안이 커 보여요. 아이의 자존감을 지켜 주면서 학교 상담실이나 담임 선생님과 세심하게 연계해 보세요.',
      doSay: '"친구 사이에서 눈치가 보여서 힘들었구나. 진짜 좋은 친구는 네 마음을 편하게 해 주는 사람이야."',
      avoidSay: '"친구들이 다 그러는데 너만 유난 떨면 따돌림 당해."',
      copingSteps: [
        '메신저나 온라인 게임에서의 갈등 상황을 비난 없이 듣고 대처 문장을 함께 상의해 보세요.',
        '학교 밖 취미·운동·동아리 등 또 다른 소속감을 느낄 수 있는 안전한 공동체를 열어 주세요.',
        '따돌림이나 사이버 괴롭힘 정황이 보이면 기록을 남기고 즉시 학교·전문 기관과 상의하세요.',
      ],
      recommendedTodo: { text: '친구에게 따뜻한 응원 한마디 건네기', category: 'mind' },
    },
    focus: {
      stableInterpretation:
        '할 일의 순서를 스스로 정하고 어려운 과제도 끝까지 해결하려는 자기 주도력이 돋보여요.',
      watchInterpretation:
        '스마트폰이나 영상 유혹 때문에 시작이 늦어지는 날이 있어요. 공부 전 기기를 다른 방에 두는 환경 설정이 효과적이에요.',
      supportInterpretation:
        '미루기와 수면 부족이 맞물려 집중력이 떨어지고 있어요. 완벽하게 해내려는 압박을 줄이고 핵심 할 일 3가지만 정해 실행해 보세요.',
      doSay: '"오늘 해야 할 것 중에 제일 중요한 3가지만 먼저 골라 볼까? 순서도 네가 정해 봐."',
      avoidSay: '"하루 종일 핸드폰만 보면서 공부할 생각은 있니?"',
      copingSteps: [
        '공부 시간 동안 스마트폰을 거실 충전 거치대에 두는 가족 공동 규칙을 만들어 보세요.',
        '25분 집중 + 5분 휴식(뽀모도로 방식)으로 지루함과 부담을 줄여 주세요.',
        '잠들기 1시간 전에는 화면을 끄고 뇌가 쉴 수 있는 수면 루틴을 지켜 주세요.',
      ],
      recommendedTodo: { text: '스마트폰 내려놓고 25분 집중 공부하기', category: 'study' },
    },
    communication: {
      stableInterpretation:
        '자신의 생각을 조리 있게 표현하고 고민이 있을 때 신뢰하는 사람과 나누는 건강한 소통력을 갖추고 있어요.',
      watchInterpretation:
        '사춘기 문턱에서 프라이버시가 커지며 말이 줄어들 수 있어요. 캐묻기보다 가벼운 일상 대화로 연결을 유지해 주세요.',
      supportInterpretation:
        '대화 회피나 방어적 반응이 잦아지고 있어요. 지적·조언의 비율을 줄이고 아이가 관심 있는 주제를 먼저 들어주는 시간이 필요해요.',
      doSay: '"네 생각이 궁금해서 물어본 거야. 말하기 싫으면 나중에 준비될 때 이야기해 줘도 괜찮아."',
      avoidSay: '"엄마/아빠한테 숨기는 게 뭐야? 말대꾸하지 말고 대답해!"',
      copingSteps: [
        '잔소리 1번을 하기 전에 인정·공감의 말을 3번 먼저 건네는 3:1 대화 비율을 의식해 보세요.',
        '마주 앉아 훈계하기보다 함께 산책하거나 간식을 먹으며 나란히 앉아 이야기하면 훨씬 편해져요.',
        '아이가 의견을 말할 때 중간에 끊지 않고 끝까지 들은 뒤 "그렇게 생각했구나"로 요약해 주세요.',
      ],
      recommendedTodo: { text: '가족과 10분 동안 관심 있는 주제 이야기하기', category: 'play' },
    },
    autonomy: {
      stableInterpretation:
        '스스로 세운 약속과 시간 관리를 책임감 있게 이끌어 가는 자율성이 탄탄하게 자라고 있어요.',
      watchInterpretation:
        '규칙을 지키고 싶지만 스스로 통제하기 어려운 순간이 있어요. 실패했을 때 벌보다 다음 전략을 함께 수정하는 접근이 좋아요.',
      supportInterpretation:
        '규칙에 대한 반발이나 회피가 커지고 있어요. 어른의 통제를 조금 줄이고 아이가 직접 규칙 설계에 참여할 때 책임감이 살아납니다.',
      doSay: '"이번 주 계획이 조금 벅찼던 것 같아. 네가 지킬 수 있는 현실적인 약속으로 같이 다시 짜볼까?"',
      avoidSay: '"네가 알아서 한다더니 또 못 지켰잖아! 이제부터 내가 다 관리할 거야."',
      copingSteps: [
        '생활 규칙을 정할 때 이유를 투명하게 설명하고 아이의 수정 제안을 한 가지 이상 반영하세요.',
        '용돈·시간 관리에서 작은 실수를 하더라도 스스로 만회할 기회를 주어야 진짜 책임감이 자랍니다.',
        '주간 회고 시간을 5분만 가져 잘된 점 2가지와 바꿀 점 1가지를 스스로 적게 해 보세요.',
      ],
      recommendedTodo: { text: '내일 시간표와 할 일 3가지 직접 계획하기', category: 'habit' },
    },
  },

  teen: {
    emotion: {
      stableInterpretation:
        '청소년기의 다양한 압박 속에서도 나만의 회복 방법과 긍정적인 자기 인식을 비교적 잘 지키고 있어요.',
      watchInterpretation:
        '학업과 미래 고민으로 마음이 지칠 때가 있어요. 완벽해야 한다는 부담을 내려놓고 작은 휴식 루틴을 의식적으로 챙겨야 해요.',
      supportInterpretation:
        '우울감·불안·수면 저하가 길어지며 마음이 많이 소진되어 있어요. 의지 문제로 여기지 말고 전문 상담이나 정신건강의학과 점검을 따뜻하게 권해 주세요.',
      doSay: '"요즘 많이 버거웠지. 잘 버티려고 애쓴 것만으로도 충분해. 혼자 감당하지 말고 같이 도움을 찾아보자."',
      avoidSay: '"다들 힘들어, 네가 의지가 약해서 그래. 공부할 시간에 딴생각하지 마."',
      copingSteps: [
        '감정 상태를 1~10점으로 매일 체크해 7점 이상 힘든 날이 2주 넘게 이어지면 바로 전문가 도움을 연결해요.',
        '산책 15분, 좋아하는 음악 듣기, 따뜻한 샤워처럼 5~15분짜리 즉각 회복 리스트를 정해 두세요.',
        '수면 부족은 우울과 불안을 2배 이상 키우므로 최소 7시간 이상의 수면 확보를 최우선으로 두세요.',
      ],
      recommendedTodo: { text: '15분 산책하거나 좋아하는 음악 들으며 쉬기', category: 'play' },
    },
    social: {
      stableInterpretation:
        '신뢰할 수 있는 또래와 건강한 경계를 유지하며 서로 존중하는 관계를 맺고 있어요.',
      watchInterpretation:
        '관계 피로나 갈등으로 마음이 쓰이는 순간이 있어요. 모든 사람에게 맞추지 않아도 괜찮다는 건강한 경계 연습이 도움이 돼요.',
      supportInterpretation:
        '관계에서의 고립감이나 위축이 깊어지고 있어요. 억지로 어울리게 하기보다 안전한 1:1 대화 창구와 전문 상담 지원을 먼저 열어 주세요.',
      doSay: '"사람 관계가 제일 어렵고 에너지가 많이 들지. 불편한 건 거절해도 괜찮고, 네 속도로 가도 돼."',
      avoidSay: '"방에만 틀어박혀 있지 말고 친구들이랑 좀 어울려!"',
      copingSteps: [
        '친구 수보다 마음이 편한 단 한 사람과의 연결, 혹은 관심사 기반의 소규모 모임을 응원해 주세요.',
        '불편한 부탁을 부드럽게 거절하는 문장("지금은 내가 여유가 없어서 어려워")을 미리 익혀 두세요.',
        '학교 폭력, 은둔·고립 징후가 보이면 청소년전화 1388이나 Wee센터에 조기에 도움을 요청하세요.',
      ],
      recommendedTodo: { text: '마음 편한 친구나 가족에게 안부 메시지 보내기', category: 'mind' },
    },
    focus: {
      stableInterpretation:
        '자신만의 계획과 리듬을 세워 과제와 일상을 주도적으로 이끌어 가는 실행력이 안정적이에요.',
      watchInterpretation:
        '해야 할 일이 많을수록 부담 때문에 미루게 되는 경향이 있어요. 시작 문턱을 5분으로 낮추는 전략이 효과적이에요.',
      supportInterpretation:
        '수면 리듬 붕괴나 디지털 과몰입으로 일상 집중력이 크게 흔들리고 있어요. 의지력 탓보다 기상·취침 시간과 환경 설계를 먼저 바로잡아 주세요.',
      doSay: '"다 끝내려고 하면 너무 막막하니까, 오늘 딱 10분만 책 펴고 첫 문제만 같이 보자."',
      avoidSay: '"너 이러다 나중에 뭐가 되려고 그래? 정신 좀 차려!"',
      copingSteps: [
        '할 일이 쌓였을 때는 "5분만 시작하기" 규칙으로 완벽주의로 인한 마비를 깨뜨려 보세요.',
        '취침 시 스마트폰을 침대 밖으로 두고 일반 알람 시계를 쓰는 것만으로 수면 질이 크게 좋아집니다.',
        '일정이 무너졌을 때 자책하며 하루를 통째로 포기하지 말고 다음 1시간부터 다시 리셋하세요.',
      ],
      recommendedTodo: { text: '미뤄 둔 일 중 가장 작은 것 10분만 시작하기', category: 'study' },
    },
    communication: {
      stableInterpretation:
        '가족이나 신뢰하는 주변 사람과 적절한 거리 속에서 생각을 나누고 갈등을 대화로 풀어가는 힘이 있어요.',
      watchInterpretation:
        '마음이 복잡할 때 스스로 닫아 버리는 순간이 있어요. 판단 없이 들어 주는 안전한 대화 경험이 쌓이면 다시 열려요.',
      supportInterpretation:
        '힘든 마음을 혼자 삼키며 고립감을 키우고 있어요. 직접 말하기 어렵다면 짧은 메모나 메신저로 안부를 주고받는 것부터 시작해 보세요.',
      doSay: '"지금 바로 다 말하지 않아도 돼. 해결책 달라고 하기 전까진 그냥 듣기만 할게."',
      avoidSay: '"내가 다 너 잘되라고 하는 말인데 왜 듣지도 않고 문 닫고 들어가!"',
      copingSteps: [
        '조언·훈계·평가 없이 오직 "그랬구나, 많이 힘들었겠네"만 말하는 경청의 시간을 가져 보세요.',
        '말로 꺼내기 어색할 때는 짧은 문자나 카톡으로 "오늘 수고했어" 같은 부담 없는 응원을 남겨 주세요.',
        '가족과 대화가 어렵다면 학교 상담교사나 청소년상담복지센터(1388)처럼 중립적인 어른의 도움을 활용하세요.',
      ],
      recommendedTodo: { text: '오늘 내 마음 상태를 단어 세 개로 적어 보기', category: 'mind' },
    },
    autonomy: {
      stableInterpretation:
        '자신의 선택을 숙고하고 관심 분야를 탐색하며 건강한 독립심을 키워가고 있어요.',
      watchInterpretation:
        '주변의 기대와 내 바람 사이에서 방향을 잡기 어려워할 때가 있어요. 작은 선택부터 스스로 결정해 보는 경험이 중요해요.',
      supportInterpretation:
        '무기력감이나 과도한 압박으로 스스로 결정하기를 두려워하고 있어요. 거창한 진로 압박을 내려놓고 오늘 내가 고르는 작은 성취부터 회복해요.',
      doSay: '"아직 미래가 선명하지 않아도 괜찮아. 이번 주에 네가 해보고 싶은 작은 것 한 가지만 골라 볼래?"',
      avoidSay: '"이제 몇 살인데 아직도 꿈도 없고 계획도 없니?"',
      copingSteps: [
        '진로·성적 같은 큰 주제 대신 주말 일정, 방 꾸미기, 취미 선택처럼 작은 자율성부터 존중해 주세요.',
        '실패해도 안전하게 돌아올 수 있다는 신뢰를 보여 줄 때 청소년은 스스로 도전할 용기를 냅니다.',
        '하루에 단 1개라도 "내가 선택해서 끝낸 일"을 체크하며 자기 효능감을 회복해 보세요.',
      ],
      recommendedTodo: { text: '내가 좋아하는 관심사 15분 동안 자유롭게 탐색하기', category: 'play' },
    },
  },
};

function getLevelFromPercent(percent: number): { level: DomainLevel; label: string } {
  if (percent >= 72) {
    return { level: 'stable', label: '안정 발달' };
  }
  if (percent >= 48) {
    return { level: 'watch', label: '관심·지원 권장' };
  }
  return { level: 'support', label: '집중 돌봄·상담 고려' };
}

export function evaluateAssessment(params: {
  ageGroup: AgeGroupId;
  relation: RelationType;
  childName: string;
  memo: string;
  answers: Record<string, number>;
}): AssessmentReport {
  const { ageGroup, relation, childName, memo, answers } = params;
  const displayName =
    childName.trim() ||
    (relation === 'self' ? '나' : relation === 'acquaintance' ? '지인의 아이' : '우리 아이');

  const ageQuestions = ASSESSMENT_QUESTIONS.filter((q) => q.ageGroup === ageGroup);
  const ageMeta = AGE_GROUPS.find((a) => a.id === ageGroup)!;

  const domainSummaries: DomainScoreSummary[] = DOMAINS.map((domainMeta) => {
    const qs = ageQuestions.filter((q) => q.domain === domainMeta.id);
    let totalPoints = 0;
    const maxPoints = qs.length * 3; // normalized 0..3 per item

    qs.forEach((q) => {
      const raw = answers[q.id] ?? 3; // 1..4
      const normalized = q.positiveIndicator ? raw - 1 : 4 - raw; // 0..3
      totalPoints += normalized;
    });

    const scorePercent = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 75;
    const { level, label } = getLevelFromPercent(scorePercent);
    const playbook = DOMAIN_PLAYBOOK[ageGroup][domainMeta.id];

    const interpretation =
      level === 'stable'
        ? playbook.stableInterpretation
        : level === 'watch'
          ? playbook.watchInterpretation
          : playbook.supportInterpretation;

    return {
      domain: domainMeta.id,
      label: domainMeta.label,
      scorePercent,
      level,
      levelLabel: label,
      interpretation,
      doSay: playbook.doSay,
      avoidSay: playbook.avoidSay,
      copingSteps: playbook.copingSteps,
      recommendedTodo: playbook.recommendedTodo,
    };
  });

  const overallPercent = Math.round(
    domainSummaries.reduce((acc, d) => acc + d.scorePercent, 0) / domainSummaries.length
  );
  const overallStatus = getLevelFromPercent(overallPercent);

  const sortedByScore = [...domainSummaries].sort((a, b) => b.scorePercent - a.scorePercent);
  const strengths = sortedByScore
    .filter((d) => d.scorePercent >= 70)
    .slice(0, 2)
    .map((d) => `${d.label} (${d.scorePercent}점)`);
  if (strengths.length === 0) {
    strengths.push(`${sortedByScore[0].label} (${sortedByScore[0].scorePercent}점)`);
  }

  const lowestDomains = [...domainSummaries].sort((a, b) => a.scorePercent - b.scorePercent);
  const priorityDomains = lowestDomains.filter((d) => d.level !== 'stable').slice(0, 2);
  const growthTargets = priorityDomains.length > 0 ? priorityDomains : lowestDomains.slice(0, 2);
  const growthAreas = growthTargets.map((d) => `${d.label} (${d.levelLabel})`);

  const relationContext =
    relation === 'acquaintance'
      ? `지인의 아이(${displayName})를 따뜻하게 관찰해 주신 점만으로도 큰 힘이 됩니다. 다만 보호자에게 조언을 건넬 때는 평가나 진단처럼 들리지 않도록 "요즘 이런 모습이 보여서 마음이 쓰이더라, 함께 도와줄 일이 있을까?"처럼 공감과 지지 중심으로 나누어 주세요.`
      : relation === 'self'
        ? `${displayName} 스스로 자신의 마음과 생활 습관을 돌아본 것 자체가 매우 성숙한 첫걸음입니다. 부족해 보이는 점은 고쳐야 할 결점이 아니라 지금 연습하고 있는 성장 영역으로 바라봐 주세요.`
        : `${displayName}의 일상 행동을 세심하게 살펴본 결과, ${ageMeta.label}(${ageMeta.ageRange}) 발달 흐름 속에서 잘 자라고 있는 강점과 조금 더 따뜻한 지지가 필요한 지점이 함께 보입니다.`;

  const overallSummary =
    overallStatus.level === 'stable'
      ? `${relationContext} 전반적으로 ${ageMeta.label}에 기대되는 행동·정서 조절이 안정적으로 이루어지고 있어요. 강점 영역인 ${strengths.join(', ')}을 자주 인정해 주면서 ${growthTargets[0].label}을 가볍게 다져 가면 더욱 건강하게 성장할 수 있습니다.`
      : overallStatus.level === 'watch'
        ? `${relationContext} 전반적인 발달 잠재력은 충분하지만, 특히 ${growthTargets.map((g) => g.label).join('과 ')} 영역에서 일상적인 도움과 환경 조정이 필요한 신호가 관찰됩니다. 앞으로 2~4주간 작은 성공 경험을 늘리는 실천 루틴을 적용해 보세요.`
        : `${relationContext} 현재 ${growthTargets.map((g) => g.label).join(', ')} 영역에서 아이가 스스로 감당하기 버거운 신호가 반복되고 있어요. 혼자 해결하려 애쓰기보다 가정 내 대응 부담을 낮추고, 발달·심리 전문가와 함께 원인을 정확히 살펴보는 것을 적극 권장합니다.`;

  const immediateResponsePlan = [
    `가장 먼저 필요한 대응 (${growthTargets[0].label}): ${growthTargets[0].doSay}`,
    `감정이나 문제 행동이 나타난 직후에는 훈계·비교를 잠시 멈추고, 아이가 안전하다고 느낄 수 있도록 차분한 톤으로 핵심 요청 한 가지만 전달하세요.`,
    memo.trim()
      ? `남겨 주신 관찰 메모("${memo.trim()}")와 관련해, 해당 행동이 주로 언제(피곤할 때, 전환 시점, 특정 과제 앞) 반복되는지 1주일간 짧게 기록해 보면 원인이 훨씬 선명해집니다.`
      : `행동이 반복되는 시간대(등교 전, 숙제 시간, 잠들기 전)를 1주일만 살펴보면 아이가 어디서 가장 에너지를 많이 쓰는지 찾을 수 있습니다.`,
  ];

  const longTermCopingPlan = [
    ...growthTargets[0].copingSteps.slice(0, 2),
    ...(growthTargets[1] ? [growthTargets[1].copingSteps[0]] : []),
    `${ageMeta.expertFocus}`,
  ];

  const hasSupportLevel = domainSummaries.some((d) => d.level === 'support');

  const expertConclusion = hasSupportLevel
    ? `결론적으로, 지금 보이는 행동은 아이가 '말을 안 들어서'가 아니라 현재 발달 단계에서 스스로 조절하기 어려운 신호를 보내고 있는 것입니다. 오늘부터 가장 부담이 큰 ${growthTargets[0].label} 한 가지에만 집중해 2주간 일관된 대응을 시도해 보시고, 아이의 불편감이나 일상 어려움이 계속된다면 주저하지 말고 전문 기관의 객관적인 평가를 받아 보시길 권합니다.`
    : `결론적으로, ${displayName}은(는) ${ageMeta.label}의 자연스러운 성장 과정 안에 있습니다. 완벽함을 목표로 삼기보다 ${strengths[0]} 같은 강점을 자주 칭찬해 자존감의 뿌리를 튼튼히 하면서, ${growthTargets[0].label}을 돕는 작은 하루 습관을 '오늘의 할 일'로 즐겁게 이어 가 보세요.`;

  const consultationGuidance = hasSupportLevel
    ? '전문가 상담 권장 시점: 아래 영역의 어려움이 4주 이상 지속되거나 가정·학교 생활 및 수면에 뚜렷한 지장을 준다면, 소아청소년정신건강의학과, 지역 육아종합지원센터(유아), 학교 Wee클래스/Wee센터(초·중·고), 청소년상담복지센터(국번 없이 1388)에서 무료 또는 전문 초기 상담을 받아 보실 수 있습니다.'
    : '참고 안내: 본 체크리스트는 아동·청소년의 행동을 따뜻하게 이해하고 실천 방향을 돕기 위한 참고 가이드이며 의학적 진단을 대신하지 않습니다. 염려가 커지거나 급격한 변화가 보일 때는 언제든 학교 상담실(Wee클래스)이나 청소년전화 1388 등 전문 기관의 도움을 받아 보세요.';

  const recommendedTodos = growthTargets.map((target) => ({
    text: target.recommendedTodo.text,
    category: target.recommendedTodo.category,
    reason: `${target.label}을(를) 돕는 부드러운 하루 습관`,
  }));

  // Add one strength-reinforcing fun habit
  const bonusTodo: { text: string; category: TodoCategory; reason: string } =
    ageGroup === 'toddler'
      ? {
          text: '잠들기 전 오늘 잘한 일 1가지 칭찬받기',
          category: 'play',
          reason: '자존감과 정서적 안정감을 채우는 마무리 루틴',
        }
      : ageGroup === 'teen'
        ? {
            text: '잠들기 30분 전 스마트폰 멀리 두고 눈 쉬기',
            category: 'habit',
            reason: '뇌 회복과 다음 날 감정·집중력을 지키는 기초 습관',
          }
        : {
            text: '오늘 할 일 다 끝내고 좋아하는 놀이 15분 즐기기',
            category: 'play',
            reason: '성취감과 건강한 휴식을 연결하는 긍정 보상 루틴',
          };

  return {
    id: `rep_${Date.now()}`,
    createdAt: new Date().toISOString(),
    childName: displayName,
    ageGroup,
    relation,
    memo: memo.trim(),
    overallPercent,
    overallLevel: overallStatus.level,
    overallLevelLabel: overallStatus.label,
    overallSummary,
    strengths,
    growthAreas,
    domains: domainSummaries,
    immediateResponsePlan,
    longTermCopingPlan,
    expertConclusion,
    consultationGuidance,
    recommendedTodos: [...recommendedTodos, bonusTodo],
  };
}

export const EXPERT_SITUATION_GUIDES: ExpertSituationGuide[] = [
  {
    id: 'guide_toddler_tantrum',
    ageGroup: 'toddler',
    domain: 'emotion',
    title: '뜻대로 안 되면 바닥에 드러눕고 심하게 떼쓸 때',
    situationSignal: '장난감을 사주지 않거나 놀이를 멈춰야 할 때 울고 소리를 지르며 멈추지 않음',
    interpretation:
      '유아의 뇌는 감정(편도체)이 먼저 터지고 이성적 조절(전두엽)이 아직 미성숙한 상태입니다. 떼쓰기는 버릇이 나빠서가 아니라 "내 마음이 너무 커서 감당이 안 돼요"라는 구조 신호에 가깝습니다.',
    immediateResponse: {
      sayThis: '"더 놀고 싶어서 엄청 속상했구나. 울음이 조금 가라앉을 때까지 옆에서 기다려 줄게."',
      avoidThis: '"또 떼쓰면 두고 간다! 착한 어린이는 이렇게 안 울어!"',
      action: '훈육 설명을 멈추고 안전한 공간에서 낮은 목소리로 짧게 공감한 뒤 진정될 때까지 곁을 지킵니다.',
    },
    copingRoutine: [
      '놀이나 외출이 끝나기 5분 전, 1분 전에 미리 타이머로 예고해 전환 충격을 줄여 주세요.',
      '떼를 써서 원하는 것을 얻는 패턴은 피하되, 진정한 뒤에는 반드시 안아 주며 안심시켜 주세요.',
      '평소에 그림책으로 화남·속상함 같은 감정 단어를 자주 연습하면 말로 표현하는 빈도가 늘어납니다.',
    ],
    expertConclusion:
      '감정은 100% 수용하되 행동의 한계("그래도 지금은 집에 갈 시간이야")는 일관되게 지킬 때 아이는 가장 안전하게 조절력을 배웁니다.',
    suggestedTodo: { text: '타이머 울리면 "안녕" 인사하고 정리하기', category: 'habit' },
  },
  {
    id: 'guide_toddler_push',
    ageGroup: 'toddler',
    domain: 'social',
    title: '친구 장난감을 빼앗거나 손이 먼저 나갈 때',
    situationSignal: '놀이터나 유치원에서 원하는 놀잇감을 말없이 낚아채거나 친구를 밀침',
    interpretation:
      '만 3~6세에는 자기중심적 사고가 남아 있어 "빌려달라고 말하기"보다 즉각 행동이 먼저 나올 수 있습니다. 악의보다는 사회적 언어 기술이 아직 덜 익은 상태입니다.',
    immediateResponse: {
      sayThis: '"손은 친구를 아프게 쓰지 않아. 그 자동차가 갖고 싶었지? \'나도 한 번만 빌려줘\' 하고 말해 보자."',
      avoidThis: '"너 왜 자꾸 나쁜 짓 해! 당장 친구한테 사과해!"',
      action: '먼저 손을 부드럽게 잡아 멈추게 하고, 다친 친구를 살핀 뒤 아이에게 쓸 수 있는 정확한 대사를 알려 줍니다.',
    },
    copingRoutine: [
      '강요된 "미안해"보다 "친구가 아파서 울었네, 호~ 해줄까?"처럼 감정을 연결해 주세요.',
      '집에서 인형으로 차례 기다리기와 빌려주기 역할 놀이를 하루 5분 즐겁게 해보세요.',
      '말로 양보하거나 기다린 순간을 놓치지 말고 즉시 구체적으로 칭찬해 주세요.',
    ],
    expertConclusion:
      '야단만 치면 아이는 위축되거나 숨어서 행동합니다. "하지 마" 대신 "이렇게 말해 보자"로 대체 행동을 반복 코칭해 주는 것이 핵심입니다.',
    suggestedTodo: { text: '놀이할 때 차례 한 번 기다려 보기', category: 'mind' },
  },
  {
    id: 'guide_le_homework',
    ageGroup: 'lower_elem',
    domain: 'focus',
    title: '숙제를 하려고 앉으면 딴짓하고 한 시간씩 늘어질 때',
    situationSignal: '연필을 깎거나 물을 마시러 왔다 갔다 하며 쉬운 숙제도 시작을 못 함',
    interpretation:
      '초등 저학년에게 한꺼번에 쌓인 숙제는 산처럼 크게 느껴져 뇌가 회피 반응을 일으킵니다. 게으름이 아니라 과제 시작(실행 기능)에 필요한 에너지가 부족한 상태일 수 있습니다.',
    immediateResponse: {
      sayThis: '"전체 다 하려니 막막하지? 딱 10분만 타이머 맞추고 1번부터 3번까지만 먼저 끝내 보자!"',
      avoidThis: '"겨우 이거 하는데 한 시간이야? 옆집 친구는 벌써 다 끝냈다더라."',
      action: '숙제량을 눈에 띄게 작게 쪼개고, 첫 문제만 옆에서 함께 읽어 주며 시작의 문턱을 낮춰 줍니다.',
    },
    copingRoutine: [
      '매일 같은 시간(예: 간식 후 20분)에 10분 집중 + 5분 휴식 리듬을 고정해 보세요.',
      '아이가 직접 오늘의 할 일에 체크하며 줄을 긋는 시각적 성취감을 제공해 주세요.',
      '다 끝낸 뒤에는 즉시 자유 놀이 시간을 보장해 "빨리 끝내면 좋다"는 경험을 심어 줍니다.',
    ],
    expertConclusion:
      '긴 시간 책상에 붙들어 두는 것보다 "짧게 집중하고 깔끔하게 끝내는 성공 경험"을 매일 쌓는 것이 집중력을 훨씬 빠르게 키웁니다.',
    suggestedTodo: { text: '10분 타이머 맞추고 숙제 첫 쪽 끝내기', category: 'study' },
  },
  {
    id: 'guide_le_lose',
    ageGroup: 'lower_elem',
    domain: 'emotion',
    title: '게임에서 지거나 틀리면 울며 "나는 바보야"라고 포기할 때',
    situationSignal: '사소한 실수나 패배에 크게 좌절하고 연필을 던지거나 아예 안 하겠다고 함',
    interpretation:
      '초등 저학년은 "잘해야 사랑받는다"는 마음이 커지며 완벽주의적 불안이 나타나기 쉽습니다. 실수를 자신의 가치 전체와 동일시하고 있어 마음의 쿠션이 필요합니다.',
    immediateResponse: {
      sayThis: '"이기고 싶어서 열심히 했는데 아깝게 졌네, 진짜 분하겠다. 그래도 끝까지 해본 게 정말 멋졌어."',
      avoidThis: '"게임 하나 졌다고 울어? 그렇게 약해서 어떡해!"',
      action: '승패 자체를 가볍게 넘기려 하지 말고 아쉬운 마음을 먼저 인정한 뒤, 다시 도전한 용기를 짚어 줍니다.',
    },
    copingRoutine: [
      '어른도 일상에서 실수했을 때 "어, 실수했네! 다시 고치면 되지"라고 말하는 모습을 자주 보여 주세요.',
      '결과("100점 맞았네")보다 과정("어려운 문제인데 끝까지 고민했네")을 칭찬하는 습관을 들입니다.',
      '속상할 때 1분간 숨 고르기 후 재도전하는 가족만의 회복 신호를 만들어 보세요.',
    ],
    expertConclusion:
      '건강한 자존감은 늘 이기는 데서 오지 않고, 져도 괜찮고 다시 시도할 수 있다는 안전한 경험에서 자랍니다.',
    suggestedTodo: { text: '실수했을 때 "괜찮아, 다시 해보자!" 말하기', category: 'mind' },
  },
  {
    id: 'guide_ue_screen',
    ageGroup: 'upper_elem',
    domain: 'autonomy',
    title: '스마트폰·게임 시간 약속을 어기고 매번 다툴 때',
    situationSignal: '정해진 시간이 지나도 멈추지 못하거나 몰래 밤늦게 기기를 사용함',
    interpretation:
      '초등 고학년에게 미디어는 단순 오락을 넘어 또래 소통 공간이자 스트레스 해소 창구입니다. 일방적 압수는 반발과 거짓말을 키우고, 스스로 멈추는 근육을 기를 기회를 빼앗습니다.',
    immediateResponse: {
      sayThis: '"지금 하는 판이 중요해서 멈추기 아쉽지? 이번 주 규칙을 네가 지킬 수 있는 방식으로 같이 다시 정해 보자."',
      avoidThis: '"거짓말까지 해? 당장 내놔, 이번 달 내내 금지야!"',
      action: '감정적 실랑이를 멈추고 차분한 시간에 아이와 함께 사용 시간·충전 위치·예외 규칙을 문서로 합의합니다.',
    },
    copingRoutine: [
      '밤 9시 이후에는 부모와 아이 모두 거실 충전대에 기기를 두는 "가족 공통 규칙"을 적용하세요.',
      '화면 시간을 줄이는 대신 아이가 즐길 수 있는 오프라인 취미·운동·친구 만남을 함께 채워 주세요.',
      '약속을 지킨 날에는 신뢰를 표현하며 주말 선택권 같은 긍정 피드백을 줍니다.',
    ],
    expertConclusion:
      '미디어 조절의 목표는 통제가 아니라 "자기 조절력"입니다. 아이가 규칙 설계의 주체가 될 때 비로소 책임감이 작동합니다.',
    suggestedTodo: { text: '약속한 시간에 스스로 스마트폰 거실에 두기', category: 'habit' },
  },
  {
    id: 'guide_ue_peer',
    ageGroup: 'upper_elem',
    domain: 'social',
    title: '단짝 친구 문제나 단톡방 눈치 때문에 힘들어할 때',
    situationSignal: '친구의 말 한마디에 크게 위축되거나 메신저 답장이 늦으면 불안해함',
    interpretation:
      '초등 고학년은 또래 소속감이 자아존중감과 강하게 연결되는 시기입니다. 작은 오해나 무리 재편이 아이에게는 세상 전체가 흔들리는 것처럼 크게 느껴질 수 있습니다.',
    immediateResponse: {
      sayThis: '"친구가 답장을 안 해서 많이 신경 쓰였겠다. 네가 잘못해서가 아닐 수도 있으니 마음 놓이게 같이 이야기해 볼까?"',
      avoidThis: '"그런 애랑 뭐 하러 놀아? 신경 쓰지 말고 공부나 해."',
      action: '친구를 섣불리 비난하거나 문제를 축소하지 말고, 아이가 느끼는 서운함과 불안을 있는 그대로 들어 줍니다.',
    },
    copingRoutine: [
      '디지털 메시지는 표정이 없어 오해가 생기기 쉬우므로 중요한 이야기는 직접 만나서 나누도록 안내해요.',
      '학교 외 운동·미술·독서 등 다른 영역에서도 긍정적 관계를 경험할 수 있게 시야를 넓혀 주세요.',
      '지속적인 배제나 괴롭힘이 의심되면 화면 기록을 보존하고 담임 선생님과 신속히 상의합니다.',
    ],
    expertConclusion:
      '부모가 내 편에서 조용히 들어 준다는 확신이 있을 때, 아이는 또래 관계의 흔들림 속에서도 자신을 잃지 않습니다.',
    suggestedTodo: { text: '잠들기 전 내 장점 한 가지 떠올리기', category: 'mind' },
  },
  {
    id: 'guide_teen_silence',
    ageGroup: 'teen',
    domain: 'communication',
    title: '방문을 닫고 대화를 피하며 "몰라", "됐어"만 반복할 때',
    situationSignal: '질문을 건네면 짧게 답하고 방으로 들어가 버리며 속마음을 나누지 않음',
    interpretation:
      '청소년기의 거리 두기는 독립을 준비하는 자연스러운 발달 과정인 동시에, "말해도 혼나거나 잔소리만 들을 것 같다"는 방어 신호일 수 있습니다.',
    immediateResponse: {
      sayThis: '"지금 이야기하기 피곤하면 나중에 해도 괜찮아. 네가 원할 때 언제든 듣기만 할 준비 되어 있어."',
      avoidThis: '"부모한테 말투가 그게 뭐야! 도대체 무슨 생각을 하고 사는지 말을 해 봐!"',
      action: '문 앞에서 추궁하지 않고 프라이버시를 존중하며, 부담 없는 짧은 응원으로 대화의 문만 열어 둡니다.',
    },
    copingRoutine: [
      '공부·성적 질문을 일주일간 멈추고 아이가 좋아하는 음악·영상·음식 이야기에 호기심을 보여 주세요.',
      '직접 대화가 어색하면 간식 옆에 짧은 포스트잇이나 따뜻한 카톡 한 줄로 마음을 전해 보세요.',
      '아이가 드물게 말을 꺼냈을 때 조언을 참아내고 끝까지 경청하면 다음 대화의 문이 열립니다.',
    ],
    expertConclusion:
      '청소년과의 대화는 "말하게 만드는 기술"이 아니라 "말해도 안전하다는 신뢰"를 회복하는 데서 시작됩니다.',
    suggestedTodo: { text: '편안한 사람에게 오늘 하루 한 문장 나눠 보기', category: 'mind' },
  },
  {
    id: 'guide_teen_burnout',
    ageGroup: 'teen',
    domain: 'emotion',
    title: '무기력하고 밤낮이 바뀌며 아무것도 하기 싫어할 때',
    situationSignal: '평소 좋아하던 일에도 흥미를 잃고 피곤해하며 과제와 등교를 버거워함',
    interpretation:
      '지속적인 무기력과 수면 변화는 나태함이 아니라 정서적 소진(번아웃)이나 청소년 우울·불안의 핵심 신호일 수 있습니다. 다그칠수록 자책감만 깊어집니다.',
    immediateResponse: {
      sayThis: '"요즘 아무것도 손에 안 잡힐 만큼 에너지가 많이 바닥났구나. 억지로 애쓰지 말고 오늘은 몸부터 좀 쉬게 하자."',
      avoidThis: '"다들 열심히 사는데 너만 왜 이렇게 의욕이 없어? 정신 차려!"',
      action: '성적·일정 압박을 잠시 내려놓고 식사·수면·햇빛 쬐기 같은 가장 기본적인 생체 리듬 회복부터 함께 돕습니다.',
    },
    copingRoutine: [
      '하루 목표를 단 하나(예: 창문 열고 10분 걷기, 샤워하기)로 낮춰 작은 성공감을 되살려 주세요.',
      '이러한 상태가 2주 이상 이어지거나 자해·극단적 표현이 스치면 즉시 전문 기관의 도움을 연결합니다.',
      '청소년전화 1388(24시간 무료), 학교 Wee클래스, 소아청소년정신건강의학과 상담을 적극 활용해 보세요.',
    ],
    expertConclusion:
      '무기력은 의지로 밀어붙여 해결되지 않습니다. 따뜻한 회복의 쉼표와 전문가의 객관적 돌봄이 가장 빠르고 안전한 길입니다.',
    suggestedTodo: { text: '햇빛 받으며 10분 천천히 걸어 보기', category: 'play' },
  },
];
