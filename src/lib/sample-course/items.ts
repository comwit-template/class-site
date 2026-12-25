/**
 * 견본 클래스의 내용. 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:catalog` 가 그대로 DB 로 옮긴다.
 * 사진은 `public/sample/` 에 `{강의 id}-{이름}.webp` 로 두고, 목록에 쓰는 작은 사진은 끝에 `-s` 를 붙인다(docs/photos.md).
 * `id` 는 주소로도 쓰므로 영문 소문자, 숫자, 하이픈만 쓴다. 소개와 차시 자료는 마크다운이다.
 */
import { refundPolicy, refundPolicyLines } from "@/lib/course/refund";

export type SamplePhoto =
  | "cover"
  | "work-1"
  | "work-2"
  | "step-1"
  | "step-2"
  | "step-3"
  | "step-4"
  | "supplies";
export type SampleLesson = {
  title: string;
  minutes: number;
  photo: SamplePhoto;
  /** 유튜브 주소나 영상 파일의 https 주소. 비우면 사진과 안내만 나온다. */
  video?: string;
  /** 맛보기. 신청하지 않아도 볼 수 있다. */
  preview?: boolean;
  content: string;
};
export type SampleCourse = {
  id: string;
  title: string;
  category: string;
  teacher: string;
  level: "beginner" | "intermediate" | "advanced";
  /** 0 이면 무료다. */
  price: number;
  /** 할인가 */
  sale?: number;
  summary: string;
  description: string;
  /** 과정 장면 네 개. 사진은 step-1 부터 차례로 붙는다. */
  scenes: [title: string, text: string][];
  supplies: [name: string, note: string][];
  sections: { title: string; lessons: SampleLesson[] }[];
};

/** 견본 사진의 크기. 이름 끝으로 정한다. */
export const pictureSize = (file: string): [width: number, height: number] =>
  /^cat-/.test(file)
    ? [480, 480]
    : /-(work-1|portrait)$/.test(file)
      ? [960, 1440]
      : [1440, 960];

export const categories = [
  { id: "cooking", name: "요리" },
  { id: "drawing", name: "드로잉" },
  { id: "photo", name: "사진" },
  { id: "knitting", name: "뜨개" },
  { id: "gardening", name: "홈가드닝" },
  { id: "writing", name: "글쓰기" },
];

export const teachers = [
  {
    id: "cook",
    name: "문가온",
    title: "냄비 하나로 차리는 저녁",
    bio: "퇴근하고 불 앞에 오래 서 있기 싫어서 솥밥을 시작했어요.\n\n재료를 씻고, 썰고, 올리는 순서만 몸에 익으면 레시피를 다시 찾아보지 않아도 돼요. 제 수업에서는 계량보다 소리와 냄새를 먼저 알려드려요.",
  },
  {
    id: "draw",
    name: "서이안",
    title: "선 하나부터 그리는 동네 풍경",
    bio: "잘 그린 그림보다 자주 그린 그림을 좋아해요.\n\n지우개를 쓰지 않는 연습부터 해요. 비뚤어진 선이 모여도 우리 동네처럼 보이는 순간이 꼭 오거든요. 그때까지 같은 속도로 옆에서 그릴게요.",
  },
  {
    id: "photo",
    name: "임다솔",
    title: "창가 빛으로 찍는 사진",
    bio: "조명도 큰 카메라도 없이 창문 하나로 찍어요.\n\n같은 자리에 접시를 놓고 아침, 점심, 저녁에 한 장씩 찍어 보면 빛이 보이기 시작해요. 장비를 사기 전에 창가에 먼저 서 보세요.",
  },
  {
    id: "knit",
    name: "백수림",
    title: "처음 잡는 바늘과 실",
    bio: "뜨개는 틀리면 풀면 돼요. 저도 매일 풀어요.\n\n코를 놓쳤을 때 고치는 법을 먼저 알려드려요. 고칠 줄 알면 겁이 없어지고, 겁이 없어지면 목도리 한 장은 금방이에요.",
  },
  {
    id: "plant",
    name: "정해봄",
    title: "작은 창가에서 키우는 초록",
    bio: "식물을 여러 번 떠나보내고 나서야 물 주는 날을 달력에서 지웠어요.\n\n흙을 손가락으로 만져 보는 것, 잎이 처지는 방향을 보는 것. 날짜 대신 식물이 보내는 신호를 읽는 법을 함께 연습해요.",
  },
  {
    id: "write",
    name: "한결",
    title: "하루를 붙잡는 짧은 글",
    bio: "길게 쓰려다 그만둔 일기장이 서랍에 다섯 권 있었어요.\n\n세 줄로 줄이고 나서는 멈추지 않았어요. 멋진 문장을 고르는 법보다 오늘 본 것 하나를 고르는 법을 먼저 이야기해요.",
  },
];

