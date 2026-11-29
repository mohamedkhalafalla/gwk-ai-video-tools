import React from 'react';
import {interpolate} from 'remotion';
import {C, cyanA} from './theme';
import {Appear, AppWindow, Chip, Counter, Headline, Hi, LogoTile, Ltr, Panel, Pill, Row, Typed, clamp, ink, soft, useDark, useFrame, useSpr} from './ui';

// Example scenes, one per reusable pattern (references/scenes.md). Replace the text and visuals for each reel;
// the background tone comes from SCENE_LIST in Root.tsx. Frame numbers are local to the scene's designed length
// and should land on the spoken word they illustrate.

// ---------------------------------------------------------------- Hook (navy): two real logos meet, pill answers the hook
export const HookScene: React.FC = () => {
  const frame = useFrame();
  const join = useSpr(30, 14);
  const link = interpolate(frame, [38, 50], [0, 1], clamp);
  return (
    <>
      <Appear delay={0} y={20}>
        <Headline top={110} size={84}>
          سؤال الـ<Hi>هوك</Hi> هنا
        </Headline>
      </Appear>
      <div style={{position: 'absolute', top: 360, left: 120, right: 120, height: 260, direction: 'ltr'}}>
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <Appear delay={4} y={30} scaleFrom={0.6}>
            <LogoTile src="logos/claude-color.svg" size={260} />
          </Appear>
        </div>
        <div style={{position: 'absolute', left: 280, right: 280, top: 127, height: 6, transformOrigin: '0% 50%', transform: `scaleX(${link})`, background: `repeating-linear-gradient(90deg, ${C.cyan} 0 16px, transparent 16px 28px)`, borderRadius: 3}} />
        <div style={{position: 'absolute', right: 0, top: 0, opacity: join, transform: `translateY(${(1 - join) * -300}px) scale(${0.5 + 0.5 * join})`}}>
          <LogoTile src="logos/claude-color.svg" size={260} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 720, left: 0, right: 0, textAlign: 'center'}}>
        <Appear delay={56} y={20} scaleFrom={0.8}>
          <Pill size={60}>
            <Ltr>Claude</Ltr> يعمله معاك
          </Pill>
        </Appear>
      </div>
    </>
  );
};

// ---------------------------------------------------------------- Big statement (white): short headline, one orange word, pill + number
export const PointScene: React.FC = () => (
  <>
    <Appear delay={0} y={30}>
      <Headline top={160} size={96}>
        جملة <Hi>واحدة</Hi> واضحة
      </Headline>
    </Appear>
    <div style={{position: 'absolute', top: 420, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <Appear delay={20} y={20} scaleFrom={0.7}>
        <Counter to={12} from={24} />
      </Appear>
    </div>
    <div style={{position: 'absolute', top: 720, left: 0, right: 0, textAlign: 'center'}}>
      <Appear delay={50} y={20} scaleFrom={0.8}>
        <Pill size={56}>كلمة تحت الرقم</Pill>
      </Appear>
    </div>
  </>
);

// ---------------------------------------------------------------- Tool / repo (ice): dark app window + chips
export const ToolScene: React.FC = () => (
  <>
    <div style={{position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center'}}>
      <Appear delay={10} y={20} scaleFrom={0.7}>
        <Pill size={88}>Tool Name</Pill>
      </Appear>
    </div>
    <Appear delay={20} y={60} style={{position: 'absolute', top: 330, left: 60, right: 60}}>
      <AppWindow url="github.com/owner/repo">
        <div style={{fontSize: 56, fontWeight: 900}}>repo-name</div>
        <div style={{fontSize: 30, color: 'rgba(255,255,255,0.7)', marginTop: 14, lineHeight: 1.45}}>One line from the real README.</div>
        <div style={{fontFamily: 'monospace', fontSize: 30, fontWeight: 700, color: C.cyan, marginTop: 24}}>
          <Typed text="/command your idea" from={40} to={80} />
        </div>
      </AppWindow>
    </Appear>
    <div style={{position: 'absolute', top: 900, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22, direction: 'ltr'}}>
      <Appear delay={60} y={20} scaleFrom={0.8}>
        <Chip>open source</Chip>
      </Appear>
      <Appear delay={80} y={20} scaleFrom={0.8}>
        <Chip on>Claude Code</Chip>
      </Appear>
    </div>
  </>
);

// ---------------------------------------------------------------- Steps (white): one row per spoken item
export const StepsScene: React.FC = () => (
  <>
    <Appear delay={0} y={30}>
      <Headline top={110} size={80}>
        <Hi>3</Hi> خطوات بس
      </Headline>
    </Appear>
    <div style={{position: 'absolute', top: 300, left: 70, right: 70}}>
      <Row delay={18} text="الخطوة الأولى" />
      <Row delay={50} text="الخطوة التانية" />
      <Row delay={82} text="الخطوة التالتة" hi />
    </div>
  </>
);

// ---------------------------------------------------------------- Before / after (peach, once per reel)
const Column: React.FC<{title: string; items: string[]; delay: number; hi?: boolean}> = ({title, items, delay, hi}) => {
  const dark = useDark();
  return (
    <Appear delay={delay} y={40} style={{flex: 1}}>
      <Panel style={{borderColor: hi ? C.orange : soft(dark, 0.1), borderWidth: hi ? 4 : 2, minHeight: 560}}>
        <div style={{fontSize: 52, fontWeight: 900, color: hi ? C.orange : ink(dark), marginBottom: 20}}>{title}</div>
        {items.map((t) => (
          <div key={t} style={{fontSize: 40, fontWeight: 700, marginTop: 18, color: hi ? ink(dark) : soft(dark, 0.55)}}>
            {t}
          </div>
        ))}
      </Panel>
    </Appear>
  );
};

export const CompareScene: React.FC = () => (
  <>
    <Appear delay={0} y={30}>
      <Headline top={110} size={80}>
        قبل و<Hi>بعد</Hi>
      </Headline>
    </Appear>
    <div style={{position: 'absolute', top: 300, left: 60, right: 60, display: 'flex', gap: 30}}>
      <Column title="من غيره" items={['ساعات شغل', 'نتيجة متأخرة']} delay={14} />
      <Column title="معاه" items={['دقايق', 'نتيجة جاهزة']} delay={46} hi />
    </div>
  </>
);

// ---------------------------------------------------------------- CTA (navy): comment keyword + Follow
export const CtaScene: React.FC = () => {
  const pulse = 1 + 0.04 * Math.sin(useFrame() / 5);
  return (
    <>
      <Appear delay={0} y={30}>
        <Headline top={150} size={84}>
          اكتبلي في الكومنت
        </Headline>
      </Appear>
      <div style={{position: 'absolute', top: 360, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Appear delay={12} y={20} scaleFrom={0.6}>
          <div style={{transform: `scale(${pulse})`, background: C.cyan, color: C.navy, borderRadius: 36, padding: '20px 70px', fontSize: 120, fontWeight: 900, boxShadow: `0 0 60px ${cyanA(0.45)}`}}>«كلمة»</div>
        </Appear>
      </div>
      <div style={{position: 'absolute', top: 700, left: 0, right: 0, textAlign: 'center'}}>
        <Appear delay={40} y={20} scaleFrom={0.8}>
          <Pill color={C.orange} size={60}>
            وهبعتلك الـ<Ltr>skill</Ltr>
          </Pill>
        </Appear>
      </div>
      <div style={{position: 'absolute', top: 860, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Appear delay={64} y={20}>
          <Chip on style={{fontSize: 44, direction: 'ltr'}}>
            Follow
          </Chip>
        </Appear>
      </div>
    </>
  );
};
