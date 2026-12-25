import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import durations from '../durations-fixed.json';

export const FPS = 30;
const GAP = 0.14;
const D = durations as Record<string, number>;
const IMG = [
  'media-generation-ec1-opening-woman-0-86cbb96f-99c7-4a2b-8aea-99de502ecacc.webp',
  'media-generation-ec2-email-woman-0-469994a5-af69-482b-8ec2-b80c618351f3.webp',
  'media-generation-ec3-investigation-woman-0-b6b1e70d-83fc-434b-b915-50e2bfb15576.webp',
  'media-generation-ec4-apology-woman-v2-0-d5ea3ba0-59a0-46e0-ba53-d6fa2414b255.webp',
  'media-generation-ec5-closing-woman-v2-0-2ab9c25f-5145-455a-a92d-0e916e7ac2cd.webp',
];

type Cut = {kind: 'clip'|'img'|'diagram'|'mix'; src?: number; trim?: number; volume?: number;
  scale?: [number, number]; x?: [number, number]; y?: [number, number]; overlay?: string; frac?: number; side?: 'l'|'r'};
type Seg = {id: string; dur: number; sub: string; audio?: string; sfx?: string; cuts: Cut[]};
const img = (src: number, scale: [number,number], x: [number,number], y: [number,number], overlay?: string, frac?: number): Cut =>
  ({kind: 'img', src, scale, x, y, overlay, frac});
const clip = (src: number, trim: number, volume: number, overlay?: string, frac?: number): Cut =>
  ({kind: 'clip', src, trim, volume, overlay, frac});
const dia = (overlay: string, frac?: number): Cut => ({kind: 'diagram', overlay, frac});
/* diagram panel beside the character, who stays on screen */
const mix = (src: number, overlay: string, side: 'l'|'r', frac?: number,
  scale: [number,number] = [1.04,1.07], x?: [number,number]): Cut =>
  ({kind: 'mix', src, overlay, side, frac, scale,
    x: x ?? (side==='r' ? [-9,-9] : [5,5]), y: [0,0]});

