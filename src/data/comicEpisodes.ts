import { TodoCategory } from '../types';

export type BoraMood = 'cheerful' | 'thinking' | 'proud';

export const BORA_PORTRAITS: Record<BoraMood, string> = {
  cheerful: '/src/assets/images/bora_cheerful_1797505502476.jpg',
  thinking: '/src/assets/images/bora_thinking_1797505501687.jpg',
  proud: '/src/assets/images/bora_proud_1797505507045.jpg',
};

export interface ComicChoice {
  id: string;
  label: string;
  userBubble: string;
  boraMood: BoraMood;
  boraReply: string;
  sfx: string;
  insightTag: string;
  nextStepId?: string;
}

export interface ComicStep {
  id: string;
  sceneCaption: string;
  boraMood: BoraMood;
  boraLine: string;
  sfx: string;
  choices: ComicChoice[];
}

export interface ComicEpisode {
  id: string;
  episodeNumber: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  coverMood: BoraMood;
  steps: ComicStep[];
  ending: {
    boraMood: BoraMood;
    boraClosing: string;
    expertNote: string;
    suggestedTodo: {
      text: string;
      category: TodoCategory;
    };
  };
}

export const COMIC_EPISODES: ComicEpisode[] = [
  {
    id: 'ep_puberty_door',
    episodeNumber: 'EP.01',
    stageLabel: '사춘기 · 부모님과 대화',
    title: '방문 쾅 닫았는데… 사실 내 마음도 콩콩 흔들려',
    subtitle: '짜증 섞인 말 뒤에 숨은 13세 사춘기의 진짜 속마음을 만화로 풀어 봐요',
    coverMood: 'thinking',
    steps: [
      {
        id: 's1',
        sceneCaption: '장면 1 · 학교 끝나고 돌아온 저녁, 괜히 마음이 예민한 날',
        boraMood: 'thinking',
        boraLine:
          '안녕! 난 열세 살 보라야. 있잖아… 오늘 학교에서 친구랑 살짝 어색하고 숙제도 많아서 머리가 복잡했는데, 엄마가 "손 씻고 숙제부터 해" 하시니까 나도 모르게 "알아서 한다고!" 소리 지르고 방문을 쾅 닫아 버렸어….',
        sfx: '쿵— 쾅!',
        choices: [
          {
            id: 'c1_warm',
            label: '따뜻하게 말 걸어 보기 (부모님 시선)',
            userBubble:
              '"보라야, 오늘 밖에서 많이 피곤했구나? 기분 좀 가라앉을 때까지 20분 쉬었다가 밥 먹자."',
            boraMood: 'cheerful',
            boraReply:
              '우와… 그렇게 말해 주시면 문 뒤에 서 있던 내 마음이 사르르 녹아 내려! 혼날 줄 알고 잔뜩 가시를 세우고 있었는데, 먼저 기다려 주시니까 "아까 소리 질러서 죄송해요" 하고 말할 용기가 생겨!',
            sfx: '사르르~',
            insightTag: '감정 식힐 시간 20분 주기 성공',
            nextStepId: 's2',
          },
          {
            id: 'c1_strict',
            label: '바로 혼내 보면 어떻게 될까? (비교해 보기)',
            userBubble:
              '"어디서 방문을 쾅 닫아! 당장 문 열고 나와서 버릇부터 고쳐!"',
            boraMood: 'thinking',
            boraReply:
              '으앙… 사실 나도 잘못한 거 알고 속으로 후회하고 있었는데, 큰 소리가 들리면 뇌가 갑자기 방어 모드로 바뀌어서 "엄마는 내 마음도 모르면서!" 하고 더 뾰족한 말이 튀어나와 버려….',
            sfx: '삐죽삐죽…',
            insightTag: '감정이 뜨거울 땐 훈계가 방어벽을 키워요',
            nextStepId: 's2',
          },
        ],
      },
      {
        id: 's2',
        sceneCaption: '장면 2 · 20분 뒤, 마음이 조금 가라앉은 보라의 방 앞',
        boraMood: 'cheerful',
        boraLine:
          '헤헤, 이제 심장 두근거리는 게 좀 가라앉았어! 사실 열세 살쯤 되면 호르몬이랑 뇌가 막 공사 중이라 나도 내 기분이 롤러코스터 같을 때가 많대. 이럴 때 우리가 서로 약속 하나 정해 두면 어떨까?',
        sfx: '반짝!',
        choices: [
          {
            id: 'c2_signal',
            label: '"타임아웃 암호"를 정하자고 제안하기',
            userBubble:
              '"화가 확 올라올 땐 소리 지르는 대신 \'잠깐 타임!\'이라고 외치고 15분 쉬기로 약속할까?"',
            boraMood: 'proud',
            boraReply:
              '완전 좋은 아이디어야! \'잠깐 타임!\' 하면 서로 상처 주는 말 안 하고 숨 고를 수 있잖아. 나도 다음엔 방문 쾅 닫기 전에 꼭 암호 먼저 외쳐 볼게!',
            sfx: '짜잔—★',
            insightTag: '가족만의 감정 멈춤 암호 만들기',
          },
          {
            id: 'c2_walk',
            label: '저녁에 짧게 산책하며 이야기하자고 하기',
            userBubble:
              '"밤에 10분만 같이 걸으면서 오늘 속상했던 일 편하게 들려줄래? 잔소리는 안 할게."',
            boraMood: 'proud',
            boraReply:
              '와아, 마주 앉아서 얘기하는 건 왠지 쑥스러운데, 나란히 걸으면서 말하면 훨씬 편해! 잔소리 금지 약속까지 해 주시니까 진짜 든든해!',
            sfx: '콩콩콩♪',
            insightTag: '나란히 걷는 대화는 사춘기 방어심을 낮춰요',
          },
        ],
      },
    ],
    ending: {
      boraMood: 'proud',
      boraClosing:
        '기억해 줘! 사춘기 아이가 뾰족하게 굴 때는 "미워요"가 아니라 "지금 내 마음이 너무 복잡해서 도움이 필요해요"라는 신호일 때가 많아. 오늘도 서로 한 걸음 더 가까워졌지?',
      expertNote:
        '전문가 포인트: 갈등이 폭발한 직후 15~20분의 냉각 시간을 두면 편도체 흥분이 가라앉아, 훈계 대신 진심 어린 사과와 규칙 합의가 가능해집니다.',
      suggestedTodo: {
        text: '화날 때 "잠깐 타임!" 외치고 10초 숨 고르기',
        category: 'mind',
      },
    },
  },
  {
    id: 'ep_middle_phone',
    episodeNumber: 'EP.02',
    stageLabel: '중학교 · 스마트폰 & 미루기',
    title: '숙제해야 하는데 손이 자꾸 폰으로 가요!',
    subtitle: '중학교 공부 부담과 스마트폰 유혹을 보라와 귀엽게 이겨 내는 법',
    coverMood: 'cheerful',
    steps: [
      {
        id: 'm1',
        sceneCaption: '장면 1 · 책상 위 수학 문제집 옆에서 반짝이는 스마트폰',
        boraMood: 'thinking',
        boraLine:
          '휴우… 중학교 오니까 과목도 많아지고 수행평가도 생겨서 책 펴기가 너무 무거워! 그래서 "딱 5분만 쇼츠 보고 시작해야지~" 했는데 정신 차려 보니 벌써 1시간이 지나 버렸어. 나 진짜 의지가 약한 걸까?',
        sfx: '띠링! 띠링!',
        choices: [
          {
            id: 'm1_empathy',
            label: '뇌의 특성이라고 안심시켜 주기',
            userBubble:
              '"의지가 약해서가 아니야! 숙제가 커 보이면 뇌가 도망치고 싶어서 폰을 찾는 거래. 딱 5분만 같이 시작해 볼까?"',
            boraMood: 'cheerful',
            boraReply:
              '어?! 진짜 내 의지 탓만이 아니었구나! 다 끝내야 한다고 생각하면 숨이 턱 막히는데, "딱 5분만 1문제 풀기"라고 하니까 왠지 지금 당장 연필 잡을 수 있을 것 같아!',
            sfx: '반짝반짝',
            insightTag: '시작 문턱을 5분으로 낮추는 전략',
            nextStepId: 'm2',
          },
          {
            id: 'm1_env',
            label: '스마트폰을 잠시 다른 방에 두자고 제안하기',
            userBubble:
              '"폰이 눈앞에 있으면 어른도 못 참아! 공부하는 25분 동안만 거실 충전기에 잠깐 재워 두자."',
            boraMood: 'cheerful',
            boraReply:
              '히히, "폰 잠깐 재워 두기"라니 표현이 너무 귀엽다! 강제로 뺏기는 기분이 아니라 내가 직접 25분만 쉬게 해 주는 거니까 훨씬 덜 억울해!',
            sfx: '쏙—!',
            insightTag: '억압 대신 환경 설계로 집중력 보호',
            nextStepId: 'm2',
          },
        ],
      },
      {
        id: 'm2',
        sceneCaption: '장면 2 · 타이머 10분 만에 첫 쪽을 끝낸 보라',
        boraMood: 'proud',
        boraLine:
          '와아!! 진짜 신기해! 첫 문제만 겨우 풀었는데 어느새 한 쪽을 다 끝냈어! 오늘의 할 일 표에 쫙— 줄 그으니까 기분이 엄청 상쾌한데? 이제 남은 시간은 어떻게 보낼까?',
        sfx: '샤샤샥—✓',
        choices: [
          {
            id: 'm2_reward',
            label: '5분 스트레칭 후 좋아하는 음악 1곡 듣기',
            userBubble:
              '"잘했어 보라야! 이제 5분간 기지개 켜고 좋아하는 노래 한 곡 들으면서 뇌 쉬게 해 주자."',
            boraMood: 'proud',
            boraReply:
              '좋아좋아! 이렇게 짧게 집중하고 확실히 쉬어 주니까 공부도 덜 지겹고, 밤에 폰 보느라 늦게 자는 일도 줄어들겠다!',
            sfx: '룰루랄라♪',
            insightTag: '작은 성취와 건강한 휴식 연결하기',
          },
          {
            id: 'm2_sleep',
            label: '취침 30분 전 폰 쉬기 약속 세우기',
            userBubble:
              '"오늘 정말 멋졌어. 밤에는 10시 30분에 폰이랑 굿나잇 인사하고 푹 자기로 하자!"',
            boraMood: 'proud',
            boraReply:
              '응! 잠을 푹 자야 다음 날 학교에서도 덜 예민하고 기억력도 좋아진대. 나도 오늘 밤엔 폰한테 "잘 자~" 하고 일찍 누워 볼래!',
            sfx: '굿나잇★',
            insightTag: '수면 리듬이 감정과 집중력의 뿌리예요',
          },
        ],
      },
    ],
    ending: {
      boraMood: 'proud',
      boraClosing:
        '미루기는 게으름이 아니라 "잘하고 싶은데 막막해서 생기는 멈춤"이래! 오늘도 거창한 계획 대신 딱 10분짜리 작은 할 일부터 콩콩 시작해 보자, 파이팅!',
      expertNote:
        '전문가 포인트: 스마트폰을 일방적으로 압수하면 반발심이 커집니다. 25분 거실 충전·5분 시작 규칙처럼 아이가 스스로 통제감을 느끼는 환경 설계가 가장 오래갑니다.',
      suggestedTodo: {
        text: '스마트폰 거실에 두고 15분만 먼저 집중해 보기',
        category: 'study',
      },
    },
  },
  {
    id: 'ep_exam_csat',
    episodeNumber: 'EP.03',
    stageLabel: '고등학교 · 수능 & 시험 불안',
    title: '시험 망칠까 봐 심장이 콩닥콩닥해요',
    subtitle: '중·고등 시험과 수능 압박으로 지친 마음을 다독이는 보라의 응원 만화',
    coverMood: 'thinking',
    steps: [
      {
        id: 'e1',
        sceneCaption: '장면 1 · 시험 일주일 전 밤, 책상 앞에서 한숨 쉬는 시간',
        boraMood: 'thinking',
        boraLine:
          '언니·오빠, 그리고 친구들아… 시험이나 수능이 가까워지면 "이번에 못 보면 어쩌지?", "부모님 실망하시면 어떡해?" 하는 생각 때문에 밤에 잠도 안 오고 가슴이 답답하지? 지금 기분이 어때?',
        sfx: '두근… 두근…',
        choices: [
          {
            id: 'e1_scared',
            label: '"실수할까 봐 너무 떨리고 머리가 하얘져요"',
            userBubble:
              '"열심히 준비했는데 막상 시험지 받으면 다 까먹고 망칠까 봐 너무 불안해."',
            boraMood: 'cheerful',
            boraReply:
              '그렇게 떨린다는 건 네가 지금까지 정말 성실하게 소중히 준비해 왔다는 증거야! 긴장이 올라올 땐 억지로 "떨지 마!" 하기보다, 나랑 같이 4초 들이마시고 4초 천천히 내쉬어 볼래? 후우—!',
            sfx: '후우— 릴랙스',
            insightTag: '불안을 없애려 싸우지 말고 호흡으로 낮추기',
            nextStepId: 'e2',
          },
          {
            id: 'e1_tired',
            label: '"다들 나보다 잘하는 것 같아 지치고 무기력해요"',
            userBubble:
              '"남들은 밤새워 공부하는데 나만 뒤처지는 것 같아서 의욕이 뚝 떨어졌어."',
            boraMood: 'cheerful',
            boraReply:
              '남의 겉모습이랑 내 힘든 속마음을 비교하면 누구나 작아질 수밖에 없어! 지금까지 포기 안 하고 버텨 온 것만으로도 정말 대단한 거야. 오늘은 완벽함 대신 딱 70%만 해도 성공이라고 해 주자!',
            sfx: '토닥토닥',
            insightTag: '비교 멈추고 어제의 나와만 비교하기',
            nextStepId: 'e2',
          },
        ],
      },
      {
        id: 'e2',
        sceneCaption: '장면 2 · 시험 전날과 당일을 지키는 보라의 비밀 부적',
        boraMood: 'cheerful',
        boraLine:
          '짜잔! 보라가 준비한 "시험장 마음 부적"이야. 불안한 생각이 슬금슬금 올라올 때 속으로 딱 한 문장만 외워 보자. 어떤 문장이 제일 마음에 와닿아?',
        sfx: '팔랑팔랑✨',
        choices: [
          {
            id: 'e2_one',
            label: '"지금 눈앞의 한 문제에만 집중하자!"',
            userBubble:
              '"전체 점수 걱정 대신 지금 눈앞에 있는 이 한 문제만 차분히 풀면 돼!"',
            boraMood: 'proud',
            boraReply:
              '맞아!! 미래의 점수까지 한꺼번에 끌어안으면 너무 무겁잖아. 지금 이 한 문제만 딱 바라보면 신기하게 머리가 다시 또렷해질 거야!',
            sfx: '초집중! ★',
            insightTag: '지금 여기, 한 문제에 시선 고정하기',
          },
          {
            id: 'e2_worth',
            label: '"시험 하루가 내 인생 전부를 정하지 않아!"',
            userBubble:
              '"결과가 어떻든 나는 소중한 사람이고, 다시 나아갈 길은 얼마든지 있어!"',
            boraMood: 'proud',
            boraReply:
              '와아, 진짜 멋지고 단단한 말이야! 점수표 숫자가 절대 너라는 사람의 가치를 대신할 수 없어. 끝까지 완주하는 너를 내가 두 손 번쩍 들고 응원할게!',
            sfx: '짝짝짝! ♡',
            insightTag: '성적과 자기 가치를 분리해 자존감 지키기',
          },
        ],
      },
    ],
    ending: {
      boraMood: 'proud',
      boraClosing:
        '시험 전날 잠이 조금 덜 와도 괜찮대! 눈 감고 편안히 누워만 있어도 뇌는 충분히 회복된대. 끝나고 나면 맛있는 거 먹고 푹 쉬기, 나랑 꼭 약속해 줘!',
      expertNote:
        '전문가 포인트: 수험생의 불안은 교감신경 과활성에서 비롯됩니다. 시험 전 4-4-4 호흡, 일정한 기상 리듬, 그리고 부모님의 "결과와 상관없이 네 편이야"라는 한마디가 최고의 안정제입니다.',
      suggestedTodo: {
        text: '불안할 때 4-4-4 호흡 3세트 하며 마음 진정하기',
        category: 'mind',
      },
    },
  },
  {
    id: 'ep_peer_chat',
    episodeNumber: 'EP.04',
    stageLabel: '초등 고학년·중등 · 친구 관계',
    title: '단톡방 답장이 늦어서 자꾸 신경 쓰여요',
    subtitle: '또래 눈치와 사소한 오해 때문에 위축된 마음을 귀엽게 풀어 보는 대화',
    coverMood: 'thinking',
    steps: [
      {
        id: 'p1',
        sceneCaption: '장면 1 · 메신저 화면을 몇 번이나 다시 열어 보는 오후',
        boraMood: 'thinking',
        boraLine:
          '음… 있잖아. 내가 친한 친구한테 메시지 보냈는데 읽고 답장이 한참 안 와…. "내가 아까 한 말 때문에 기분 상했나? 나 빼고 다른 애들이랑 노나?" 하고 계속 휴대폰만 보게 돼. 너도 이런 적 있어?',
        sfx: '힐끔… 힐끔…',
        choices: [
          {
            id: 'p1_fact',
            label: '"아직 확인된 사실이 아니니 상상을 멈춰 보자"',
            userBubble:
              '"친구가 학원 가거나 숙제하느라 바쁜 걸 수도 있어! 혼자 나쁜 상상을 키우지 말자."',
            boraMood: 'cheerful',
            boraReply:
              '맞아… 가만 생각해 보니 나도 숙제하거나 밥 먹을 땐 읽고 까먹을 때 많았는데! 글자엔 표정이 없어서 내 걱정이 혼자 소설을 쓰고 있었네, 헤헤.',
            sfx: '아하—!',
            insightTag: '사실과 불안한 추측을 구분하기',
            nextStepId: 'p2',
          },
          {
            id: 'p1_ask',
            label: '"궁금하면 내일 얼굴 보고 가볍게 물어보자"',
            userBubble:
              '"문자로 계속 고민하기보다 내일 학교에서 밝게 인사하면서 자연스럽게 얘기해 봐!"',
            boraMood: 'cheerful',
            boraReply:
              '응! 문자로 구구절절 보내면 오히려 더 어색해질 때가 많더라. 내일 먼저 "안녕!" 하고 웃으면서 인사해 보면 별일 아니었다는 걸 바로 알 수 있겠지?',
            sfx: '방긋✿',
            insightTag: '오해는 메신저보다 직접 대면이 훨씬 부드러워요',
            nextStepId: 'p2',
          },
        ],
      },
      {
        id: 'p2',
        sceneCaption: '장면 2 · 휴대폰을 내려놓고 내 시간을 챙기는 보라',
        boraMood: 'cheerful',
        boraLine:
          '친구 마음에만 온종일 신경 쓰면 내 마음 배터리가 금방 방전돼 버리더라! 친구가 답장할 때까지 기다리는 동안, 나는 내 기분을 좋게 해 주는 어떤 일을 해 볼까?',
        sfx: '충전 중⚡',
        choices: [
          {
            id: 'p2_hobby',
            label: '내가 좋아하는 그림·음악·책으로 시간 보내기',
            userBubble:
              '"잠깐 알림 끄고 내가 좋아하는 노래 듣거나 웹툰 보면서 내 시간부터 즐겨 봐!"',
            boraMood: 'proud',
            boraReply:
              '와, 진짜 좋다! 내 시간을 재밌게 채울 줄 아는 사람이 결국 친구 사이에서도 더 당당하고 편안해지는 것 같아. 나 지금 좋아하는 노래 틀고 스트레칭할래!',
            sfx: '기분 업! ♪',
            insightTag: '나만의 즐거운 시간으로 정서적 자립 키우기',
          },
          {
            id: 'p2_real',
            label: '진짜 좋은 친구의 기준 떠올려 보기',
            userBubble:
              '"진짜 좋은 친구는 눈치 보게 만드는 사람이 아니라, 같이 있을 때 마음이 편한 사람이야."',
            boraMood: 'proud',
            boraReply:
              '우와… 그 말 다이어리에 적어 두고 싶어! 억지로 맞추느라 내가 다치면 안 되잖아. 나를 소중하게 대하는 마음을 먼저 챙길게!',
            sfx: '반짝★',
            insightTag: '건강한 또래 관계의 기준 세우기',
          },
        ],
      },
    ],
    ending: {
      boraMood: 'proud',
      boraClosing:
        '친구 관계가 잠깐 삐걱거려도 네가 부족해서가 아니야! 언제든 속상할 땐 혼자 끙끙 앓지 말고 가족이나 믿는 어른, 그리고 나 보라한테 들러서 마음을 풀어 줘!',
      expertNote:
        '전문가 포인트: 초등 고학년~중학생은 디지털 메신저 반응에 자존감이 크게 흔들립니다. "사실과 추측 나누기"와 오프라인 취미·가족 대화가 또래 불안을 크게 줄여 줍니다.',
      suggestedTodo: {
        text: '잠시 메신저 알림 끄고 내가 좋아하는 취미 15분 즐기기',
        category: 'play',
      },
    },
  },
];
