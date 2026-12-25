import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import durations from '../durations.json';
import durationsNew from '../durations-new.json';

export const FPS = 30;
const GAP = 0.14;
const D = {...(durations as Record<string, number>), ...(durationsNew as Record<string, number>)};

const IMG = [
  'media-generation-anime-scene1-office-0-4183e8e7-ecef-41e1-a6a4-69d668484310.webp',
  'media-generation-anime-scene2-phonecall-0-05381f8e-4ad2-429d-b958-de865b69fa35.webp',
  'media-generation-anime-scene3-contract-0-d57a30c0-df66-456d-882f-78d0c853cd1a.webp',
  'media-generation-anime-scene4-apology-0-6396539d-7eca-4649-b4c5-2d5f4c0eaa75.webp',
  'media-generation-scene5-recovery-0-e807a32b-fd56-4c3f-8e60-217d7220e285.webp',
  'media-generation-scene6-client-0-40a3bbc4-9834-4b51-ad7a-15cdf6518f1f.webp',
  'media-generation-scene7-expert-0-9f607e40-0d3f-406d-83b4-d54b4120b25d.webp',
  'media-generation-scene8-morning-0-5f28cd51-1034-4ed2-bcd1-76fa4b3572bc.webp',
];

type Cut = {
  kind: 'clip' | 'img';
  src: number; // clip index 1-4 or image index 0-3
  trim?: number; // clip start seconds
  volume?: number;
  scale?: [number, number];
  x?: [number, number];
  y?: [number, number];
  overlay?: string;
  frac?: number; // fraction of segment
};

type Seg = {
  id: string;
  dur: number;
  sub: string;
  audio?: string; // narration file id
  sfx?: string;
  cuts: Cut[];
};

const img = (src: number, scale: [number, number], x: [number, number], y: [number, number], overlay?: string, frac?: number): Cut => ({
  kind: 'img', src, scale, x, y, overlay, frac,
});
const clip = (src: number, trim: number, volume: number, overlay?: string, frac?: number): Cut => ({
  kind: 'clip', src, trim, volume, overlay, frac,
});