const SEGS: Seg[] = [
  {id:'00', dur:3.95, sub:'決済は、外部のサービスを使っていた。', cuts:[clip(1,1.85,1.15)]},
  {id:'01', dur:D['01'], sub:'だから、うちのサイトには決済に関わる個人情報は残らない。', audio:'01',
    cuts:[mix(0,'flow-safe','r',0.55), img(0,[1.0,1.06],[0,0],[0,0],'nodata')]},
  {id:'02', dur:D['02'], sub:'データさえ置いておかなければ、そもそも盗まれるものはないし、それだけで十分だと思っていた。', audio:'02', sfx:'sfx-stamp.wav',
    cuts:[img(0,[1.06,1.02],[1,0],[0,0],'enough',0.5), mix(0,'vault-empty','r',undefined,[1.1,1.12],[-8,-8])]},
  {id:'03', dur:D['03'], sub:'ある朝、メールボックスを開くと、契約している決済代行会社から連絡が来ていた。', audio:'03',
    cuts:[img(1,[1.0,1.03],[0,0],[0,0],'morning',0.5), clip(2,0.2,0.6,'mailfrom')]},
  {id:'04', dur:D['04'], sub:'「貴社のサイトを利用されたお客様で、不正利用が続けて起きています」', audio:'04', sfx:'sfx-alert.wav',
    cuts:[img(1,[1.03,1.0],[0,0],[0,0],'mailfrom',0.55), clip(2,2.6,0.6,'fraud')]},
  {id:'05', dur:D['05'], sub:'最初は意味が分からなかった。', audio:'05',
    cuts:[img(1,[1.0,1.03],[0,0],[0,0],'confused')]},
  {id:'06', dur:D['06'], sub:'「うちは外部のサービスを使っているから、そういう個人情報は持っていないはずです」と折り返した。', audio:'06',
    cuts:[img(3,[1.0,1.03],[0,0],[0,0],'reply',0.5), mix(3,'flow-safe2','r')]},
  {id:'07', dur:D['07'], sub:'けれど、専門の業者に調べてもらったら、サーバーに保存してあったデータが抜かれたんじゃなかった。', audio:'07',
    cuts:[clip(3,0.2,0,'investigate',0.55), mix(2,'server-not','l')]},
  {id:'08', dur:D['08'], sub:'買い物の途中で表示される画面が書き換えられていて、お客さんが打ち込んだ個人情報が、そのまま外に送られていた。', audio:'08', sfx:'sfx-alert.wav',
    cuts:[mix(2,'skim1','l',0.34), mix(2,'skim2','l',0.33,[1.08,1.1],[6,6]), mix(2,'skim3','l',undefined,[1.12,1.14],[7,7])]},
  {id:'09', dur:D['09'], sub:'見た目はいつも通り動いていたから、誰も気づけなかった。', audio:'09',
    cuts:[mix(2,'normal-look','l',0.55), img(2,[1.0,1.05],[0,0],[0,0],'nobody')]},
  {id:'10', dur:D['10'], sub:'結局、しばらくネットショップを止めて、該当するお客さんにお詫びのメールを送った。', audio:'10',
    cuts:[img(3,[1.0,1.03],[0,0],[0,0],'shopstop',0.5), mix(3,'apology-mail','r')]},
  {id:'11', dur:D['11'], sub:'電話をかけてきたお客さんに「じゃあ、どこで漏れたんですか」と聞かれても、こっちも仕組みの話までうまく説明できない。', audio:'11', sfx:'sfx-ring.wav',
    cuts:[img(3,[1.02,1.05],[0,0],[0,0],'where',0.34), mix(3,'explain-fail','r',0.33,[1.08,1.1],[-8,-8]), img(3,[1.08,1.04],[2,1],[0,0],'noexplain')]},
  {id:'12', dur:D['12'], sub:'外部のサービスを使っているとか、サイトにデータは残していないとか、そんな話はお客さんからしたら関係ない。', audio:'12',
    cuts:[mix(3,'excuses','r',0.5), img(3,[1.04,1.01],[1,0],[0,0],'irrelevant')]},
  {id:'13', dur:D['13'], sub:'個人情報を打ち込んだのは、間違いなくうちのサイトだった。', audio:'13', sfx:'sfx-stamp.wav',
    cuts:[mix(0,'our-site','r',0.55), img(0,[1.04,1.0],[0,0],[0,0],'oursite')]},
  {id:'14', dur:D['14'], sub:'あとから振り返っても、素人の自分が画面を眺めていたところで、気づけたはずがない。', audio:'14',
    cuts:[img(0,[1.02,1.05],[0,0],[0,0],'stare',0.5), mix(0,'magnifier','r')]},
  {id:'15', dur:D['15'], sub:'何ひとつ変わっていないように見えていたんだから。', audio:'15',
    cuts:[mix(0,'unchanged','r',undefined,[1.08,1.05],[-7,-7])]},
  {id:'16', dur:D['16'], sub:'外部のサービスを使っていたこと自体は、間違っていなかった。', audio:'16',
    cuts:[img(4,[1.0,1.05],[0,0],[0,0],'notwrong',0.55), mix(4,'flow-safe3','r')]},
  {id:'17', dur:D['17'], sub:'でも、それで終わりにしてよかったわけじゃなかった。', audio:'17',
    cuts:[img(4,[1.02,1.05],[0,0],[0,0],'notend')]},
  {id:'18', dur:D['18'], sub:'セキュリティ対策って、うちみたいな小さな会社でも、決して蔑ろにしちゃいけなかったんだ。', audio:'18', sfx:'sfx-stamp.wav',
    cuts:[mix(4,'resolve','r',0.5), img(4,[1.05,1.02],[0,0],[0,0],'security')]},
  {id:'19', dur:D['19']+0.9, sub:'あの一件で、それが骨身に染みて分かった。', audio:'19',
    cuts:[img(4,[1.04,1.0],[0,0],[0,0],'learned',0.6), img(4,[1.0,1.0],[0,0],[0,0])]},
];

let acc = 0.25;
const STARTS = SEGS.map((s) => { const st = acc; acc += s.dur + GAP; return st; });
export const TOTAL = acc + 0.3;
export const TOTAL_FRAMES = Math.ceil(TOTAL * FPS);
export const CUT_COUNT = SEGS.reduce((a,s)=>a+s.cuts.length,0);