export const courses: SampleCourse[] = [
  {
    id: "pot-rice",
    title: "냄비 하나로 짓는 제철 솥밥",
    category: "cooking",
    teacher: "cook",
    level: "beginner",
    price: 39000,
    summary: "단호박과 버섯을 올려 짓는 한 그릇 저녁",
    description:
      "쌀 씻기부터 뜸 들이기까지 한 냄비에서 끝나요. 단호박버섯밥을 먼저 짓고, 같은 방법으로 재료만 바꿔 네 가지를 더 만들어요.",
    scenes: [
      ["쌀은 세 번만 씻어요", "물이 맑아질 때까지 씻지 않아도 돼요."],
      ["재료는 한입 크기로", "단호박을 같은 크기로 썰어야 고르게 익어요."],
      ["물 위에 살살 올려요", "섞지 않고 그대로 두는 것이 비결이에요."],
      ["뜸 들인 다음 아래에서 위로", "밥알이 눌리지 않게 크게 떠서 섞어요."],
    ],
    supplies: [
      ["뚜껑 있는 두꺼운 냄비", "지름 18~20cm. 무쇠가 아니어도 돼요"],
      ["쌀 1컵", "한 사람이 넉넉히 먹는 양"],
      ["단호박 반 통, 표고버섯 3개", ""],
      ["쪽파 조금", "부추로 바꿔도 좋아요"],
      ["나무 주걱, 계량컵", ""],
    ],
    sections: [
      {
        title: "솥밥의 기본",
        lessons: [
          { title: "냄비와 재료 준비", minutes: 10, photo: "supplies", preview: true, content: "집에 있는 냄비로 시작해요. 바닥이 얇다면 불을 한 단계 낮춰요." },
          { title: "쌀 씻고 불리기", minutes: 12, photo: "step-1", content: "씻은 쌀은 체에 밭쳐 20분 두어요. 물에 담가 두지 않아도 돼요." },
          { title: "불 조절, 소리로 듣기", minutes: 15, photo: "cover", content: "보글보글 소리가 나면 약불로 줄이고 12분, 소리가 잦아들면 불을 꺼요." },
        ],
      },
      {
        title: "단호박버섯밥",
        lessons: [
          { title: "단호박과 버섯 썰기", minutes: 16, photo: "step-2", content: "단호박은 전자레인지에 2분 돌리면 칼이 쉽게 들어가요." },
          { title: "순서대로 올리기", minutes: 14, photo: "step-3", content: "오래 익는 것을 아래에, 향이 나는 것을 위에 놓아요." },
          { title: "뜸 들이고 섞기", minutes: 15, photo: "step-4", content: "불을 끄고 10분 동안 뚜껑을 열지 않아요." },
        ],
      },
      {
        title: "재료 바꿔 짓기",
        lessons: [
          { title: "뿌리채소, 콩나물, 톳", minutes: 16, photo: "work-1", content: "물이 많이 나오는 재료를 넣는 날은 밥물을 두 숟가락 줄여요." },
          { title: "양념장과 한 상 차리기", minutes: 14, photo: "work-2", content: "간장 2, 참기름 1, 깨 1. 쪽파는 먹기 직전에 넣어요." },
        ],
      },
    ],
  },
  {
    id: "first-scarf",
    title: "대바늘로 뜨는 첫 목도리",
    category: "knitting",
    teacher: "knit",
    level: "beginner",
    price: 45000,
    summary: "겉뜨기 하나만 배워서 끝까지 뜨는 목도리",
    description:
      "겉뜨기만 되풀이하면 도톰한 목도리가 돼요. 코를 놓쳤을 때 고치는 법을 먼저 배우니 중간에 멈추지 않아요.",
    scenes: [
      ["스물네 코를 잡아요", "조금 헐렁하게 잡으면 첫 단이 편해요."],
      ["겉뜨기만 되풀이해요", "열 단쯤 지나면 손이 먼저 움직여요."],
      ["펼쳐 놓고 길이를 재요", "목에 두 번 감을 만큼이면 충분해요."],
      ["술을 달아 마무리해요", "남은 실로 묶어서 끝을 가지런히 잘라요."],
    ],
    supplies: [
      ["굵은 모사 3볼", "바늘 8mm에 맞는 굵기"],
      ["대바늘 8mm 한 쌍", "나무 바늘이 덜 미끄러워요"],
      ["가위, 돗바늘", ""],
      ["단수링 2개", "클립으로 대신해도 돼요"],
    ],
    sections: [
      {
        title: "실과 바늘 잡기",
        lessons: [
          { title: "실 고르는 법", minutes: 12, photo: "supplies", preview: true, content: "밝은 색 실이 코가 잘 보여요. 털이 긴 실은 두 번째 작품에 써요." },
          { title: "코잡기", minutes: 18, photo: "step-1", content: "바늘 두 개를 겹쳐 잡으면 코가 조이지 않아요." },
          { title: "겉뜨기", minutes: 20, photo: "step-2", content: "찌르고, 감고, 빼고, 넘기고. 네 박자로 외워요." },
        ],
      },
      {
        title: "길게 뜨기",
        lessons: [
          { title: "놓친 코 고치기", minutes: 20, photo: "cover", content: "일부러 코를 빼고 다시 거는 연습을 해요." },
          { title: "실 잇기", minutes: 18, photo: "step-3", content: "새 실은 단의 시작에서 바꿔요. 실 끝을 10cm 남겨요." },
          { title: "코 막기", minutes: 20, photo: "work-1", content: "두 코를 뜨고 앞 코를 넘겨요. 손에 힘을 빼야 끝이 울지 않아요." },
        ],
      },
      {
        title: "마무리",
        lessons: [
          { title: "술 달기", minutes: 19, photo: "step-4", content: "두꺼운 책에 실을 감아 자르면 길이가 똑같아요." },
          { title: "물에 담가 모양 잡기", minutes: 17, photo: "work-2", content: "미지근한 물에 10분 담갔다가 수건에 눌러 물기를 빼고 눕혀 말려요." },
        ],
      },
    ],
  },
  {
    id: "window-herb",
    title: "창가에서 키우는 허브 화분",
    category: "gardening",
    teacher: "plant",
    level: "beginner",
    price: 32000,
    summary: "바질, 로즈마리, 민트를 오래 두고 따 먹는 법",
    description:
      "모종을 옮겨 심는 날부터 잎을 따 먹는 날까지 함께해요. 물 주는 날짜 대신 흙을 만져 보고 정하는 법을 배워요.",
    scenes: [
      ["바닥에 물길을 만들어요", "작은 돌을 깔면 뿌리가 숨을 쉬어요."],
      ["모종은 원래 깊이 그대로", "너무 깊이 심으면 줄기가 물러요."],
      ["흙에 천천히 스며들게", "화분 밑으로 물이 나올 때까지 줘요."],
      ["윗순을 따면 옆으로 자라요", "잎 두 장 바로 위를 잘라요."],
    ],
    supplies: [
      ["토분 3개", "지름 12~15cm, 바닥에 구멍이 있는 것"],
      ["바질, 로즈마리, 민트 모종", "한 가지만 있어도 돼요"],
      ["분갈이 흙, 작은 돌", ""],
      ["모종삽, 물뿌리개", "숟가락과 컵으로 대신해도 돼요"],
      ["가위", ""],
    ],
    sections: [
      {
        title: "옮겨 심기",
        lessons: [
          { title: "우리 집 창가 살펴보기", minutes: 8, photo: "work-1", preview: true, content: "해가 하루에 몇 시간 드는지 먼저 적어 봐요. 네 시간이면 민트부터 시작해요." },
          { title: "화분 바닥 만들기", minutes: 10, photo: "step-1", content: "돌은 화분 높이의 10분의 1만 깔아요." },
          { title: "모종 심기", minutes: 11, photo: "step-2", content: "뿌리를 털지 말고 흙이 붙은 채로 옮겨요." },
        ],
      },
      {
        title: "돌보고 따 먹기",
        lessons: [
          { title: "물 주는 때", minutes: 10, photo: "step-3", content: "손가락 한 마디를 넣어 흙이 묻지 않으면 물을 줘요." },
          { title: "순지르기", minutes: 11, photo: "step-4", content: "키가 20cm를 넘으면 시작해요. 자른 줄기는 물에 꽂아 두면 뿌리가 나요." },
          { title: "딴 잎 바로 쓰기", minutes: 10, photo: "work-2", content: "바질은 칼보다 손으로 뜯어야 덜 검어져요." },
        ],
      },
    ],
  },
  {
    id: "town-lines",
    title: "펜 하나로 그리는 우리 동네",
    category: "drawing",
    teacher: "draw",
    level: "beginner",
    price: 35000,
    summary: "골목과 지붕을 선으로 담는 펜 드로잉",
    description:
      "펜 하나와 종이만 있으면 돼요. 직선 긋기에서 시작해 집 한 채, 나무 한 그루를 지나 골목 한 장을 완성해요.",
    scenes: [
      ["짧은 선부터 천천히", "손목 말고 팔꿈치로 그어요."],
      ["지붕, 벽, 문 순서로", "큰 덩어리를 먼저 놓아요."],
      ["잎은 다 그리지 않아요", "가장자리에만 그려도 나무가 돼요."],
      ["그늘은 빗금으로", "같은 방향으로만 그으면 깔끔해요."],
    ],
    supplies: [
      ["드로잉펜 0.3mm", "번지지 않는 잉크"],
      ["무지 스케치북", "A5 크기, 두께 160g 이상"],
      ["연필, 지우개", "첫 두 차시에만 써요"],
    ],
    sections: [
      {
        title: "선과 친해지기",
        lessons: [
          { title: "펜 고르고 잡기", minutes: 8, photo: "supplies", preview: true, content: "펜은 조금 뒤쪽을 잡아야 선이 길게 나와요." },
          { title: "직선, 곡선, 빗금", minutes: 10, photo: "step-1", content: "한 줄을 한 번에 그어요. 비뚤어도 덧그리지 않아요." },
        ],
      },
      {
        title: "하나씩 그리기",
        lessons: [
          { title: "작은 집 한 채", minutes: 12, photo: "step-2", content: "문 크기를 먼저 정하면 벽과 지붕의 크기가 따라와요." },
          { title: "나무 한 그루", minutes: 12, photo: "step-3", content: "잎 덩어리를 구름처럼 나눠 놓고 아래쪽만 채워요." },
          { title: "계단과 전봇대", minutes: 11, photo: "work-2", content: "멀어질수록 간격을 좁혀요." },
        ],
      },
      {
        title: "골목 한 장",
        lessons: [
          { title: "사진 보고 구도 잡기", minutes: 12, photo: "cover", content: "사진에서 꼭 넣을 것 세 가지만 골라요." },
          { title: "골목 그리기", minutes: 12, photo: "work-1", content: "앞에 있는 집부터 그리고 뒤쪽은 비워 둬요." },
          { title: "그늘 넣고 마무리", minutes: 11, photo: "step-4", content: "해가 드는 방향을 정하고 반대쪽 벽에만 빗금을 넣어요." },
        ],
      },
    ],
  },
  {
    id: "phone-table",
    title: "휴대폰으로 찍는 식탁 사진",
    category: "photo",
    teacher: "photo",
    level: "beginner",
    price: 19000,
    summary: "창문 하나로 맛있어 보이게 찍는 법",
    description:
      "새로 살 것은 없어요. 접시를 창가로 옮기고, 휴대폰을 수평으로 들고, 그늘에 흰 종이를 대는 것만으로 사진이 달라져요.",
    scenes: [
      ["접시를 창가로 옮겨요", "빛이 옆에서 들어오게 놓아요."],
      ["위에서 수평으로 들어요", "격자선을 켜면 쉽게 맞출 수 있어요."],
      ["그늘에 흰 판을 대요", "검은 그림자가 부드러워져요."],
      ["밝기만 살짝 올려요", "색은 거의 건드리지 않아요."],
    ],
    supplies: [
      ["휴대폰", "기종은 상관없어요"],
      ["흰 종이나 우드락", "A4 크기면 충분해요"],
      ["무늬 없는 천이나 접시", ""],
    ],
    sections: [
      {
        title: "빛 찾기",
        lessons: [
          { title: "우리 집에서 가장 좋은 자리", minutes: 6, photo: "work-1", preview: true, content: "불을 모두 끄고 창가부터 한 걸음씩 멀어지며 찍어 봐요." },
          { title: "빛의 방향 고르기", minutes: 8, photo: "step-1", content: "국물은 뒤에서, 빵은 옆에서 오는 빛이 잘 어울려요." },
          { title: "흰 판으로 그늘 풀기", minutes: 9, photo: "step-3", content: "판을 접시에 가까이 댈수록 그늘이 옅어져요." },
        ],
      },
      {
        title: "찍고 다듬기",
        lessons: [
          { title: "위에서 찍기", minutes: 8, photo: "step-2", content: "팔을 뻗지 말고 의자 위에 올라서서 찍어요." },
          { title: "비스듬히 찍기", minutes: 9, photo: "cover", content: "앉아서 바라보는 높이가 가장 자연스러워요." },
          { title: "휴대폰에서 다듬기", minutes: 8, photo: "step-4", content: "밝기, 대비, 자르기 세 가지만 만져요." },
        ],
      },
    ],
  },
  {
    id: "moss-jar",
    title: "유리병 속 이끼 정원",
    category: "gardening",
    teacher: "plant",
    level: "beginner",
    price: 44000,
    summary: "물을 자주 주지 않아도 되는 작은 숲",
    description:
      "돌, 흙, 이끼를 층층이 쌓아 병 하나에 숲을 만들어요. 뚜껑을 덮으면 안에서 물이 돌아 손이 거의 가지 않아요.",
    scenes: [
      ["돌을 한 층 깔아요", "물이 고이는 자리를 만들어 줘요."],
      ["흙은 비스듬하게", "뒤쪽을 높이면 깊어 보여요."],
      ["핀셋으로 이끼를 앉혀요", "흙에 꼭 붙게 눌러 줘요."],
      ["안개처럼 뿌려요", "유리에 김이 살짝 서리면 알맞아요."],
    ],
    supplies: [
      ["뚜껑 있는 유리병", "입구에 손이 들어가는 크기"],
      ["작은 돌, 흙", "흙은 비료가 없는 것"],
      ["비단이끼, 작은 고사리", ""],
      ["긴 핀셋, 분무기", ""],
    ],
    sections: [
      {
        title: "병 속 층 쌓기",
        lessons: [
          { title: "병과 이끼 고르기", minutes: 15, photo: "supplies", preview: true, content: "투명하고 둥근 병이 안쪽을 다루기 쉬워요." },
          { title: "돌과 흙 깔기", minutes: 18, photo: "step-1", content: "돌 2cm, 흙 4cm. 숟가락으로 천천히 부어요." },
        ],
      },
      {
        title: "숲 꾸미기",
        lessons: [
          { title: "언덕 만들기", minutes: 21, photo: "step-2", content: "가장 높은 곳을 가운데에서 조금 비켜 잡아요." },
          { title: "이끼와 고사리 심기", minutes: 22, photo: "step-3", content: "큰 것부터 놓고 빈 곳을 작은 이끼로 채워요." },
          { title: "물 주고 오래 두기", minutes: 19, photo: "step-4", content: "한 달에 한 번, 유리에 김이 없을 때만 뿌려요." },
        ],
      },
    ],
  },
  {
    id: "flower-coaster",
    title: "코바늘로 뜨는 꽃 티코스터",
    category: "knitting",
    teacher: "knit",
    level: "beginner",
    price: 27000,
    summary: "주말 한 번이면 네 장이 생기는 소품",
    description:
      "손바닥만 한 소품이라 금방 끝나요. 고리 만들기, 꽃잎 뜨기, 색 바꾸기를 차례로 배우고 네 가지 색으로 떠요.",
    scenes: [
      ["가운데 고리부터", "실 끝을 당기면 구멍이 닫혀요."],
      ["꽃잎을 한 바퀴", "같은 자리에 세 번씩 떠요."],
      ["흰 실로 바꿔요", "마지막 고리에서 새 실을 걸어요."],
      ["실 끝을 숨겨요", "뒷면 코 사이로 통과시켜요."],
    ],
    supplies: [
      ["면사 네 가지 색", "세탁하기 쉬운 면 100%"],
      ["코바늘 5호(3mm)", ""],
      ["가위, 돗바늘", ""],
    ],
    sections: [
      {
        title: "코바늘 첫걸음",
        lessons: [
          { title: "실 감고 바늘 잡기", minutes: 9, photo: "supplies", preview: true, content: "연필 잡듯 잡아도 되고 칼 잡듯 잡아도 돼요. 편한 쪽으로 정해요." },
          { title: "고리 만들기", minutes: 13, photo: "step-1", content: "손가락에 두 번 감아 시작해요. 처음에는 구멍이 커도 괜찮아요." },
        ],
      },
      {
        title: "꽃 한 장",
        lessons: [
          { title: "꽃잎 뜨기", minutes: 14, photo: "step-2", content: "꽃잎 수를 세면서 떠요. 여덟 장이면 한 바퀴예요." },
          { title: "색 바꾸기", minutes: 12, photo: "step-3", content: "매듭을 만들지 않고 고리에 걸어 넘겨요." },
          { title: "마무리하고 다림질", minutes: 12, photo: "step-4", content: "천을 덮고 김만 쐬면 평평해져요." },
        ],
      },
    ],
  },
  {
    id: "fruit-watercolor",
    title: "수채화로 그리는 과일 엽서",
    category: "drawing",
    teacher: "draw",
    level: "beginner",
    price: 42000,
    summary: "번지는 색으로 완성하는 엽서 네 장",
    description:
      "사과, 레몬, 포도, 복숭아를 한 장씩 그려요. 물의 양을 조절하는 연습이 그대로 엽서가 돼요.",
    scenes: [
      ["색을 먼저 섞어 둬요", "쓸 만큼보다 넉넉하게 만들어요."],
      ["옅은 색을 넓게", "흰 자리는 칠하지 않고 남겨요."],
      ["젖었을 때 진한 색을 톡", "저절로 번지게 기다려요."],
      ["꼭지와 잎은 마른 뒤에", "가는 붓으로 한 번에 그어요."],
    ],
    supplies: [
      ["고체 물감 12색", ""],
      ["둥근 붓 2자루", "8호와 2호"],
      ["수채화 엽서지", "300g, 다섯 장"],
      ["물컵, 면수건, 연필", ""],
    ],
    sections: [
      {
        title: "물과 색",
        lessons: [
          { title: "도구 펼치기", minutes: 12, photo: "supplies", preview: true, content: "물컵은 두 개를 써요. 하나는 붓을 씻고 하나는 깨끗한 물로 둬요." },
          { title: "물 조절 연습", minutes: 14, photo: "step-1", content: "같은 색을 물만 늘려 다섯 칸에 칠해 봐요." },
        ],
      },
      {
        title: "과일 네 가지",
        lessons: [
          { title: "사과", minutes: 16, photo: "step-2", content: "빛이 닿는 자리를 동그랗게 비워 둬요." },
          { title: "레몬과 포도", minutes: 17, photo: "step-3", content: "포도는 한 알씩 띄어 칠하고 마르면 사이를 채워요." },
          { title: "복숭아", minutes: 15, photo: "work-1", content: "노랑을 먼저 칠하고 마르기 전에 분홍을 얹어요." },
          { title: "글자 넣고 보내기", minutes: 16, photo: "work-2", content: "뒷면에 날짜를 적어 두면 다음 그림과 비교하기 좋아요." },
        ],
      },
    ],
  },
  {
    id: "three-lines",
    title: "하루 세 줄 일기",
    category: "writing",
    teacher: "write",
    level: "beginner",
    price: 0,
    summary: "하루 7분, 오늘을 남기는 습관",
    description:
      "본 것 한 줄, 한 일 한 줄, 내일 할 일 한 줄. 쓰는 양을 줄여서 빠지지 않고 이어 가는 연습이에요.",
    scenes: [
      ["빈 장을 펴 둬요", "늘 보이는 자리에 두면 잊지 않아요."],
      ["본 것 하나를 떠올려요", "잘한 일이 아니어도 괜찮아요."],
      ["세 줄만 적어요", "더 쓰고 싶어도 멈춰요."],
      ["덮고 하루를 마쳐요", "다시 읽는 건 일요일에 해요."],
    ],
    supplies: [
      ["손바닥만 한 공책", "하루 한 쪽씩 쓰는 크기"],
      ["잘 나오는 펜 한 자루", ""],
    ],
    sections: [
      {
        title: "줄이기",
        lessons: [
          { title: "왜 세 줄일까요", minutes: 5, photo: "cover", preview: true, content: "일기를 그만둔 날을 떠올려 봐요. 대부분 너무 많이 쓰려던 날이에요." },
          { title: "본 것 한 줄", minutes: 7, photo: "step-2", content: "색, 소리, 냄새 가운데 하나를 넣어요." },
          { title: "한 일 한 줄", minutes: 7, photo: "step-3", content: "‘열심히’ 대신 몇 분, 몇 장처럼 적어요." },
          { title: "내일 할 일 한 줄", minutes: 8, photo: "step-1", content: "내일 아침에 바로 할 수 있는 작은 일로 적어요." },
        ],
      },
      {
        title: "이어 가기",
        lessons: [
          { title: "빠진 날 다루기", minutes: 7, photo: "step-4", content: "밀린 날은 비워 두고 오늘부터 써요." },
          { title: "일주일 다시 읽기", minutes: 8, photo: "work-1", content: "되풀이된 낱말에 동그라미를 쳐 봐요." },
          { title: "한 권을 채우면", minutes: 7, photo: "work-2", content: "마지막 장에 첫 장을 읽은 느낌을 세 줄로 적어요." },
        ],
      },
    ],
  },
  {
    id: "pickle-jar",
    title: "병에 담는 피클 세 가지",
    category: "cooking",
    teacher: "cook",
    level: "beginner",
    price: 24000,
    summary: "오이, 래디시, 적양배추로 만드는 냉장고 반찬",
    description:
      "절임물 하나로 세 병을 채워요. 썰고, 담고, 붓는 데 한 병에 10분이면 돼요.",
    scenes: [
      ["같은 두께로 썰어요", "두께가 같아야 맛이 고르게 들어요."],
      ["색이 겹치지 않게 담아요", "레몬 한 장을 사이에 넣어요."],
      ["뜨거울 때 부어요", "병 끝까지 가득 채워요."],
      ["식으면 뚜껑을 닫아요", "냉장고에서 하루 지나면 먹어요."],
    ],
    supplies: [
      ["유리병 3개", "500ml, 뜨거운 물로 소독해요"],
      ["오이, 래디시, 적양배추", ""],
      ["식초, 설탕, 소금", "2 : 1 : 0.3 비율"],
      ["레몬 1개", ""],
    ],
    sections: [
      {
        title: "준비",
        lessons: [
          { title: "병 소독하기", minutes: 7, photo: "supplies", preview: true, content: "찬물에 병을 넣고 함께 끓여요. 갑자기 뜨거운 물을 부으면 깨져요." },
          { title: "채소 썰기", minutes: 8, photo: "step-1", content: "오이는 5mm, 적양배추는 3mm로 썰어요." },
        ],
      },
      {
        title: "세 병 채우기",
        lessons: [
          { title: "병에 담기", minutes: 10, photo: "step-2", content: "단단한 채소를 아래에 넣어요." },
          { title: "절임물 끓여 붓기", minutes: 10, photo: "step-3", content: "설탕이 녹고 한 번 끓으면 바로 불을 꺼요." },
          { title: "보관하기", minutes: 9, photo: "step-4", content: "냉장고에 두고 2주 안에 먹어요." },
          { title: "피클로 차리는 아침", minutes: 10, photo: "work-2", content: "물기를 꼭 짜서 샌드위치에 넣어요." },
        ],
      },
    ],
  },
  {
    id: "window-light",
    title: "창가 빛으로 찍는 사람과 물건",
    category: "photo",
    teacher: "photo",
    level: "intermediate",
    price: 48000,
    summary: "커튼 한 장으로 빛을 다루는 카메라 수업",
    description:
      "카메라의 밝기 조절을 익힌 분께 맞아요. 배 하나로 빛을 연습한 다음 가까운 사람의 얼굴을 찍어요.",
    scenes: [
      ["얇은 커튼을 쳐요", "빛이 넓고 부드러워져요."],
      ["배 하나로 연습해요", "둥근 물건이 빛을 가장 잘 보여 줘요."],
      ["반대쪽을 밝혀요", "반사판 거리로 그늘을 정해요."],
      ["찍고 바로 확인해요", "가장 밝은 곳이 하얗게 날아갔는지 봐요."],
    ],
    supplies: [
      ["카메라", "밝기를 직접 바꿀 수 있는 것"],
      ["얇은 흰 커튼", "얇은 이불보도 괜찮아요"],
      ["흰 반사판", "우드락 한 장"],
      ["배나 사과 하나", ""],
    ],
    sections: [
      {
        title: "빛 바꾸기",
        lessons: [
          { title: "창문의 크기와 거리", minutes: 14, photo: "supplies", preview: true, content: "창에서 1m, 2m, 3m 떨어져 같은 물건을 찍어 비교해요." },
          { title: "커튼으로 부드럽게", minutes: 17, photo: "step-1", content: "커튼을 치면 한 단계 어두워져요. 그만큼 밝기를 올려요." },
          { title: "반사판 쓰기", minutes: 19, photo: "step-3", content: "얼굴에는 멀리, 물건에는 가까이 대요." },
        ],
      },
      {
        title: "물건 찍기",
        lessons: [
          { title: "배 하나로 연습", minutes: 20, photo: "step-2", content: "배를 돌리지 말고 내가 움직여요." },
          { title: "밝기 맞추기", minutes: 18, photo: "step-4", content: "흰 접시가 회색으로 보이면 한 칸 올려요." },
        ],
      },
      {
        title: "사람 찍기",
        lessons: [
          { title: "편하게 앉히기", minutes: 19, photo: "cover", content: "의자를 창 쪽으로 비스듬히 놓고 말을 걸면서 찍어요." },
          { title: "눈에 빛 담기", minutes: 19, photo: "work-1", content: "창이 눈동자에 비치는 자리를 찾아요." },
          { title: "고르고 인화하기", minutes: 18, photo: "work-2", content: "백 장에서 세 장만 남겨요." },
        ],
      },
    ],
  },
  {
    id: "trip-essay",
    title: "다녀온 곳을 글 한 편으로",
    category: "writing",
    teacher: "write",
    level: "intermediate",
    price: 36000,
    summary: "사진 세 장에서 시작하는 여행 글쓰기",
    description:
      "휴대폰에 잠든 여행 사진을 꺼내 글로 바꿔요. 세 장을 고르고, 한 장면씩 쓰고, 이어서 작은 책으로 묶어요.",
    scenes: [
      ["사진을 모두 펼쳐요", "잘 나온 것 말고 기억나는 것을 봐요."],
      ["세 장만 골라요", "처음, 가운데, 끝이 될 사진이에요."],
      ["한 장면씩 써요", "사진에 없는 소리와 냄새를 적어요."],
      ["접어서 책으로", "표지에는 사진 한 장만 넣어요."],
    ],
    supplies: [
      ["여행 사진", "인화하지 않고 화면으로 봐도 돼요"],
      ["공책과 펜", ""],
      ["노트북이나 휴대폰", "옮겨 적을 때 써요"],
      ["스테이플러", ""],
    ],
    sections: [
      {
        title: "고르기",
        lessons: [
          { title: "사진 펼쳐 보기", minutes: 12, photo: "step-1", preview: true, content: "사진마다 떠오르는 낱말 하나를 적어요." },
          { title: "세 장 고르기", minutes: 15, photo: "step-2", content: "이유를 말할 수 없는 사진이 오히려 좋은 시작이 돼요." },
        ],
      },
      {
        title: "쓰기",
        lessons: [
          { title: "첫 문장", minutes: 16, photo: "cover", content: "날씨나 시간으로 시작하지 않는 문장을 세 개 써 봐요." },
          { title: "장면 쓰기", minutes: 18, photo: "supplies", content: "설명하지 말고 그때 한 말을 그대로 옮겨요." },
          { title: "장면 잇기", minutes: 17, photo: "step-3", content: "‘그리고’를 지우고 읽어 봐요." },
          { title: "끝내기", minutes: 16, photo: "work-2", content: "느낀 점 대신 마지막에 본 것을 적어요." },
        ],
      },
      {
        title: "묶기",
        lessons: [
          { title: "소리 내어 고치기", minutes: 18, photo: "step-4", content: "숨이 차는 자리에서 문장을 나눠요." },
          { title: "작은 책 만들기", minutes: 16, photo: "work-1", content: "A4 두 장을 접어 가운데를 스테이플러로 찍어요." },
        ],
      },
    ],
  },
];

