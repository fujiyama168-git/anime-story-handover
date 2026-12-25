import React from 'react';
import {
  AbsoluteFill, Audio, Img, OffthreadVideo, Sequence,
  interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import durations from '../durations-fixed.json';

export const FPS = 30;
const GAP = 0.14;
const D = durations as Record<string, number>;

const IMG = [
  'media-generation-site1-opening-older-0-72d96c72-4bf6-40e7-b20b-76aa1ef3bd32.webp',
  'media-generation-site2-mailerror-older-0-a34682c8-8010-43e6-a486-df10170dac54.webp',
  'media-generation-site3-search-older-0-9eb5947c-9340-49e7-a48a-f087c2d9d8fc.webp',
  'media-generation-site4-night-older-0-c8b06906-1f1f-4c19-9750-db70c1c3fa7e.webp',
  'media-generation-site5-closing-older-0-3069b5cb-1a43-498f-8a9e-40d272b17976.webp',
];

type Cut = {
  kind: 'clip' | 'img' | 'diagram';
  src: number;
  trim?: number;
  volume?: number;
  scale?: [number, number];
  x?: [number, number];
  y?: [number, number];
  overlay?: string;
  frac?: number;
  flip?: boolean;
  card?: {side: 'l' | 'r'; title: string; lines?: string[]; color?: string};
};
type Seg = {id: string; dur: number; sub: string; audio?: string; sfx?: string; cuts: Cut[]};

const img = (src: number, overlay?: string, frac?: number, scale: [number, number] = [1.0, 1.02], x: [number, number] = [0, 0], y: [number, number] = [0, 0], flip = false, card?: Cut['card']): Cut =>
  ({kind: 'img', src, overlay, frac, scale, x, y, flip, card});
const C = (side: 'l' | 'r', title: string, lines?: string[], color?: string): Cut['card'] => ({side, title, lines, color});
const clip = (src: number, trim: number, volume: number, overlay?: string, frac?: number): Cut =>
  ({kind: 'clip', src, trim, volume, overlay, frac});
const dia = (overlay: string, frac?: number): Cut => ({kind: 'diagram', src: 0, overlay, frac});

const SEGS: Seg[] = [
  {id: '00', dur: 3.5, sub: 'ネット通販はやっていない。', cuts: [clip(1, 0.6, 1.3)]},
  {id: 'n01', dur: D.n01, sub: 'お客さんのカード番号も、会員リストも預かっていない。', audio: 'n01',
    cuts: [img(0, 'nodata', 0.55), img(0, undefined, undefined, [1.015, 1.0], [1.5, 0], [0, 0], false, C('l', '預かっていない', ['✕ カード番号', '✕ 会員リスト']))]},
  {id: 'n02', dur: D.n02, sub: '載っているのは会社案内と実績、あとはお問い合わせフォームだけ。', audio: 'n02',
    cuts: [img(0, undefined, 0.52, [1.0, 1.02], [0, -1.5], [0, 0], true, C('r', 'サイトに載っているのは', ['🏢 会社案内', '🏆 実績'])), img(0, undefined, undefined, [1.01, 1.0], [-1.5, 0], [0, 0], true, C('r', 'あとは', ['✉ お問い合わせフォームだけ'], '#b45309'))]},
  {id: 'n03', dur: D.n03, sub: '5年前に作ってもらってから、ほとんど触っていない。', audio: 'n03',
    cuts: [img(0, undefined, undefined, [1.0, 1.02], [0, 1.5], [0, 0], false, C('l', '5年前に作ってもらってから', ['ほとんど触っていない'], '#64748b'))]},
  {id: 'n04', dur: D.n04, sub: 'わざわざ毎月の対策にお金をかける意味が分からなかったし、', audio: 'n04',
    cuts: [img(0, undefined, 0.52, [1.01, 1.0], [1, 0], [0, 0], false, C('l', '毎月の対策に', ['お金をかける意味は？'])), img(0, undefined, undefined, [1.0, 1.02], [0, -1], [0, 0], true, C('r', '🛡 ？ 💴', ['分からなかった'], '#64748b'))]},
  {id: 'n05', dur: D.n05, sub: '「うちみたいな小さい会社のサイト、誰が狙うんだろう」と思っていた。', audio: 'n05',
    cuts: [img(0, undefined, 0.55, [1.0, 1.02], [0, 1], [0, 0], false, C('l', '「うちみたいな小さい会社のサイト、', ['誰が狙うんだろう」'])), img(0, undefined, undefined, [1.01, 1.0], [1, 0], [0, 0], false, C('l', '狙われるはずがない', ['そう思っていた'], '#64748b'))]},
  {id: 'n06', dur: D.n06, sub: '異変に気づいたのは、ある朝だった。', audio: 'n06', sfx: 'sfx-alert.wav',
    cuts: [img(1, 'morning')]},
  {id: 'n07', dur: D.n07, sub: '取引先へのメールが、送ったそばからエラーで返ってくる。', audio: 'n07', sfx: 'sfx-whoosh.wav',
    cuts: [img(1, undefined, 0.52, [1.0, 1.02], [0, 1], [0, 0], false, C('l', '取引先へのメール', ['送ったそばから…'])), img(1, undefined, undefined, [1.01, 1.0], [-1, 0], [0, 0], true, C('r', '⚠ エラーで返ってくる', ['再送しても、返却'], '#dc2626'))]},
  {id: 'n08', dur: D.n08, sub: '慌てて確認すると、レンタルサーバー会社から一通のメールが来ていた。', audio: 'n08',
    cuts: [img(1, undefined, 0.52, [1.01, 1.0], [1, 0], [0, 0], false, C('l', '慌てて確認すると', ['レンタルサーバー会社から'])), img(1, undefined, undefined, [1.0, 1.02], [0, -1], [0, 0], false, C('l', '📩 一通のメール', ['嫌な予感がした'], '#dc2626'))]},
  {id: 'n09a', dur: D.n09a, sub: '「お客様のサーバーから大量の迷惑メールが送信されていることを確認したため、', audio: 'n09a', sfx: 'sfx-alert.wav',
    cuts: [dia('spamflood', 0.52), img(1, undefined, undefined, [1.0, 1.02], [0, 1], [0, 0], false, C('l', '大量の迷惑メールが', ['送信されていることを確認'], '#dc2626'))]},
  {id: 'n09b', dur: D.n09b + 0.3, sub: '利用を一時停止しました」', audio: 'n09b', sfx: 'sfx-stamp.wav',
    cuts: [img(1, undefined, undefined, [1.015, 1.0], [0, 0], [0, 0], true, C('r', '利用を一時停止しました', ['レンタルサーバー会社より'], '#dc2626'))]},
  {id: 'n10', dur: D.n10, sub: '急いで自分のスマホから社名を検索して、サイトの様子を見ようとした。', audio: 'n10',
    cuts: [img(2, 'searchbar', 0.52), img(2, undefined, undefined, [1.01, 1.0], [-1, 0], [0, 0], false, C('r', '🔍 社名で検索中…', ['サイトの様子を見ようとした']))]},
  {id: 'n11', dur: Math.max(D.n11 + 0.5, 1.6), sub: 'そこで固まった。', audio: 'n11',
    cuts: [clip(3, 0.4, 1.0)]},
  {id: 'n12', dur: D.n12, sub: '検索結果に、見たこともないブランド品の通販ページがずらっと並んでいた。', audio: 'n12',
    cuts: [img(2, undefined, 0.45, [1.0, 1.02], [0, 1], [0, 0], false, C('r', '検索結果に並んでいたのは', ['見たこともないページ'])), dia('fakepages')]},
  {id: 'n13', dur: D.n13, sub: '最初は同名の別会社かと思った。', audio: 'n13',
    cuts: [img(2, undefined, undefined, [1.01, 1.0], [1, 0], [0, 0], false, C('r', '同名の、別会社か？', ['そう思いたかった'], '#64748b'))]},
  {id: 'n14', dur: D.n14, sub: 'でもアドレスを見たら、間違いなくうちのものだった。', audio: 'n14', sfx: 'sfx-stamp.wav',
    cuts: [img(2, undefined, undefined, [1.0, 1.02], [0, -1], [0, 0], true, C('l', 'www.example-site.jp', ['間違いなく、うちのものだった'], '#dc2626'))]},
  {id: 'n15', dur: D.n15, sub: 'その日の夜、ここ最近のやりとりを思い返した。', audio: 'n15',
    cuts: [img(3, 'night')]},
  {id: 'n16', dur: D.n16, sub: '先週挨拶に行った新規の取引先。', audio: 'n16',
    cuts: [img(3, undefined, undefined, [1.0, 1.02], [1, 0], [0, 0], false, C('l', '🤝 新規の取引先', ['先週、挨拶に行った']))]},
  {id: 'n17', dur: D.n17, sub: '融資の相談をしている銀行の担当者。', audio: 'n17',
    cuts: [img(3, undefined, undefined, [1.01, 1.0], [-1, 0], [0, 0], true, C('r', '🏦 銀行の担当者', ['融資の相談をしている']))]},
  {id: 'n18', dur: D.n18, sub: 'ついこないだ応募してくれた地元の学生。', audio: 'n18',
    cuts: [img(3, undefined, undefined, [1.0, 1.02], [0, 1], [0, 0], false, C('l', '🎓 地元の学生', ['ついこないだ、応募してくれた']))]},
  {id: 'n19', dur: D.n19, sub: '会う前に、みんな一回は社名を検索する。', audio: 'n19',
    cuts: [img(3, undefined, undefined, [1.01, 1.0], [0, 0], [0, 0], true, C('r', '会う前に', ['🔍 みんな一回は社名を検索する']))]},
  {id: 'n20', dur: D.n20, sub: 'そして「御社のサイト、大丈夫ですか」と聞いてこない人ほど、', audio: 'n20',
    cuts: [img(3, undefined, 0.52, [1.0, 1.02], [1, 0], [0, 0], false, C('l', '「御社のサイト、大丈夫ですか」', ['と聞いてこない人ほど'])), img(3, undefined, undefined, [1.01, 1.0], [-1, 0], [0, 0], false, C('l', '🤐 何も言ってこない', undefined, '#64748b'))]},
  {id: 'n21', dur: D.n21, sub: '何も言わずに画面を閉じていたのかもしれないと思った。', audio: 'n21',
    cuts: [img(3, undefined, undefined, [1.0, 1.02], [0, 1], [0, 0], true, C('r', '何も言わずに', ['画面を閉じていたのかもしれない'], '#64748b'))]},
  {id: 'n22', dur: D.n22, sub: 'あとから業者に調べてもらったら、誰かに恨まれて狙われたわけじゃなかった。', audio: 'n22',
    cuts: [img(4, undefined, 0.52, [1.0, 1.02], [0, 1], [0, 0], false, C('l', '業者に調べてもらったら', ['分かったのは…'])), img(4, undefined, undefined, [1.01, 1.0], [1, 0], [0, 0], false, C('l', '🎯✕ 狙い撃ちではない', ['恨まれて狙われたわけじゃない']))]},
  {id: 'n23', dur: D.n23, sub: '何年も更新されていないサイトを、自動で動くプログラムが見つけて、', audio: 'n23',
    cuts: [dia('botscan', 0.52), img(4, undefined, undefined, [1.0, 1.02], [0, -1], [0, 0], false, C('l', '🤖 自動で動くプログラムが', ['更新されていないサイトを見つけて'], '#dc2626'))]},
  {id: 'n24', dur: D.n24, sub: '勝手に偽ページを作ったり、迷惑メールの送信に使ったりしていたのだという。', audio: 'n24',
    cuts: [img(2, undefined, 0.5, [1.01, 1.0], [1, 0], [0, 0], false, C('r', '勝手に使われていた', ['👜 偽ページを作る'], '#dc2626')), img(1, undefined, undefined, [1.0, 1.02], [0, 1], [0, 0], true, C('r', '✉ 迷惑メールの送信', ['自動で、勝手に'], '#dc2626'))]},
  {id: 'n25', dur: D.n25, sub: '復旧にはお金も時間もかかった。', audio: 'n25',
    cuts: [img(4, undefined, undefined, [1.01, 1.0], [1, 0], [0, 0], true, C('r', '復旧には', ['💴 お金も　🕐 時間もかかった'], '#b45309'))]},
  {id: 'n26', dur: D.n26, sub: '検索結果から偽ページが消えるまでも、しばらく時間がかかった。', audio: 'n26',
    cuts: [img(2, undefined, 0.45, [1.0, 1.02], [0, 1], [0, 0], false, C('r', '検索結果から偽ページが', ['消えるまでも…'])), dia('fadingpages')]},
  {id: 'n27', dur: D.n27, sub: 'お客さんのデータなんて、本当にひとつもなかった。', audio: 'n27',
    cuts: [img(0, undefined, undefined, [1.0, 1.02], [0, 1], [0, 0], false, C('l', '📦 お客さんのデータ', ['本当に、ひとつもなかった（0件）'], '#64748b'))]},
  {id: 'n28', dur: D.n28, sub: 'でも、それとこれとは別の話だった。', audio: 'n28', sfx: 'sfx-stamp.wav',
    cuts: [img(4, undefined, undefined, [1.015, 1.0], [0, 0], [0, 0], false, C('l', 'でも、それとこれとは', ['別の話だった'], '#991b1b'))]},
  {id: 'n29', dur: D.n29, sub: 'サイトをずっと放っておいた結果、普段のメールも止まって、会社の名前が汚れた。', audio: 'n29',
    cuts: [img(1, undefined, 0.5, [1.0, 1.02], [0, 1], [0, 0], false, C('l', '放っておいた結果', ['✉ 普段のメールも止まった'], '#dc2626')), img(3, undefined, undefined, [1.01, 1.0], [-1, 0], [0, 0], false, C('l', '🏢 会社の名前が汚れた', ['データがなくても、被害はあった'], '#dc2626'))]},
  {id: 'n30', dur: D.n30 + 0.9, sub: 'うちみたいな小さな会社でも、セキュリティ対策を蔑ろにしちゃいけなかったんだと、思い知らされた。', audio: 'n30',
    cuts: [img(4, 'resolve', 0.52, [1.0, 1.02]), img(4, undefined, undefined, [1.01, 1.0], [1, 0], [0, 0], true, C('r', '小さな会社でも', ['蔑ろにしちゃいけなかった'], '#991b1b'))]},
];

let acc = 0.25;
const STARTS = SEGS.map((s) => { const st = acc; acc += s.dur + GAP; return st; });
export const TOTAL = acc + 0.3;
export const TOTAL_FRAMES = Math.ceil(TOTAL * FPS);
export const CUT_COUNT = SEGS.reduce((a, s) => a + s.cuts.length, 0);

const pop = (frame: number, delay = 0) =>
  spring({frame: frame - delay, fps: FPS, config: {damping: 13, stiffness: 180, mass: 0.7}});

const FONT = '"Noto Sans CJK JP", sans-serif';

const Chip: React.FC<{x: number; y: number; delay: number; color: string; children: React.ReactNode; size?: number}> =
({x, y, delay, color, children, size = 42}) => {
  const frame = useCurrentFrame();
  const p = pop(frame, delay);
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      transform: `scale(${p}) rotate(${(1 - p) * -4}deg)`,
      opacity: Math.min(1, p * 1.5),
      backgroundColor: color, color: '#fff', fontWeight: 800, fontSize: size,
      fontFamily: FONT, padding: '14px 30px', borderRadius: 999,
      boxShadow: '0 10px 30px rgba(0,0,0,0.45)', whiteSpace: 'nowrap',
    }}>{children}</div>
  );
};