const pop = (frame:number, delay=0) => spring({frame: frame-delay, fps: FPS, config:{damping:13, stiffness:180, mass:0.7}});
const Chip: React.FC<{x:number;y:number;delay:number;color:string;children:React.ReactNode;size?:number}> = ({x,y,delay,color,children,size=42}) => {
  const frame = useCurrentFrame(); const p = pop(frame, delay);
  return <div style={{position:'absolute',left:x,top:y,transform:`scale(${p}) rotate(${(1-p)*-4}deg)`,
    opacity:Math.min(1,p*1.5),backgroundColor:color,color:'#fff',fontWeight:800,fontSize:size,
    fontFamily:'"Noto Sans CJK JP",sans-serif',padding:'14px 30px',borderRadius:999,
    boxShadow:'0 10px 30px rgba(0,0,0,0.45)',whiteSpace:'nowrap'}}>{children}</div>;
};
const Card: React.FC<{x:number;y:number;delay:number;w?:number;children:React.ReactNode}> = ({x,y,delay,w=560,children}) => {
  const frame = useCurrentFrame(); const p = pop(frame, delay);
  return <div style={{position:'absolute',left:x,top:y,width:w,
    transform:`translateY(${(1-p)*50}px) scale(${0.92+p*0.08})`,opacity:Math.min(1,p*1.6),
    backgroundColor:'rgba(252,250,244,0.97)',borderRadius:20,padding:'30px 36px',
    boxShadow:'0 18px 50px rgba(0,0,0,0.5)',fontFamily:'"Noto Sans CJK JP",sans-serif',color:'#1c2430'}}>{children}</div>;
};

/* checkout mock used in diagrams */
const Checkout: React.FC<{x:number;y:number;w:number;title:string;red?:boolean}> = ({x,y,w,title,red}) => (
  <div style={{position:'absolute',left:x,top:y,width:w,backgroundColor:'#fcfaf4',borderRadius:24,
    padding:'34px 40px',boxShadow:'0 24px 70px rgba(0,0,0,0.55)',fontFamily:'"Noto Sans CJK JP",sans-serif',color:'#1c2430',
    border: red ? '6px solid #dc2626' : '6px solid transparent'}}>
    <div style={{fontSize:40,fontWeight:900}}>{title}</div>
    <div style={{marginTop:24,fontSize:30,color:'#64748b',fontWeight:700}}>お名前</div>
    <div style={{height:56,border:'3px solid #cbd5e1',borderRadius:12,marginTop:8,display:'flex',alignItems:'center',padding:'0 18px',fontSize:30}}>●●●●</div>
    <div style={{marginTop:20,fontSize:30,color:'#64748b',fontWeight:700}}>カード情報</div>
    <div style={{height:56,border:'3px solid #cbd5e1',borderRadius:12,marginTop:8,display:'flex',alignItems:'center',padding:'0 18px',fontSize:30,letterSpacing:4}}>•••• •••• ••••</div>
    <div style={{marginTop:28,height:64,borderRadius:14,backgroundColor:'#2563eb',color:'#fff',
      display:'flex',alignItems:'center',justifyContent:'center',fontSize:34,fontWeight:900}}>購入する</div>
  </div>
);
const Arrow: React.FC<{x:number;y:number;w:number;color:string;label:string;dashed?:boolean;progress:number}> = ({x,y,w,color,label,dashed,progress}) => (
  <div style={{position:'absolute',left:x,top:y,width:w}}>
    <div style={{fontSize:32,fontWeight:900,color,textAlign:'center',fontFamily:'"Noto Sans CJK JP",sans-serif',
      textShadow:'0 2px 12px rgba(0,0,0,0.7)',marginBottom:10}}>{label}</div>
    <div style={{height:dashed?0:12,backgroundColor:color,borderRadius:6,width:`${progress*100}%`,
      borderTop:dashed?`10px dashed ${color}`:'none',position:'relative'}}>
      <div style={{position:'absolute',right:-4,top:dashed?-22:-13,width:0,height:0,
        borderTop:'16px solid transparent',borderBottom:'16px solid transparent',borderLeft:`30px solid ${color}`,
        opacity:progress>0.92?1:0}}/>
    </div>
  </div>
);
const BoxLabel: React.FC<{x:number;y:number;w:number;title:string;sub:string;color:string}> = ({x,y,w,title,sub,color}) => (
  <div style={{position:'absolute',left:x,top:y,width:w,backgroundColor:'rgba(252,250,244,0.97)',borderRadius:22,
    padding:'30px 34px',boxShadow:'0 20px 55px rgba(0,0,0,0.5)',fontFamily:'"Noto Sans CJK JP",sans-serif',color:'#1c2430',
    borderTop:`12px solid ${color}`}}>
    <div style={{fontSize:42,fontWeight:900,lineHeight:1.35}}>{title}</div>
    <div style={{fontSize:31,color:'#64748b',fontWeight:700,marginTop:10,lineHeight:1.45}}>{sub}</div>
  </div>
);