/** 여러 강의를 한 번에 신청하는 묶음. 값은 따로 신청할 때와 같다. 파일을 파는 상품은 연결한 뒤 관리자에서 올린다. */
export const bundles = [
  {
    id: "winter-knit",
    title: "겨울 뜨개 묶음",
    category: "knitting",
    price: 72000,
    summary: "티코스터로 손을 풀고 목도리까지 이어 떠요",
    photo: "first-scarf-cover",
    description:
      "작은 것부터 시작하고 싶은 분께 맞는 순서예요. 코바늘 티코스터를 먼저 뜨고 대바늘 목도리로 넘어가요.",
    courses: ["flower-coaster", "first-scarf"],
  },
  {
    id: "green-window",
    title: "초록 창가 묶음",
    category: "gardening",
    price: 76000,
    summary: "먹는 화분 하나, 바라보는 화분 하나",
    photo: "window-herb-work-1",
    description:
      "해가 드는 자리에는 허브를, 그늘진 자리에는 이끼 병을 놓아요. 창가의 두 자리를 함께 채우는 수업이에요.",
    courses: ["window-herb", "moss-jar"],
  },
  {
    id: "home-table",
    title: "차리고 찍는 식탁 묶음",
    category: "cooking",
    price: 58000,
    summary: "솥밥을 짓고, 식기 전에 한 장",
    photo: "pot-rice-work-2",
    description:
      "저녁을 짓고 그대로 창가에서 찍어요. 만든 음식을 사진으로 남기고 싶은 분께 맞아요.",
    courses: ["pot-rice", "phone-table"],
  },
];

