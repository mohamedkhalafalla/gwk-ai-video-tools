import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, FONT, cyanA, navyA, whiteA} from './theme';

// Instagram cover, 1080×1920, same layout family as every previous GWK cover.
// Everything important sits inside the 3:4 profile-grid crop (y 240–1680). Nothing goes on the face.
// cover-presenter.png is a frame of presenter.webm (scripts/prep.sh makes 4 candidates); keep its 9:16 ratio so the face never stretches.
export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: C.navy, fontFamily: FONT, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(${whiteA(0.1)} 2px, transparent 2px)`, backgroundSize: '44px 44px'}} />
    <div style={{position: 'absolute', left: 540 - 520, top: 900, width: 1040, height: 1040, borderRadius: 520, background: `radial-gradient(circle, ${cyanA(0.35)} 0%, ${cyanA(0)} 65%)`}} />

    {/* Tool pill + headline with one orange word */}
    <div style={{position: 'absolute', top: 270, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: C.cyan, color: C.navy, fontSize: 46, fontWeight: 900, padding: '10px 34px', borderRadius: 999, direction: 'ltr'}}>Claude × Tool</div>
    </div>
    <div style={{position: 'absolute', top: 395, left: 40, right: 40, textAlign: 'center', direction: 'rtl', color: C.white, fontSize: 96, fontWeight: 900, lineHeight: 1.1, whiteSpace: 'nowrap'}}>
      سطر العنوان الأول
    </div>
    <div style={{position: 'absolute', top: 525, left: 0, right: 0, textAlign: 'center', direction: 'rtl', fontSize: 200, fontWeight: 900, lineHeight: 1.05, color: C.orange, textShadow: `0 20px 60px ${navyA(0.6)}`}}>
      كلمة
    </div>

    {/* Presenter: sides and bottom fade into the navy so the frame's straight cut edges don't show */}
    <Img
      src={staticFile('cover-presenter.png')}
      style={{
        position: 'absolute',
        left: 540 - 375,
        top: 660,
        width: 750,
        height: 1333,
        filter: `drop-shadow(0 0 40px ${cyanA(0.45)})`,
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%), linear-gradient(to bottom, black 70%, transparent 98%)',
        WebkitMaskComposite: 'source-in',
      }}
    />

    {/* Bottom label (below the grid crop, visible in the reel itself) */}
    <div style={{position: 'absolute', bottom: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: C.white, color: C.navy, fontSize: 44, fontWeight: 900, padding: '16px 40px', borderRadius: 999, direction: 'rtl', boxShadow: `0 20px 50px ${navyA(0.6)}`}}>
        <span style={{color: C.orange}}>12</span> سطر قصير
      </div>
    </div>
  </AbsoluteFill>
);