const Diagram: React.FC<{kind:string}> = ({kind}) => {
  const frame = useCurrentFrame(); const t = frame/FPS;
  const prog = interpolate(t,[0.25,1.5],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const bg = (inner:React.ReactNode) => (
    <AbsoluteFill style={{background:'linear-gradient(135deg,#141c2a 0%,#1e2a3d 60%,#24344d 100%)'}}>{inner}</AbsoluteFill>);
  switch(kind){
    case 'flow-safe': case 'flow-safe2': case 'flow-safe3':
      return bg(<>
        <Checkout x={110} y={250} w={520} title="うちのネットショップ" />
        <Arrow x={680} y={430} w={330} color="#34d399" label="決済は外部へ" progress={prog}/>
        <BoxLabel x={1060} y={330} w={700} title="外部の決済サービス" sub="カード情報はそちらで処理" color="#059669"/>
        <Chip x={110} y={110} delay={4} color="#059669" size={46}>個人情報は、うちに残らない</Chip>
      </>);
    case 'vault-empty':
      return bg(<>
        <BoxLabel x={560} y={240} w={800} title="うちのサーバー" sub="決済の個人情報：置いていない" color="#2563eb"/>
        <div style={{position:'absolute',left:560,top:560,width:800,textAlign:'center',fontSize:110,fontWeight:900,color:'#34d399',
          fontFamily:'"Noto Sans CJK JP",sans-serif',opacity:interpolate(t,[0.5,1.1],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>盗まれるものはない</div>
      </>);
    case 'mail-alert':
      return bg(<>
        <Card x={360} y={190} delay={0} w={1200}>
          <div style={{fontSize:34,fontWeight:800,color:'#64748b'}}>✉ 決済代行会社からの連絡</div>
          <div style={{fontSize:52,fontWeight:900,lineHeight:1.55,marginTop:22}}>
            「貴社のサイトを利用されたお客様で、<span style={{color:'#dc2626'}}>不正利用が続けて</span>起きています」</div>
        </Card>
        <Chip x={700} y={720} delay={16} color="#dc2626" size={48}>⚠ 不正利用が続いている</Chip>
      </>);
    case 'server-not':
      return bg(<>
        <BoxLabel x={360} y={250} w={1200} title="サーバーの保存データ" sub="抜かれたのは、ここじゃなかった" color="#64748b"/>
        <div style={{position:'absolute',left:860,top:470,fontSize:190,fontWeight:900,color:'#dc2626',
          transform:`scale(${pop(frame,12)})`,textShadow:'0 10px 40px rgba(0,0,0,0.6)'}}>✕</div>
      </>);
    case 'skim1':
      return bg(<>
        <Checkout x={180} y={230} w={560} title="買い物の画面" />
        <Chip x={1080} y={330} delay={8} color="#b45309" size={48}>この画面が…</Chip>
        <Chip x={1080} y={450} delay={24} color="#dc2626" size={52}>書き換えられていた</Chip>
      </>);
    case 'skim2':
      return bg(<>
        <Checkout x={110} y={250} w={520} title="お客さんが入力" red />
        <Arrow x={680} y={400} w={330} color="#34d399" label="いつもの決済" progress={prog}/>
        <BoxLabel x={1060} y={300} w={700} title="外部の決済サービス" sub="購入は普通に完了する" color="#059669"/>
      </>);
    case 'skim3': {
      const dot = (i:number) => {
        const p = ((t*0.55 + i*0.18) % 1);
        return <div key={i} style={{position:'absolute',left:700+p*620,top:735-p*40,width:30,height:30,borderRadius:'50%',
          backgroundColor:'#f87171',boxShadow:'0 0 24px rgba(248,113,113,0.9)',opacity:0.35+p*0.65}}/>;
      };
      return bg(<>
        <Checkout x={110} y={220} w={520} title="お客さんが入力" red />
        <Arrow x={680} y={380} w={330} color="#34d399" label="いつもの決済" progress={1}/>
        <BoxLabel x={1060} y={270} w={700} title="外部の決済サービス" sub="購入は普通に完了する" color="#059669"/>
        <Arrow x={680} y={660} w={640} color="#ef4444" label="見えない横流し" dashed progress={prog}/>
        {[0,1,2,3].map(dot)}
        <BoxLabel x={1370} y={620} w={430} title="外の何者か" sub="個人情報が送られていた" color="#dc2626"/>
      </>);
    }
    case 'normal-look':
      return bg(<>
        <Checkout x={640} y={210} w={640} title="いつも通りの画面" />
        <Chip x={180} y={300} delay={6} color="#059669" size={46}>✓ 見た目は正常</Chip>
        <Chip x={180} y={420} delay={20} color="#059669" size={46}>✓ 購入もできる</Chip>
        <Chip x={1330} y={360} delay={34} color="#991b1b" size={46}>裏側だけが違う</Chip>
      </>);
    case 'apology-mail':
      return bg(<>
        <Card x={460} y={220} delay={0} w={1000}>
          <div style={{fontSize:34,fontWeight:800,color:'#64748b'}}>✉ お詫びのメール</div>
          <div style={{fontSize:48,fontWeight:900,lineHeight:1.6,marginTop:20}}>該当するお客様へ、<br/>お詫びとご案内を送りました</div>
        </Card>
        <Chip x={640} y={730} delay={18} color="#334155" size={46}>ネットショップは停止中</Chip>
      </>);
    case 'explain-fail':
      return bg(<>
        <Chip x={240} y={260} delay={4} color="#2563eb" size={48}>外部のサービスを使っている</Chip>
        <Chip x={240} y={400} delay={20} color="#0891b2" size={48}>データは残していない</Chip>
        <div style={{position:'absolute',left:1250,top:300,fontSize:150,fontWeight:900,color:'#f59e0b',
          transform:`scale(${pop(frame,34)})`}}>？</div>
        <Chip x={1080} y={560} delay={44} color="#991b1b" size={46}>うまく説明できない</Chip>
      </>);
    case 'excuses':
      return bg(<>
        <Card x={360} y={230} delay={0} w={1200}>
          <div style={{fontSize:46,fontWeight:900,lineHeight:1.8}}>
            <div>「外部のサービスを使っている」</div>
            <div>「サイトにデータは残していない」</div>
          </div>
          <div style={{fontSize:40,fontWeight:900,color:'#dc2626',marginTop:26}}>お客さんからしたら、関係ない</div>
        </Card>
      </>);
    case 'our-site':
      return bg(<>
        <Checkout x={640} y={200} w={640} title="うちのサイト" red />
        <Chip x={560} y={90} delay={8} color="#991b1b" size={50}>打ち込んだのは、間違いなくここ</Chip>
      </>);
    case 'magnifier':
      return bg(<>
        <Checkout x={640} y={210} w={640} title="眺めても分からない画面" />
        <div style={{position:'absolute',left:1180,top:520,fontSize:170,transform:`rotate(-12deg) scale(${pop(frame,10)})`}}>🔍</div>
        <Chip x={170} y={360} delay={20} color="#334155" size={46}>素人が眺めても気づけない</Chip>
      </>);
    case 'unchanged':
      return bg(<>
        <Checkout x={640} y={210} w={640} title="何ひとつ変わっていない" />
        <Chip x={700} y={90} delay={8} color="#334155" size={48}>そう見えていた</Chip>
      </>);
    case 'resolve':
      return bg(<>
        <Card x={410} y={250} delay={0} w={1100}>
          <div style={{fontSize:36,fontWeight:800,color:'#64748b'}}>小さな会社でも</div>
          <div style={{fontSize:64,fontWeight:900,lineHeight:1.5,marginTop:18}}>セキュリティ対策を<br/><span style={{color:'#dc2626'}}>蔑ろにしない</span></div>
        </Card>
      </>);
    default: return bg(null);
  }
};

const Overlay: React.FC<{kind:string}> = ({kind}) => {
  switch(kind){
    case 'nodata': return <Chip x={90} y={80} delay={2} color="#059669">うちには残らない</Chip>;
    case 'enough': return <Chip x={90} y={80} delay={2} color="#2563eb">それだけで十分だと思っていた</Chip>;
    case 'morning': return <Chip x={1120} y={80} delay={2} color="#b45309">ある朝</Chip>;
    case 'mailfrom': return <Chip x={1120} y={80} delay={2} color="#991b1b">✉ 決済代行会社から</Chip>;
    case 'fraud': return <Chip x={1080} y={80} delay={2} color="#dc2626" size={48}>⚠ 不正利用</Chip>;
    case 'confused': return <Chip x={1120} y={80} delay={2} color="#334155" size={52}>意味が分からない</Chip>;
    case 'reply': return <Chip x={1180} y={80} delay={2} color="#2563eb">折り返した</Chip>;
    case 'investigate': return <Chip x={80} y={80} delay={2} color="#7c3aed">専門の業者に調査</Chip>;
    case 'nobody': return <Chip x={80} y={80} delay={2} color="#991b1b">誰も気づけなかった</Chip>;
    case 'shopstop': return <Chip x={1180} y={80} delay={2} color="#991b1b" size={48}>ショップを止めた</Chip>;
    case 'where': return <Chip x={1120} y={80} delay={2} color="#991b1b" size={48}>「どこで漏れたんですか」</Chip>;
    case 'noexplain': return <Chip x={1120} y={80} delay={2} color="#334155">説明できない</Chip>;
    case 'irrelevant': return <Chip x={1120} y={80} delay={2} color="#991b1b">関係ない話だった</Chip>;
    case 'oursite': return <Chip x={90} y={80} delay={2} color="#991b1b">間違いなく、うちのサイト</Chip>;
    case 'stare': return <Chip x={90} y={80} delay={2} color="#334155">画面を眺めていたところで</Chip>;
    case 'notwrong': return <Chip x={90} y={740} delay={2} color="#059669">間違ってはいなかった</Chip>;
    case 'notend': return <Chip x={90} y={740} delay={2} color="#991b1b">終わりにしてよかったわけじゃない</Chip>;
    case 'security': return <Chip x={90} y={740} delay={2} color="#991b1b" size={48}>蔑ろにしちゃいけなかった</Chip>;
    case 'learned': return <Chip x={90} y={740} delay={2} color="#334155" size={48}>骨身に染みて分かった</Chip>;
    default: return null;
  }
};

const CutView: React.FC<{cut:Cut;dur:number}> = ({cut,dur}) => {
  const frame = useCurrentFrame(); const t = frame/FPS; const p = Math.min(1,t/dur);
  if (cut.kind==='diagram') return <Diagram kind={cut.overlay ?? ''} />;
  if (cut.kind==='mix') {
    const scale = interpolate(p,[0,1],cut.scale??[1.02,1.05]);
    const x = interpolate(p,[0,1],cut.x??[0,0]);
    const panelW = 1180, panelH = 600;
    const panelX = cut.side==='l' ? 56 : 1920-panelW-56;
    const enter = pop(frame, 2);
    return (
      <AbsoluteFill style={{backgroundColor:'#000',overflow:'hidden'}}>
        <Img src={staticFile(IMG[cut.src??0])} style={{width:'100%',height:'100%',objectFit:'cover',
          transform:`scale(${scale}) translate(${x}%,0%)`,filter:'brightness(0.82)'}} />
        <AbsoluteFill style={{background: cut.side==='l'
          ? 'linear-gradient(to right, rgba(5,8,14,0.35), transparent 72%)'
          : 'linear-gradient(to left, rgba(5,8,14,0.35), transparent 72%)'}}/>
        <div style={{position:'absolute',left:panelX,top:56,width:panelW,height:panelH,
          borderRadius:28,overflow:'hidden',boxShadow:'0 30px 80px rgba(0,0,0,0.65)',
          border:'3px solid rgba(255,255,255,0.25)',
          opacity:Math.min(1,enter*1.6),
          transform:`translateY(${(1-enter)*36}px) scale(${0.97+enter*0.03})`}}>
          <div style={{width:1920,height:1080,transform:`scale(${panelW/1920})`,transformOrigin:'top left'}}>
            <Diagram kind={cut.overlay ?? ''} />
          </div>
        </div>
      </AbsoluteFill>);
  }
  if (cut.kind==='clip') return (
    <AbsoluteFill style={{backgroundColor:'#000',overflow:'hidden'}}>
      <OffthreadVideo src={staticFile(`clip${cut.src}.mp4`)} trimBefore={Math.round((cut.trim??0)*FPS)}
        volume={cut.volume??0} style={{width:'100%',height:'100%',objectFit:'cover'}} />
      {cut.overlay ? <Overlay kind={cut.overlay}/> : null}
    </AbsoluteFill>);
  const scale = interpolate(p,[0,1],cut.scale??[1.05,1.1]);
  const x = interpolate(p,[0,1],cut.x??[0,0]); const y = interpolate(p,[0,1],cut.y??[0,0]);
  return (
    <AbsoluteFill style={{backgroundColor:'#000',overflow:'hidden'}}>
      <Img src={staticFile(IMG[cut.src??0])} style={{width:'100%',height:'100%',objectFit:'cover',
        transform:`scale(${scale}) translate(${x}%,${y}%)`}} />
      {cut.overlay ? <Overlay kind={cut.overlay}/> : null}
    </AbsoluteFill>);
};

const Subtitle: React.FC<{text:string}> = ({text}) => {
  const frame = useCurrentFrame(); const p = pop(frame,0);
  return (
    <AbsoluteFill style={{justifyContent:'flex-end',alignItems:'center',paddingBottom:46,pointerEvents:'none'}}>
      <div style={{opacity:Math.min(1,p*1.8),transform:`translateY(${(1-p)*18}px)`,maxWidth:1620,
        padding:'18px 38px',backgroundColor:'rgba(8,10,16,0.66)',borderRadius:16,color:'#fff',
        fontFamily:'"Noto Serif CJK JP",serif',fontWeight:700,fontSize:text.length>55?40:46,
        lineHeight:1.5,textAlign:'center',textShadow:'0 2px 10px rgba(0,0,0,0.8)'}}>{text}</div>
    </AbsoluteFill>);
};

export const AnimeStoryEc: React.FC = () => {
  const frame = useCurrentFrame(); const t = frame/FPS;
  const fadeIn = interpolate(t,[0,0.5],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const fadeOut = interpolate(t,[TOTAL-1.4,TOTAL-0.15],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor:'#000'}}>
      {SEGS.map((seg,si)=>{
        const start = STARTS[si]; let cutAcc = 0;
        const cuts = seg.cuts.map((cut,ci)=>{
          const frac = cut.frac ?? (1 - seg.cuts.slice(0,ci).reduce((a,c)=>a+(c.frac??0),0));
          const dur = seg.dur*frac; const from = start+cutAcc; cutAcc += dur;
          return <Sequence key={ci} from={Math.round(from*FPS)} durationInFrames={Math.ceil(dur*FPS)+8}>
            <CutView cut={cut} dur={dur}/></Sequence>;
        });
        return <React.Fragment key={seg.id}>
          {cuts}
          <Sequence from={Math.round(start*FPS)} durationInFrames={Math.ceil(seg.dur*FPS)}>
            <Subtitle text={seg.sub}/></Sequence>
          {seg.audio ? <Sequence from={Math.round(start*FPS)} durationInFrames={Math.ceil((seg.dur+0.2)*FPS)}>
            <Audio src={staticFile(`audio-fixed/${seg.audio}.mp3`)}/></Sequence> : null}
          {seg.sfx ? <Sequence from={Math.round(start*FPS)} durationInFrames={Math.ceil(1.8*FPS)}>
            <Audio src={staticFile(seg.sfx)} volume={0.5}/></Sequence> : null}
        </React.Fragment>;
      })}
      <AbsoluteFill style={{background:'radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.38) 100%)',pointerEvents:'none'}}/>
      <AbsoluteFill style={{background:'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 24%)',pointerEvents:'none'}}/>
      <Audio src={staticFile('bgm.wav')} volume={0.32}/>
      <AbsoluteFill style={{backgroundColor:'#000',opacity:Math.max(fadeIn,fadeOut),pointerEvents:'none'}}/>
    </AbsoluteFill>);
};