/** `course` 를 적으면 그 강의로, 없으면 강의 목록으로 이어진다. 바탕색은 사진의 배경과 맞춘다. */
export const banners: {
  photo: string;
  color: string;
  title: string;
  text: string;
  course?: string;
}[] = [
  {
    photo: "banner-1",
    color: "#fdc936",
    title: "오늘은 한 단만 더 떠요",
    text: "대바늘로 뜨는 첫 목도리",
    course: "first-scarf",
  },
  {
    photo: "banner-2",
    color: "#9ad2f6",
    title: "창가에 초록 한 줄",
    text: "허브 화분 심고 따 먹기",
    course: "window-herb",
  },
  {
    photo: "banner-3",
    color: "#e95a40",
    title: "뚜껑을 열면 저녁이에요",
    text: "냄비 하나로 짓는 제철 솥밥",
    course: "pot-rice",
  },
  {
    photo: "banner-4",
    color: "#d9c7ec",
    title: "세 줄이면 충분해요",
    text: "무료로 여는 하루 세 줄 일기",
    course: "three-lines",
  },
];

export const notices = [
  {
    title: "클래스는 이렇게 들어요",
    pinned: true,
    content:
      "신청한 클래스는 **내 클래스**에 모여요. 보던 차시부터 바로 이어지고, 차시를 끝낸 날마다 하루 도장이 찍혀요.\n\n차시를 모두 끝내면 수료증이 나와요.",
  },
  {
    title: "준비물은 직접 챙겨 주세요",
    pinned: false,
    content:
      "클래스 값에는 준비물이 들어 있지 않아요. 상세페이지의 준비물 사진과 목록을 보고, 집에 있는 것으로 바꿔도 되는지 먼저 확인해 보세요.",
  },
  {
    title: "질문은 차시 아래에 남겨요",
    pinned: false,
    content:
      "보고 있는 차시의 질문 칸에 적으면 어느 장면인지 바로 알 수 있어요. 답이 달리면 같은 자리에서 볼 수 있어요.",
  },
  {
    title: "환불은 들은 차시만큼만 빼요",
    pinned: false,
    content: `${refundPolicyLines(refundPolicy())
      .map((line) => `- ${line}`)
      .join(
        "\n",
      )}\n\n신청은 **신청 내역**에서 주문을 열어 하면 돼요. 돌려받을 금액을 먼저 보고 신청할 수 있어요.`,
  },
];
