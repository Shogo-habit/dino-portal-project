export interface DinoDailyEvent {
  id: string;
  hour: number;
  minute: number;
  timeLabel: string;
  title: string;
  description: string;
  dinoId: string;
  dinoImage: string;
  period: 'あさ' | 'ひる' | 'ゆうがた' | 'よる';
  accent: string;
}

export const DINO_DAILY_SCHEDULE: DinoDailyEvent[] = [
  {
    id: 'wake-up',
    hour: 7,
    minute: 0,
    timeLabel: '7じ ちょうど',
    title: 'おはよう！おきるじかん',
    description: 'おひさまが のぼったよ！ティラノサウルスも 大きくのびをして おきよう！',
    dinoId: 'tyrannosaurus',
    dinoImage: '/images/dinosaurs/tyrannosaurus/main.webp',
    period: 'あさ',
    accent: '#f59e0b',
  },
  {
    id: 'breakfast',
    hour: 8,
    minute: 0,
    timeLabel: '8じ ちょうど',
    title: 'あさごはんを たべよう',
    description: 'ブラキオサウルスは たかい木の はっぱを モグモグ たべているよ！',
    dinoId: 'brachiosaurus',
    dinoImage: '/images/dinosaurs/brachiosaurus/main.webp',
    period: 'あさ',
    accent: '#22c55e',
  },
  {
    id: 'explore',
    hour: 10,
    minute: 30,
    timeLabel: '10じ 30ぷん（10じはん）',
    title: 'おそとで たんけんタイム',
    description: 'ヴェロキラプトルと いっしょに 元気に はしって あそぼう！',
    dinoId: 'velociraptor',
    dinoImage: '/images/dinosaurs/velociraptor/main.webp',
    period: 'あさ',
    accent: '#0ea5e9',
  },
  {
    id: 'lunch',
    hour: 12,
    minute: 0,
    timeLabel: '12じ ちょうど',
    title: 'おひるごはんの じかん',
    description: 'みじかいはりと ながいはりが 12で ぴったり かさなるよ！',
    dinoId: 'stegosaurus',
    dinoImage: '/images/dinosaurs/stegosaurus/main.webp',
    period: 'ひる',
    accent: '#ef4444',
  },
  {
    id: 'snack',
    hour: 3,
    minute: 0,
    timeLabel: '3じ ちょうど（15じ）',
    title: 'たのしい おやつの じかん',
    description: 'アンキロサウルスも ひとやすみ。おやつを たべて 元気チャージ！',
    dinoId: 'ankylosaurus',
    dinoImage: '/images/dinosaurs/ankylosaurus/main.webp',
    period: 'ひる',
    accent: '#f97316',
  },
  {
    id: 'dinner',
    hour: 6,
    minute: 30,
    timeLabel: '6じ 30ぷん（6じはん）',
    title: 'よるごはんを たべよう',
    description: 'おそらが くらくなってきたよ。かぞくみんなで いただきます！',
    dinoId: 'parasaurolophus',
    dinoImage: '/images/dinosaurs/parasaurolophus/main.webp',
    period: 'ゆうがた',
    accent: '#8b5cf6',
  },
  {
    id: 'sleep',
    hour: 9,
    minute: 0,
    timeLabel: '9じ ちょうど（21じ）',
    title: 'おやすみなさい',
    description: 'きょうも いっぱい あそんだね。あしたの たんけんに そなえて ぐっすり ねよう！',
    dinoId: 'oviraptor',
    dinoImage: '/images/oviraptor.webp',
    period: 'よる',
    accent: '#4f46e5',
  },
];