const Card: React.FC<{x: number; y: number; delay: number; w?: number; children: React.ReactNode}> =
({x, y, delay, w = 600, children}) => {
  const frame = useCurrentFrame();
  const p = pop(frame, delay);
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w,
      transform: `translateY(${(1 - p) * 50}px) scale(${0.92 + p * 0.08})`,
      opacity: Math.min(1, p * 1.6),
      backgroundColor: 'rgba(252,250,244,0.96)', borderRadius: 20,
      padding: '30px 36px', boxShadow: '0 18px 50px rgba(0,0,0,0.5)',
      fontFamily: FONT, color: '#1c2430',
    }}>{children}</div>
  );
};

// full-screen diagram stage
const Stage: React.FC<{title?: string; children: React.ReactNode}> = ({title, children}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{
      background: 'linear-gradient(160deg, #141c2b 0%, #0b101c 100%)',
      fontFamily: FONT, color: '#e8edf5',
      opacity: interpolate(t, [0, 0.12], [0, 1], {extrapolateRight: 'clamp'}),
    }}>
      {title ? (
        <div style={{position: 'absolute', left: 100, top: 64, fontSize: 40, fontWeight: 800, color: '#94a3b8'}}>{title}</div>
      ) : null}
      {children}
    </AbsoluteFill>
  );
};