const SEGS: Seg[] = [
  {id: '00', dur: 4.6, sub: 'Webの保守料は、毎月ちゃんと払っていた。', cuts: [clip(8, 1.9, 1.2)]},
  {id: '01', dur: D['n01'], sub: '本業のことで手一杯だったから、プロにお金を払って任せておけばそれでいいと思っていた。', audio: 'n01',
    cuts: [img(0, [1.25, 1.38], [4, 2], [0, -1], 'chips', 0.52), img(0, [1.45, 1.3], [-8, -6], [-2, -1], 'webchip')]},
  {id: '02', dur: D['n02'], sub: '実際、何年も何の問題もなく動いていた。', audio: 'n02', sfx: 'sfx-stamp.wav',
    cuts: [img(0, [1.15, 1.05], [-4, -2], [-1, 0], 'calendar')]},
  {id: '03', dur: D['n03'], sub: '連絡が入ったのは、何でもない平日の昼だった。', audio: 'n03', sfx: 'sfx-ring.wav',
    cuts: [img(0, [1.3, 1.42], [-6, -8], [-2, -3], 'incoming')]},
  {id: '04', dur: D['n04'], sub: 'うちのサイトから情報が漏れている可能性がある、という一報だった。', audio: 'n04', sfx: 'sfx-alert.wav',
    cuts: [img(1, [1.0, 1.05], [0, -0.5], [0, 0.3], 'alert', 0.52), img(1, [1.06, 1.1], [-0.5, -1], [0.3, 0.5], 'leak')]},
  {id: '05', dur: D['n05'], sub: 'すぐに、ずっと頼んでいる制作会社に電話を入れた。', audio: 'n05',
    cuts: [clip(9, 0.2, 0, 'calling')]},
  {id: '06a', dur: 4.4, sub: '「うち、保守で毎月お金払ってますよね」と聞くと、電話口で少し間が空いた。',
    cuts: [clip(9, 0.3, 1)]},
  {id: '06b', dur: D['n06b'], sub: '「うち、保守で毎月お金払ってますよね」と聞くと、電話口で少し間が空いた。', audio: 'n06b',
    cuts: [img(1, [1.05, 1.1], [-0.5, -1], [0.3, 0.5], 'silence')]},
  {id: '07', dur: D['n07'], sub: '「うちで見てるのは、サーバーの管理とバックアップ、あと更新作業まででして。', audio: 'n07',
    cuts: [img(1, [1.08, 1.03], [-1, 0], [0.4, 0.2], 'scope1', 0.55), img(1, [1.03, 1.07], [0, -0.5], [0.2, 0.4], 'scope1b')]},
  {id: '08', dur: D['n08'], sub: 'セキュリティの対策までは、契約に入ってないんです」', audio: 'n08', sfx: 'sfx-stamp.wav',
    cuts: [img(1, [1.03, 1.07], [0, -0.5], [0.2, 0.4], 'scope2', 0.55), img(1, [1.08, 1.12], [-0.5, -1], [0.4, 0.5], 'scope2b')]},
  {id: '09', dur: D['n09'], sub: 'その夜、事務所で昔の見積書と契約書を引っ張り出した。', audio: 'n09', sfx: 'sfx-paper.wav',
    cuts: [clip(3, 0.2, 0.25)]},
  {id: '10a', dur: D['n10a'], sub: 'たしかに、書いてあったのは「サイト運用・保守管理」の一行だけだった。', audio: 'n10a',
    cuts: [img(2, [1.5, 1.65], [3, 2], [5, 6], 'contractline')]},
  {id: '10b', dur: 2.7, sub: 'たしかに、書いてあったのは「サイト運用・保守管理」の一行だけだった。',
    cuts: [clip(3, 4.3, 1, 'quote')]},
  {id: '10c', dur: D['n10c'], sub: 'たしかに、書いてあったのは「サイト運用・保守管理」の一行だけだった。', audio: 'n10c',
    cuts: [img(2, [1.7, 1.55], [2, 0], [6, 4], 'oneline')]},
  {id: '11', dur: D['n11'], sub: '誰かに騙されたわけじゃなかった。', audio: 'n11',
    cuts: [img(2, [1.45, 1.6], [-3, -4], [-4, -5], 'notfooled')]},
  {id: '12', dur: D['n12'], sub: '結局、しばらくサイトを止めることになり、仕事そっちのけで対応に追われた。', audio: 'n12',
    cuts: [img(4, [1.02, 1.1], [0, -1], [0, 0], 'clock', 0.5), img(4, [1.16, 1.22], [-3.5, -4.5], [1, 0.5], 'stopped')]},
  {id: '13', dur: D['n13'], sub: 'いちばんきつかったのは、取引先からの電話だった。', audio: 'n13', sfx: 'sfx-ring.wav',
    cuts: [img(4, [1.1, 1.18], [-2, -3], [0, -1], 'calls')]},
  {id: '14a', dur: D['n14a'] + 0.25, sub: '「原因っていつ分かるんですか」', audio: 'n14a', sfx: 'sfx-ring.wav',
    cuts: [clip(6, 0.3, 0, 'call1')]},
  {id: '14b', dur: D['n14b'] + 0.25, sub: '「うちの連絡先、大丈夫ですよね」', audio: 'n14b', sfx: 'sfx-ring.wav',
    cuts: [img(4, [1.18, 1.26], [-4, -5], [0, -1], 'call2')]},
  {id: '14c', dur: D['n14c'] + 0.25, sub: '「経緯をまとめたもの、出してもらえますか」', audio: 'n14c', sfx: 'sfx-ring.wav',
    cuts: [clip(6, 3.2, 0, 'call3')]},
  {id: '15', dur: D['n15'], sub: '聞かれても、「今、業者に確認させてください」と繰り返すしかなかった。', audio: 'n15',
    cuts: [img(5, [1.32, 1.42], [-8, -9], [-1, -2], 'answer', 0.55), img(5, [1.42, 1.5], [-9, -10], [-2, -3], 'nowords')]},
  {id: '16', dur: D['n16'], sub: 'あとから別の会社に相談したら、こう言われた。', audio: 'n16',
    cuts: [img(6, [1.02, 1.09], [0, 0], [0, 0], 'expert')]},
  {id: '17a', dur: 5.0, sub: '「全部やり直す必要はないですよ。まず今の業者さんにどこまで入っているか確認して、足りない分だけ足せばいいんです」',
    cuts: [clip(10, 0.1, 1, undefined, 0.55), img(6, [1.3, 1.38], [6, 7], [-1, -2], 'simple2')]},
  {id: '17b', dur: D['n17b'], sub: '「全部やり直す必要はないですよ。まず今の業者さんにどこまで入っているか確認して、足りない分だけ足せばいいんです」', audio: 'n17b',
    cuts: [img(6, [1.05, 1.1], [0, -1], [0, 0], 'checklist1', 0.36), img(6, [1.1, 1.1], [0, 0], [0, 0], 'full2', 0.32), img(6, [1.1, 1.1], [0, 0], [0, 0], 'full3')]},
  {id: '18', dur: D['n18'], sub: 'サボっていたわけじゃなかった。', audio: 'n18', sfx: 'sfx-stamp.wav',
    cuts: [img(7, [1.02, 1.07], [0, 1], [0, 0], 'stamp1')]},
  {id: '19', dur: D['n19'], sub: 'お金をケチったつもりもなかった。', audio: 'n19', sfx: 'sfx-stamp.wav',
    cuts: [img(7, [1.1, 1.16], [3, 4], [1, 0], 'stamp2')]},
  {id: '20', dur: D['n20'], sub: 'ただ、毎月払っているんだから、そういうのも全部そっちで見てくれているものだと勝手に思い込んでいただけだった。', audio: 'n20',
    cuts: [img(7, [1.0, 1.05], [0, 0], [0, 0], 'gap', 0.45), img(7, [1.08, 1.14], [-2, -3], [0, -1], 'gap2')]},
  {id: '21', dur: D['n21'], sub: 'それ以来、外に頼んでいるものは「どこまで入っていますか」と、一度は聞くようにしている。', audio: 'n21',
    cuts: [img(7, [1.05, 1.1], [-1, -2], [0, 0], 'askonce', 0.55), img(7, [1.1, 1.05], [-2, -1], [0, 0], 'calm')]},
  {id: '22', dur: D['n22'] + 0.9, sub: '知らないまま全部任せた気になっていたころより、ずっと気持ちが楽になった。', audio: 'n22',
    cuts: [img(7, [1.06, 1.02], [0, 0], [0, 0], 'relief', 0.55), img(7, [1.02, 1.0], [0, 0], [0, 0])]},
];