const Panel: React.FC<{x: number; y: number; w: number; delay?: number; children: React.ReactNode; dark?: boolean}> =
({x, y, w, delay = 0, children, dark}) => {
  const frame = useCurrentFrame();
  const p = pop(frame, delay);
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w,
      transform: `translateY(${(1 - p) * 44}px) scale(${0.94 + p * 0.06})`,
      opacity: Math.min(1, p * 1.6),
      backgroundColor: dark ? 'rgba(30,41,59,0.95)' : 'rgba(252,250,244,0.97)',
      color: dark ? '#e8edf5' : '#1c2430',
      borderRadius: 22, padding: '34px 40px',
      boxShadow: '0 20px 55px rgba(0,0,0,0.55)',
    }}>{children}</div>
  );
};

const Row: React.FC<{icon: string; label: string; mark: string; color: string; delay: number}> =
({icon, label, mark, color, delay}) => {
  const frame = useCurrentFrame();
  const p = pop(frame, delay);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 22, fontSize: 50, fontWeight: 900,
      opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * -40}px)`, lineHeight: 1.9,
    }}>
      <span style={{fontSize: 54}}>{icon}</span>
      <span style={{flex: 1}}>{label}</span>
      <span style={{color}}>{mark}</span>
    </div>
  );
};

const Envelopes: React.FC<{count: number; color: string; spread?: number}> = ({count, color, spread = 1}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <>
      {Array.from({length: count}).map((_, i) => {
        const seed = (i * 137) % 100 / 100;
        const seed2 = (i * 89) % 100 / 100;
        const prog = Math.min(1, Math.max(0, t * 1.4 - seed * 0.7));
        const x = 420 + prog * (1050 * spread) + Math.sin(i * 7) * 60;
        const y = 180 + seed2 * 560 + Math.sin(t * 3 + i) * 14;
        return (
          <div key={i} style={{
            position: 'absolute', left: x, top: y, fontSize: 54,
            opacity: prog <= 0 ? 0 : 0.95, color,
            transform: `rotate(${Math.sin(i * 13) * 18}deg)`,
          }}>✉</div>
        );
      })}
    </>
  );
};

const FakeGrid: React.FC<{fade?: number}> = ({fade = 0}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const icons = ['👜', '⌚', '👟', '🕶', '💎', '🧥', '👜', '⌚', '👟', '🕶', '💎', '🧥'];
  return (
    <div style={{position: 'absolute', left: 360, top: 170, width: 1200, display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)', gap: 26}}>
      {icons.map((ic, i) => {
        const appear = interpolate(t, [i * 0.09, i * 0.09 + 0.3], [0, 1],
          {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const gone = fade > 0
          ? interpolate(t, [0.4 + i * 0.16 * fade, 0.9 + i * 0.16 * fade], [1, 0.12],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
          : 1;
        return (
          <div key={i} style={{
            backgroundColor: 'rgba(252,250,244,0.97)', borderRadius: 16, padding: '22px 0 16px',
            textAlign: 'center', opacity: appear * gone,
            transform: `scale(${0.85 + appear * 0.15})`,
            filter: gone < 0.5 ? 'grayscale(1)' : 'none',
          }}>
            <div style={{fontSize: 64}}>{ic}</div>
            <div style={{fontSize: 26, fontWeight: 800, color: '#dc2626', marginTop: 6}}>激安セール</div>
            <div style={{fontSize: 22, color: '#64748b'}}>www.example-site.jp</div>
          </div>
        );
      })}
    </div>
  );
};

const Overlay: React.FC<{kind: string}> = ({kind}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  switch (kind) {
    // ---- image overlays (face-safe positions) ----
    case 'nodata':
      return (<>
        <Chip x={90} y={80} delay={2} color="#334155">✕ カード番号</Chip>
        <Chip x={90} y={196} delay={16} color="#334155">✕ 会員リスト</Chip>
      </>);
    case 'morning':
      return <Chip x={90} y={80} delay={2} color="#b45309" size={46}>ある朝</Chip>;
    case 'searchbar':
      return (
        <Card x={90} y={80} delay={0} w={620}>
          <div style={{fontSize: 40, fontWeight: 900}}>🔍 社名を検索</div>
          <div style={{fontSize: 30, color: '#64748b', marginTop: 8}}>サイトの様子を見ようとした</div>
        </Card>
      );
    case 'night':
      return <Chip x={1180} y={80} delay={2} color="#1e3a5f" size={46}>その日の夜</Chip>;
    case 'resolve':
      return <Chip x={90} y={60} delay={4} color="#991b1b" size={38}>蔑ろにしちゃいけなかった</Chip>;

    // ---- diagrams ----
    case 'nodata2':
      return (
        <Stage title="預かっているもの">
          <Panel x={460} y={210} w={1000}>
            <Row icon="💳" label="お客さんのカード番号" mark="✕ なし" color="#64748b" delay={2} />
            <Row icon="📋" label="会員リスト" mark="✕ なし" color="#64748b" delay={14} />
            <Row icon="🛒" label="ネット通販" mark="✕ やっていない" color="#64748b" delay={26} />
          </Panel>
        </Stage>
      );
    case 'sitecontents':
      return (
        <Stage title="サイトに載っているのは">
          <Panel x={460} y={190} w={1000}>
            <div style={{display: 'flex', gap: 10, marginBottom: 24}}>
              {['#f87171', '#fbbf24', '#34d399'].map((c) => (
                <div key={c} style={{width: 22, height: 22, borderRadius: '50%', backgroundColor: c}} />
              ))}
              <div style={{flex: 1, backgroundColor: '#e2e8f0', borderRadius: 999, fontSize: 26,
                color: '#64748b', padding: '2px 22px', fontWeight: 700}}>www.example-site.jp</div>
            </div>
            <Row icon="🏢" label="会社案内" mark="" color="#059669" delay={4} />
            <Row icon="🏆" label="実績" mark="" color="#059669" delay={16} />
            <Row icon="✉" label="お問い合わせフォーム" mark="だけ" color="#b45309" delay={28} />
          </Panel>
        </Stage>
      );
    case 'sitecontents2':
      return (
        <Stage>
          <Panel x={560} y={300} w={800}>
            <div style={{fontSize: 56, fontWeight: 900, textAlign: 'center', lineHeight: 1.6}}>
              会社案内と実績、<br />あとはフォームだけ
            </div>
          </Panel>
        </Stage>
      );
    case 'fiveyears': {
      const year = Math.min(5, Math.floor(t * 2.2));
      return (
        <Stage title="作ってもらってから">
          <Panel x={560} y={210} w={800}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: 150, fontWeight: 900, lineHeight: 1.1}}>{year}年</div>
              <div style={{fontSize: 44, fontWeight: 800, color: '#64748b'}}>
                {year >= 5 ? 'ほとんど触っていない' : 'そのまま放置…'}
              </div>
            </div>
          </Panel>
        </Stage>
      );
    }
    case 'cost':
      return (
        <Stage>
          <Panel x={460} y={250} w={1000}>
            <div style={{fontSize: 54, fontWeight: 900, textAlign: 'center', lineHeight: 1.7}}>
              毎月の対策に<br />お金をかける意味は？
            </div>
          </Panel>
        </Stage>
      );
    case 'cost2':
      return (
        <Stage>
          <Panel x={460} y={270} w={1000}>
            <div style={{display: 'flex', justifyContent: 'center', gap: 60, fontSize: 110}}>
              <span>🛡</span><span style={{color: '#64748b'}}>？</span><span>💴</span>
            </div>
            <div style={{fontSize: 44, fontWeight: 800, textAlign: 'center', color: '#64748b', marginTop: 20}}>
              分からなかった
            </div>
          </Panel>
        </Stage>
      );
    case 'whotargets':
      return (
        <Stage>
          <Panel x={360} y={260} w={1200}>
            <div style={{fontSize: 58, fontWeight: 900, textAlign: 'center', lineHeight: 1.65}}>
              「うちみたいな小さい会社のサイト、<br />誰が狙うんだろう」
            </div>
          </Panel>
        </Stage>
      );
    case 'whotargets2':
      return (
        <Stage>
          <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontSize: 200}}>🏢</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 580, textAlign: 'center',
            fontSize: 46, fontWeight: 800, color: '#94a3b8'}}>狙われるはずがない、と思っていた</div>
        </Stage>
      );
    case 'mailbounce': {
      const bounce = interpolate(t % 1.1, [0, 0.45, 1.1], [0, 620, 0]);
      return (
        <Stage title="取引先へのメール">
          <div style={{position: 'absolute', left: 260, top: 420, fontSize: 90}}>🏢</div>
          <div style={{position: 'absolute', right: 260, top: 420, fontSize: 90}}>🏭</div>
          <div style={{position: 'absolute', left: 420 + bounce, top: 430, fontSize: 84}}>✉</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center',
            fontSize: 48, fontWeight: 900, color: '#f87171'}}>送ったそばから、エラーで返ってくる</div>
        </Stage>
      );
    }
    case 'mailbounce2':
      return (
        <Stage>
          <Panel x={460} y={230} w={1000}>
            <Row icon="✉" label="送信" mark="→" color="#2563eb" delay={2} />
            <Row icon="⚠" label="エラー" mark="↩ 返却" color="#dc2626" delay={14} />
            <Row icon="✉" label="再送しても" mark="↩ 返却" color="#dc2626" delay={26} />
          </Panel>
        </Stage>
      );
    case 'servermail':
      return (
        <Stage title="慌てて確認すると">
          <Panel x={460} y={240} w={1000}>
            <div style={{fontSize: 44, fontWeight: 800, color: '#64748b'}}>レンタルサーバー会社</div>
            <div style={{fontSize: 58, fontWeight: 900, marginTop: 16}}>✉ メールが一通、来ていた</div>
          </Panel>
        </Stage>
      );
    case 'servermail2':
      return (
        <Stage>
          <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontSize: 190}}>📩</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center',
            fontSize: 48, fontWeight: 900, color: '#f87171'}}>嫌な予感がした</div>
        </Stage>
      );
    case 'spamflood':
      return (
        <Stage title="お客様のサーバーから">
          <div style={{position: 'absolute', left: 200, top: 400, fontSize: 130}}>🖥</div>
          <Envelopes count={26} color="#f87171" />
          <div style={{position: 'absolute', left: 120, top: 620, fontSize: 44, fontWeight: 900}}>うちのサーバー</div>
        </Stage>
      );
    case 'spamflood2':
      return (
        <Stage>
          <Panel x={360} y={250} w={1200}>
            <div style={{fontSize: 56, fontWeight: 900, textAlign: 'center', lineHeight: 1.65}}>
              大量の迷惑メールが<br />送信されていることを確認
            </div>
          </Panel>
        </Stage>
      );
    case 'suspended': {
      const p = pop(frame, 4);
      return (
        <Stage>
          <Panel x={460} y={230} w={1000}>
            <div style={{fontSize: 44, fontWeight: 800, color: '#64748b', textAlign: 'center'}}>レンタルサーバー会社より</div>
            <div style={{
              marginTop: 30, textAlign: 'center', fontSize: 84, fontWeight: 900, color: '#dc2626',
              border: '10px solid #dc2626', borderRadius: 18, padding: '18px 0',
              transform: `scale(${1.6 - p * 0.6}) rotate(${-6 + p * 3}deg)`, opacity: Math.min(1, p * 1.6),
            }}>利用を一時停止しました</div>
          </Panel>
        </Stage>
      );
    }
    case 'searching':
      return (
        <Stage>
          <Panel x={460} y={270} w={1000}>
            <div style={{fontSize: 54, fontWeight: 900, textAlign: 'center'}}>
              🔍 社名で検索中{'.'.repeat(1 + Math.floor(t * 3) % 3)}
            </div>
          </Panel>
        </Stage>
      );
    case 'fakepages':
      return (
        <Stage title="検索結果に並んでいたのは">
          <FakeGrid />
        </Stage>
      );
    case 'fakepages2':
      return (
        <Stage>
          <Panel x={360} y={250} w={1200}>
            <div style={{fontSize: 56, fontWeight: 900, textAlign: 'center', lineHeight: 1.65}}>
              見たこともないブランド品の<br />通販ページが、ずらっと
            </div>
          </Panel>
        </Stage>
      );
    case 'samename':
      return (
        <Stage>
          <Panel x={460} y={260} w={1000}>
            <div style={{fontSize: 56, fontWeight: 900, textAlign: 'center', lineHeight: 1.65}}>
              同名の、別会社か？
            </div>
            <div style={{fontSize: 40, fontWeight: 800, color: '#64748b', textAlign: 'center', marginTop: 18}}>
              そう思いたかった
            </div>
          </Panel>
        </Stage>
      );
    case 'ouraddress': {
      const w = interpolate(t, [0.3, 1.1], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return (
        <Stage title="でも、アドレスを見たら">
          <Panel x={360} y={270} w={1200}>
            <div style={{position: 'relative', fontSize: 72, fontWeight: 900, textAlign: 'center'}}>
              www.example-site.jp
              <div style={{position: 'absolute', left: '12%', bottom: -14, height: 12, width: `${w * 0.76}%`,
                backgroundColor: '#dc2626', borderRadius: 6}} />
            </div>
            <div style={{fontSize: 48, fontWeight: 900, color: '#dc2626', textAlign: 'center', marginTop: 44}}>
              間違いなく、うちのものだった
            </div>
          </Panel>
        </Stage>
      );
    }
    case 'person1':
    case 'person2':
    case 'person3': {
      const data = {
        person1: ['🤝', '新規の取引先', '先週、挨拶に行った'],
        person2: ['🏦', '銀行の担当者', '融資の相談をしている'],
        person3: ['🎓', '地元の学生', 'ついこないだ、応募してくれた'],
      }[kind];
      return (
        <Stage title="ここ最近のやりとり">
          <Panel x={510} y={220} w={900}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: 150}}>{data[0]}</div>
              <div style={{fontSize: 60, fontWeight: 900, marginTop: 10}}>{data[1]}</div>
              <div style={{fontSize: 40, fontWeight: 800, color: '#64748b', marginTop: 12}}>{data[2]}</div>
            </div>
          </Panel>
        </Stage>
      );
    }
    case 'everyonesearch':
      return (
        <Stage title="会う前に">
          <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontSize: 110}}>
            🤝　🏦　🎓
          </div>
          <Panel x={460} y={470} w={1000}>
            <div style={{fontSize: 54, fontWeight: 900, textAlign: 'center'}}>🔍 みんな一回は、社名を検索する</div>
          </Panel>
        </Stage>
      );
    case 'silentpeople':
      return (
        <Stage>
          <Panel x={360} y={260} w={1200}>
            <div style={{fontSize: 56, fontWeight: 900, textAlign: 'center', lineHeight: 1.65}}>
              「御社のサイト、大丈夫ですか」
            </div>
            <div style={{fontSize: 40, fontWeight: 800, color: '#64748b', textAlign: 'center', marginTop: 18}}>
              と聞いてこない人ほど
            </div>
          </Panel>
        </Stage>
      );
    case 'silentpeople2':
      return (
        <Stage>
          <div style={{position: 'absolute', left: 0, right: 0, top: 240, textAlign: 'center', fontSize: 170}}>🤐</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center',
            fontSize: 48, fontWeight: 900, color: '#94a3b8'}}>何も、言ってこない</div>
        </Stage>
      );
    case 'closescreen': {
      const close = interpolate(t, [0.6, 1.6], [1, 0.06], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return (
        <Stage>
          <div style={{
            position: 'absolute', left: 560, top: 190, width: 800, height: 520 * close,
            backgroundColor: 'rgba(252,250,244,0.97)', borderRadius: 20, overflow: 'hidden',
            boxShadow: '0 20px 55px rgba(0,0,0,0.55)',
          }}>
            <div style={{padding: '30px 40px', fontSize: 44, fontWeight: 900, color: '#1c2430'}}>
              👜 激安セール
              <div style={{fontSize: 30, color: '#dc2626', marginTop: 14}}>www.example-site.jp</div>
              <div style={{fontSize: 90, marginTop: 30}}>👜 ⌚ 👟</div>
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center',
            fontSize: 46, fontWeight: 900, color: '#94a3b8'}}>…</div>
        </Stage>
      );
    }
    case 'notargeted':
      return (
        <Stage title="業者に調べてもらったら">
          <Panel x={460} y={260} w={1000}>
            <div style={{fontSize: 56, fontWeight: 900, textAlign: 'center', lineHeight: 1.65}}>
              誰かに恨まれて<br />狙われたわけじゃなかった
            </div>
          </Panel>
        </Stage>
      );
    case 'notargeted2':
      return (
        <Stage>
          <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', fontSize: 180}}>🎯</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center',
            fontSize: 230, color: '#dc2626', fontWeight: 900}}>✕</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center',
            fontSize: 48, fontWeight: 900, color: '#94a3b8'}}>狙い撃ちでは、なかった</div>
        </Stage>
      );
    case 'botscan': {
      const scanX = interpolate(t % 1.8, [0, 1.8], [240, 1560]);
      return (
        <Stage title="自動で動くプログラムが、巡回している">
          <div style={{position: 'absolute', left: 260, top: 230, width: 1400, display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)', gap: 24}}>
            {Array.from({length: 10}).map((_, i) => (
              <div key={i} style={{
                backgroundColor: i === 7 ? 'rgba(254,226,226,0.97)' : 'rgba(252,250,244,0.92)',
                border: i === 7 ? '6px solid #dc2626' : 'none',
                borderRadius: 14, padding: '52px 0', textAlign: 'center', fontSize: 72,
              }}>🌐</div>
            ))}
          </div>
          <div style={{position: 'absolute', left: scanX, top: 200, width: 8, height: 520,
            backgroundColor: '#f87171', boxShadow: '0 0 34px #f87171', borderRadius: 4}} />
          <div style={{position: 'absolute', left: scanX - 60, top: 110, fontSize: 110}}>🤖</div>
        </Stage>
      );
    }
    case 'botscan2':
      return (
        <Stage>
          <Panel x={460} y={250} w={1000}>
            <div style={{fontSize: 56, fontWeight: 900, textAlign: 'center', lineHeight: 1.65}}>
              何年も更新されていない<br />サイトを、見つけて
            </div>
          </Panel>
        </Stage>
      );
    case 'botuse1':
      return (
        <Stage title="勝手に使われていた">
          <Panel x={460} y={240} w={1000}>
            <Row icon="👜" label="偽ページを作る" mark="✕" color="#dc2626" delay={2} />
            <Row icon="✉" label="迷惑メールの送信" mark="✕" color="#dc2626" delay={16} />
          </Panel>
        </Stage>
      );
    case 'botuse2':
      return (
        <Stage>
          <div style={{position: 'absolute', left: 240, top: 380, fontSize: 140}}>🤖</div>
          <Envelopes count={18} color="#f87171" />
          <div style={{position: 'absolute', left: 0, right: 0, top: 680, textAlign: 'center',
            fontSize: 46, fontWeight: 900, color: '#94a3b8'}}>自動で、勝手に</div>
        </Stage>
      );
    case 'recoverycost':
      return (
        <Stage title="復旧には">
          <Panel x={460} y={230} w={1000}>
            <Row icon="💴" label="お金" mark="かかった" color="#b45309" delay={2} />
            <Row icon="🕐" label="時間" mark="かかった" color="#b45309" delay={16} />
          </Panel>
        </Stage>
      );
    case 'fadingpages':
      return (
        <Stage title="検索結果から、偽ページが消えるまで">
          <FakeGrid fade={1} />
        </Stage>
      );
    case 'fadingpages2':
      return (
        <Stage>
          <Panel x={460} y={270} w={1000}>
            <div style={{fontSize: 56, fontWeight: 900, textAlign: 'center'}}>
              しばらく、時間がかかった
            </div>
          </Panel>
        </Stage>
      );
    case 'zerodata':
      return (
        <Stage>
          <Panel x={510} y={220} w={900}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: 130}}>📦</div>
              <div style={{fontSize: 60, fontWeight: 900, marginTop: 8}}>お客さんのデータ</div>
              <div style={{fontSize: 84, fontWeight: 900, color: '#64748b'}}>0件</div>
            </div>
          </Panel>
        </Stage>
      );
    case 'differentstory': {
      const p = pop(frame, 3);
      return (
        <Stage>
          <div style={{
            position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center',
            fontSize: 84, fontWeight: 900, color: '#fff',
            transform: `scale(${0.8 + p * 0.2})`, opacity: Math.min(1, p * 1.6),
          }}>でも、それとこれとは別の話だった</div>
        </Stage>
      );
    }
    case 'damage1':
      return (
        <Stage title="放っておいた結果">
          <Panel x={460} y={240} w={1000}>
            <Row icon="✉" label="普段のメール" mark="✕ 止まった" color="#dc2626" delay={2} />
            <Row icon="🏢" label="会社の名前" mark="✕ 汚れた" color="#dc2626" delay={16} />
          </Panel>
        </Stage>
      );
    case 'damage2':
      return (
        <Stage>
          <Panel x={460} y={270} w={1000}>
            <div style={{fontSize: 54, fontWeight: 900, textAlign: 'center', lineHeight: 1.65}}>
              データがなくても、<br />被害はあった
            </div>
          </Panel>
        </Stage>
      );
    case 'resolve2': {
      const p = pop(frame, 3);
      return (
        <Stage>
          <div style={{
            position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center',
            fontSize: 72, fontWeight: 900, color: '#fff', lineHeight: 1.6,
            transform: `scale(${0.85 + p * 0.15})`, opacity: Math.min(1, p * 1.6),
          }}>小さな会社でも、<br />蔑ろにしちゃいけなかった</div>
        </Stage>
      );
    }
    default:
      return null;
  }
};

const InfoCard: React.FC<{card: NonNullable<Cut['card']>}> = ({card}) => {
  const frame = useCurrentFrame();
  const p = pop(frame, 2);
  const x = card.side === 'l' ? 70 : 1920 - 70 - 640;
  return (
    <div style={{
      position: 'absolute', left: x, top: 84, width: 640,
      transform: `translateY(${(1 - p) * 36}px) scale(${0.95 + p * 0.05})`,
      opacity: Math.min(1, p * 1.6),
      backgroundColor: 'rgba(252,250,244,0.95)', borderRadius: 20,
      padding: '28px 36px', boxShadow: '0 18px 50px rgba(0,0,0,0.5)',
      fontFamily: FONT, color: '#1c2430',
      borderTop: `10px solid ${card.color ?? '#334155'}`,
    }}>
      <div style={{fontSize: 42, fontWeight: 900, lineHeight: 1.4, color: card.color ?? '#1c2430'}}>{card.title}</div>
      {(card.lines ?? []).map((ln, i) => (
        <div key={i} style={{fontSize: 37, fontWeight: 800, lineHeight: 1.55, marginTop: 8}}>{ln}</div>
      ))}
    </div>
  );
};

const CutView: React.FC<{cut: Cut; dur: number}> = ({cut, dur}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = Math.min(1, t / dur);
  if (cut.kind === 'clip') {
    return (
      <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile(`clip${cut.src}.mp4`)}
          trimBefore={Math.round((cut.trim ?? 0) * FPS)}
          volume={cut.volume ?? 0}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
        {cut.overlay ? <Overlay kind={cut.overlay} /> : null}
      </AbsoluteFill>
    );
  }
  if (cut.kind === 'diagram') {
    return (
      <AbsoluteFill style={{backgroundColor: '#0b101c', overflow: 'hidden'}}>
        {cut.overlay ? <Overlay kind={cut.overlay} /> : null}
      </AbsoluteFill>
    );
  }
  const scale = interpolate(p, [0, 1], cut.scale ?? [1.0, 1.06]);
  const x = interpolate(p, [0, 1], cut.x ?? [0, 0]);
  const y = interpolate(p, [0, 1], cut.y ?? [0, 0]);
  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      <Img src={staticFile(IMG[cut.src])} style={{
        width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top',
        transform: `scale(${cut.flip ? -scale : scale}, ${scale}) translate(${x}%, ${y}%)`,
      }} />
      {cut.overlay ? <Overlay kind={cut.overlay} /> : null}
      {cut.card ? <InfoCard card={cut.card} /> : null}
    </AbsoluteFill>
  );
};

const Subtitle: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const p = pop(frame, 0);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 46, pointerEvents: 'none'}}>
      <div style={{
        opacity: Math.min(1, p * 1.8),
        transform: `translateY(${(1 - p) * 18}px)`,
        maxWidth: 1620, padding: '18px 38px',
        backgroundColor: 'rgba(8,10,16,0.66)', borderRadius: 16,
        color: '#fff', fontFamily: '"Noto Serif CJK JP", serif', fontWeight: 700,
        fontSize: text.length > 55 ? 40 : 46, lineHeight: 1.5, textAlign: 'center',
        textShadow: '0 2px 10px rgba(0,0,0,0.8)',
      }}>{text}</div>
    </AbsoluteFill>
  );
};

export const AnimeStorySite: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const fadeIn = interpolate(t, [0, 0.5], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fadeOut = interpolate(t, [TOTAL - 1.4, TOTAL - 0.15], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {SEGS.map((seg, si) => {
        const start = STARTS[si];
        let cutAcc = 0;
        const cuts = seg.cuts.map((cut, ci) => {
          const frac = cut.frac ?? (1 - seg.cuts.slice(0, ci).reduce((a, c) => a + (c.frac ?? 0), 0));
          const dur = seg.dur * frac;
          const from = start + cutAcc;
          cutAcc += dur;
          return (
            <Sequence key={ci} from={Math.round(from * FPS)} durationInFrames={Math.ceil(dur * FPS) + 2}>
              <CutView cut={cut} dur={dur} />
            </Sequence>
          );
        });
        return (
          <React.Fragment key={seg.id}>
            {cuts}
            <Sequence from={Math.round(start * FPS)} durationInFrames={Math.ceil(seg.dur * FPS)}>
              <Subtitle text={seg.sub} />
            </Sequence>
            {seg.audio ? (
              <Sequence from={Math.round(start * FPS)} durationInFrames={Math.ceil((seg.dur + 0.2) * FPS)}>
                <Audio src={staticFile(`audio-fixed/${seg.audio}.mp3`)} />
              </Sequence>
            ) : null}
            {seg.sfx ? (
              <Sequence from={Math.round(start * FPS)} durationInFrames={Math.ceil(1.8 * FPS)}>
                <Audio src={staticFile(seg.sfx)} volume={0.5} />
              </Sequence>
            ) : null}
          </React.Fragment>
        );
      })}
      <AbsoluteFill style={{
        background: 'radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.38) 100%)',
        pointerEvents: 'none',
      }} />
      <AbsoluteFill style={{
        background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 24%)',
        pointerEvents: 'none',
      }} />
      <Audio src={staticFile('bgm.wav')} volume={0.32} />
      <AbsoluteFill style={{backgroundColor: '#000', opacity: Math.max(fadeIn, fadeOut), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