// compute starts
let acc = 0.25;
const STARTS = SEGS.map((s) => {
  const st = acc;
  acc += s.dur + GAP;
  return st;
});
export const TOTAL = acc + 0.3;
export const TOTAL_FRAMES = Math.ceil(TOTAL * FPS);

const pop = (frame: number, delay = 0) =>
  spring({frame: frame - delay, fps: FPS, config: {damping: 13, stiffness: 180, mass: 0.7}});

const Chip: React.FC<{x: number; y: number; delay: number; color: string; children: React.ReactNode; size?: number}> = ({x, y, delay, color, children, size = 40}) => {
  const frame = useCurrentFrame();
  const p = pop(frame, delay);
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      transform: `scale(${p}) rotate(${(1 - p) * -4}deg)`,
      opacity: Math.min(1, p * 1.5),
      backgroundColor: color, color: '#fff', fontWeight: 800, fontSize: size,
      fontFamily: '"Noto Sans CJK JP", sans-serif',
      padding: '14px 30px', borderRadius: 999,
      boxShadow: '0 10px 30px rgba(0,0,0,0.45)', whiteSpace: 'nowrap',
    }}>{children}</div>
  );
};

const Card: React.FC<{x: number; y: number; delay: number; w?: number; children: React.ReactNode}> = ({x, y, delay, w = 560, children}) => {
  const frame = useCurrentFrame();
  const p = pop(frame, delay);
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w,
      transform: `translateY(${(1 - p) * 50}px) scale(${0.92 + p * 0.08})`,
      opacity: Math.min(1, p * 1.6),
      backgroundColor: 'rgba(252,250,244,0.96)', borderRadius: 20,
      padding: '30px 36px', boxShadow: '0 18px 50px rgba(0,0,0,0.5)',
      fontFamily: '"Noto Sans CJK JP", sans-serif', color: '#1c2430',
    }}>{children}</div>
  );
};

const Overlay: React.FC<{kind: string}> = ({kind}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  switch (kind) {
    case 'chips':
      return (<>
        <Chip x={90} y={80} delay={2} color="#2563eb">本業で手一杯</Chip>
        <Chip x={90} y={190} delay={14} color="#0891b2">プロにお金を払う</Chip>
        <Chip x={90} y={300} delay={26} color="#7c3aed">本業に集中</Chip>
      </>);
    case 'webchip':
      return <Chip x={1080} y={90} delay={2} color="#059669">プロに任せておけばいい</Chip>;
    case 'check':
      return (<>
        <Chip x={90} y={90} delay={4} color="#059669" size={46}>✓ 任せておけば大丈夫</Chip>
      </>);
    case 'calendar': {
      const month = Math.min(12, 1 + Math.floor(t * 5));
      return (
        <Card x={110} y={70} delay={0} w={430}>
          <div style={{fontSize: 34, fontWeight: 700, color: '#64748b'}}>保守料の支払い</div>
          <div style={{fontSize: 110, fontWeight: 900, lineHeight: 1.15}}>{month}月</div>
          <div style={{fontSize: 40, fontWeight: 800, color: '#059669'}}>✓ 支払い済み</div>
        </Card>
      );
    }
    case 'incoming': {
      const shake = Math.sin(t * 40) * 4;
      return (
        <div style={{position: 'absolute', right: 110, top: 80, transform: `translateX(${shake}px)`}}>
          <Card x={0} y={0} delay={0} w={500}>
            <div style={{fontSize: 38, fontWeight: 800}}>📞 着信中…</div>
            <div style={{fontSize: 32, color: '#64748b', marginTop: 8}}>平日の昼</div>
          </Card>
        </div>
      );
    }
    case 'alert':
      return <Chip x={90} y={80} delay={2} color="#dc2626" size={48}>⚠ サイトに不具合</Chip>;
    case 'leak':
      return <Chip x={90} y={80} delay={2} color="#991b1b" size={48}>情報が漏れている可能性</Chip>;
    case 'calling':
      return <Chip x={90} y={80} delay={2} color="#2563eb">制作会社へ電話</Chip>;
    case 'silence':
      return (
        <div style={{position: 'absolute', right: 160, top: 110, fontSize: 90, fontWeight: 900, color: '#fff',
          textShadow: '0 4px 24px rgba(0,0,0,0.8)', opacity: interpolate(t, [0.2, 0.8], [0, 1], {extrapolateRight: 'clamp'})}}>
          ……
        </div>
      );
    case 'scope1':
      return (
        <Card x={80} y={70} delay={2} w={590}>
          <div style={{fontSize: 34, fontWeight: 700, color: '#64748b'}}>契約の範囲</div>
          <div style={{fontSize: 42, fontWeight: 900, marginTop: 10, whiteSpace: 'nowrap'}}>サーバー管理・更新作業</div>
          <div style={{fontSize: 40, fontWeight: 800, color: '#059669', marginTop: 12}}>✓ 含まれている</div>
        </Card>
      );
    case 'scope2':
      return (
        <Card x={80} y={70} delay={2} w={590}>
          <div style={{fontSize: 34, fontWeight: 700, color: '#64748b'}}>契約の範囲</div>
          <div style={{fontSize: 42, fontWeight: 900, marginTop: 10, whiteSpace: 'nowrap'}}>セキュリティ対策</div>
          <div style={{fontSize: 44, fontWeight: 900, color: '#dc2626', marginTop: 12}}>✕ 入っていない</div>
        </Card>
      );
    case 'contractline':
    case 'oneline': {
      const w = interpolate(t, [0.15, 0.9], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return (
        <Card x={980} y={90} delay={0} w={760}>
          <div style={{fontSize: 32, fontWeight: 700, color: '#64748b'}}>契約書</div>
          <div style={{position: 'relative', fontSize: 52, fontWeight: 900, marginTop: 14, display: 'inline-block'}}>
            サイト運用・保守管理
            <div style={{position: 'absolute', left: 0, bottom: -8, height: 10, width: `${w}%`, backgroundColor: '#f59e0b', borderRadius: 5}} />
          </div>
          <div style={{fontSize: 34, color: '#64748b', marginTop: 26}}>書いてあったのは、この一行だけ</div>
        </Card>
      );
    }
    case 'quote':
      return null;
    case 'notfooled':
      return <Chip x={100} y={90} delay={3} color="#334155" size={46}>騙されたわけじゃない</Chip>;
    case 'clock': {
      const deg = t * 260;
      return (
        <div style={{position: 'absolute', right: 130, top: 80, width: 230, height: 230, borderRadius: '50%',
          backgroundColor: 'rgba(252,250,244,0.95)', boxShadow: '0 16px 44px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: '50%', top: '50%', width: 10, height: 88, marginLeft: -5,
            backgroundColor: '#1c2430', borderRadius: 5, transformOrigin: '50% 0%', transform: `rotate(${deg + 180}deg)`}} />
          <div style={{position: 'absolute', left: '50%', top: '50%', width: 14, height: 62, marginLeft: -7,
            backgroundColor: '#dc2626', borderRadius: 7, transformOrigin: '50% 0%', transform: `rotate(${deg * 0.2 + 180}deg)`}} />
          <div style={{position: 'absolute', left: '50%', top: '50%', width: 22, height: 22, marginLeft: -11, marginTop: -11,
            borderRadius: '50%', backgroundColor: '#1c2430'}} />
        </div>
      );
    }
    case 'stopped':
      return <Chip x={100} y={90} delay={2} color="#991b1b" size={48}>サイト停止 → 対応に追われる</Chip>;
    case 'question':
      return (
        <Card x={880} y={80} delay={2} w={860}>
          <div style={{fontSize: 44, fontWeight: 900, lineHeight: 1.45}}>「毎月お金を払っていたのに、<br />誰も見張っていなかったんですか」</div>
        </Card>
      );
    case 'nowords':
      return <Chip x={100} y={90} delay={4} color="#334155" size={46}>繰り返すしかなかった</Chip>;
    case 'expert':
      return <Chip x={720} y={70} delay={2} color="#b45309" size={46}>別の会社に相談</Chip>;
    case 'simple':
      return <Chip x={700} y={70} delay={2} color="#059669" size={46}>こう言われた</Chip>;
    case 'checklist1':
      return (
        <Card x={640} y={60} delay={2} w={640}>
          <div style={{fontSize: 36, fontWeight: 800, color: '#64748b'}}>やることは、これだけ</div>
          <div style={{fontSize: 48, fontWeight: 900, marginTop: 16}}>全部やり直す必要はない</div>
        </Card>
      );
    case 'checklist2':
      return (
        <Card x={100} y={80} delay={2} w={760}>
          <div style={{fontSize: 44, fontWeight: 900, lineHeight: 1.7}}>
            <div>☐ 契約書</div>
            <div>☐ 今の状態</div>
          </div>
        </Card>
      );
    case 'checklist3':
      return (
        <Card x={100} y={80} delay={2} w={820}>
          <div style={{fontSize: 44, fontWeight: 900, lineHeight: 1.7}}>
            <div style={{color: '#059669'}}>☑ 契約書</div>
            <div style={{color: '#059669'}}>☑ 今の状態</div>
            <div style={{color: '#dc2626'}}>☑ 抜けている場所を確かめる</div>
          </div>
        </Card>
      );
    case 'stamp1':
      return <Chip x={100} y={90} delay={2} color="#059669" size={48}>サボっていたわけじゃない</Chip>;
    case 'stamp2':
      return <Chip x={100} y={90} delay={2} color="#059669" size={48}>ケチったつもりもなかった</Chip>;
    case 'gap':
      return (<>
        <Chip x={90} y={80} delay={2} color="#2563eb" size={44}>毎月払っているんだから</Chip>
        <Chip x={90} y={200} delay={20} color="#b45309" size={44}>全部見てくれているはず</Chip>
      </>);
    case 'gap2':
      return <Chip x={100} y={90} delay={2} color="#991b1b" size={48}>勝手に思い込んでいた</Chip>;
    case 'askonce':
      return <Chip x={100} y={90} delay={2} color="#059669" size={46}>一度は聞くようにしている</Chip>;
    case 'calm':
      return (
        <div style={{position: 'absolute', left: 90, width: 1050, top: 90, textAlign: 'left',
          fontFamily: '"Noto Serif CJK JP", serif', fontSize: 54, fontWeight: 800, color: '#22304a',
          textShadow: '0 2px 18px rgba(255,255,255,0.9), 0 0 6px rgba(255,255,255,0.9)',
          opacity: interpolate(t, [0.4, 1.4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          「どこまで入っていますか」
        </div>
      );
    case 'scope1b':
      return <Chip x={80} y={80} delay={2} color="#059669" size={44}>✓ バックアップも含む</Chip>;
    case 'calls':
      return <Chip x={90} y={80} delay={2} color="#991b1b" size={46}>📞 取引先からの電話</Chip>;
    case 'call1':
    case 'call2':
    case 'call3': {
      const n = kind === 'call1' ? '1本目' : kind === 'call2' ? '2本目' : '3本目';
      const shake = Math.sin(t * 40) * 4;
      return (
        <div style={{position: 'absolute', left: 640, top: 60, transform: `translateX(${shake}px)`}}>
          <Card x={0} y={0} delay={0} w={470}>
            <div style={{fontSize: 38, fontWeight: 800}}>📞 着信中… {n}</div>
            <div style={{fontSize: 32, color: '#64748b', marginTop: 8}}>取引先</div>
          </Card>
        </div>
      );
    }
    case 'answer':
      return <Chip x={90} y={80} delay={2} color="#334155" size={44}>「業者に確認させてください」</Chip>;
    case 'relief':
      return <Chip x={90} y={80} delay={2} color="#059669" size={46}>気持ちが楽になった</Chip>;
    case 'focus':
      return <Chip x={90} y={90} delay={2} color="#2563eb" size={46}>本業に集中</Chip>;
    case 'scope2b':
      return <Chip x={80} y={80} delay={2} color="#dc2626" size={48}>✕ 契約の範囲外</Chip>;
    case 'client':
      return <Chip x={90} y={80} delay={2} color="#991b1b" size={46}>取引先からの電話</Chip>;
    case 'question2':
      return null;
    case 'simple2':
      return <Chip x={620} y={70} delay={2} color="#059669" size={46}>全部やり直す必要はない</Chip>;
    case 'full2':
    case 'full3': {
      const done = kind === 'full3';
      return (
        <AbsoluteFill style={{backgroundColor: 'rgba(10,14,22,0.88)', justifyContent: 'center', alignItems: 'center'}}>
          <div style={{width: 980, backgroundColor: 'rgba(252,250,244,0.98)', borderRadius: 28,
            padding: '56px 72px', boxShadow: '0 24px 70px rgba(0,0,0,0.6)',
            fontFamily: '"Noto Sans CJK JP", sans-serif', color: '#1c2430',
            opacity: interpolate(t, [0, 0.35], [0, 1], {extrapolateRight: 'clamp'}),
            transform: `translateY(${interpolate(t, [0, 0.35], [36, 0], {extrapolateRight: 'clamp'})}px)`}}>
            <div style={{fontSize: 36, fontWeight: 800, color: '#64748b'}}>確認して、足りない分だけ足す</div>
            <div style={{fontSize: 58, fontWeight: 900, lineHeight: 1.75, marginTop: 18}}>
              <div style={{color: done ? '#059669' : '#1c2430'}}>{done ? '☑' : '☐'} 今の契約の範囲</div>
              <div style={{color: done ? '#059669' : '#1c2430'}}>{done ? '☑' : '☐'} 足りない分</div>
              <div style={{color: done ? '#dc2626' : '#94a3b8'}}>{done ? '☑' : '☐'} 足すだけ</div>
            </div>
          </div>
        </AbsoluteFill>
      );
    }
    default:
      return null;
  }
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
  const scale = interpolate(p, [0, 1], cut.scale ?? [1.1, 1.2]);
  const x = interpolate(p, [0, 1], cut.x ?? [0, 0]);
  const y = interpolate(p, [0, 1], cut.y ?? [0, 0]);
  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      <Img src={staticFile(IMG[cut.src])} style={{
        width: '100%', height: '100%', objectFit: 'cover',
        transform: `scale(${scale}) translate(${x}%, ${y}%)`,
      }} />
      {cut.overlay ? <Overlay kind={cut.overlay} /> : null}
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

export const AnimeStoryV2: React.FC = () => {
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
                <Audio src={staticFile(seg.audio.startsWith('n') ? `audio/new/${seg.audio}.mp3` : `audio/${seg.audio.includes('.') ? seg.audio : seg.audio + '.mp3'}`)} />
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

export const CUT_COUNT = SEGS.reduce((a, s) => a + s.cuts.length, 0);
