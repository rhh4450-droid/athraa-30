/* مفاجأة الفجر: DAWN.sky() السما اللي تنرسم بإصبعها، DAWN.sunrise() شروق الشمس بإصبعها */
const DAWN = (() => {
  const CSS = `
.dw{position:fixed;inset:0;z-index:90;background:#0b0524;color:#fff;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;font-family:Tajawal,Tahoma,sans-serif}
.dw canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.dw-x{position:absolute;z-index:3;top:max(14px,env(safe-area-inset-top));right:14px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(20,6,40,.42);color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:0;display:grid;place-items:center}
.dw-x svg{width:18px;height:18px;stroke:#fff;stroke-width:2.6;stroke-linecap:round;fill:none}
.dw-hint{position:absolute;z-index:2;left:20px;right:20px;margin:0;text-align:center;font-size:19px;font-weight:500;line-height:1.6;color:#fff3d6;text-shadow:0 1px 10px rgba(10,2,30,.9);transition:opacity .6s;pointer-events:none}
.dw-hint.off{opacity:0}
.dw-names{position:absolute;z-index:2;left:0;right:0;transform:translateY(-50%);text-align:center;pointer-events:none;font:700 38px/1.5 "Aref Ruqaa",serif;color:#ffe7a6;text-shadow:0 0 22px rgba(243,196,96,.75),0 2px 8px rgba(10,2,30,.8);display:flex;justify-content:center;align-items:center;gap:12px;opacity:0;transition:opacity 1.4s .5s}
.dw-names svg{width:26px;height:26px;fill:#ff8fb8;filter:drop-shadow(0 0 10px rgba(255,110,160,.9))}
.dw-top{position:absolute;z-index:2;left:16px;right:16px;top:max(9vh,calc(env(safe-area-inset-top) + 52px));text-align:center;pointer-events:none;opacity:0;transform:translateY(14px);transition:opacity 1.5s .3s,transform 1.5s .3s cubic-bezier(.2,.8,.2,1)}
.dw-top p{margin:0}
.dw-hi{font:700 clamp(32px,9.4vw,46px)/1.5 "Aref Ruqaa",serif;color:#fff6df;text-shadow:0 2px 16px rgba(60,12,70,.75)}
.dw-nm{font:700 clamp(58px,18vw,92px)/1.35 "Aref Ruqaa",serif;background:linear-gradient(180deg,#fffbe9,#ffe08a 55%,#ffc24d);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 10px rgba(70,12,70,.65))}
.dw-top .dw-both{display:flex;align-items:center;justify-content:center;gap:.16em;font:700 clamp(44px,calc(var(--w)*.162),84px)/1.45 "Aref Ruqaa",serif}
.dw-both span{padding:0 .05em;background:linear-gradient(180deg,#fffbe9,#ffe08a 55%,#ffc24d);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 10px rgba(70,12,70,.65))}
.dw-both svg{width:.62em;height:.58em;flex:none;fill:#ff3f86;filter:drop-shadow(0 0 9px rgba(255,70,140,.9)) drop-shadow(0 2px 3px rgba(60,0,40,.7))}
.dw.done .dw-both svg{animation:dwBeat 1.5s ease-in-out infinite}
@keyframes dwBeat{0%,40%,100%{transform:scale(1)}14%{transform:scale(1.22)}26%{transform:scale(.97)}}
.dw-end{position:absolute;z-index:3;left:20px;right:20px;bottom:max(26px,calc(env(safe-area-inset-bottom) + 14px));text-align:center;opacity:0;pointer-events:none;transition:opacity 1.2s 1.8s}
.dw-end p{margin:0 0 14px;font:400 23px/1.75 Amiri,serif;color:#fff;text-shadow:0 1px 4px rgba(16,3,36,.95),0 0 18px rgba(16,3,36,.9)}
.dw-end button{min-height:48px;padding:12px 26px;margin:0 5px;border-radius:999px;border:0;font:800 16px Tajawal,sans-serif;color:#2a0d22;background:linear-gradient(180deg,#ffe7a6,#f3c460 55%,#e0a63d);cursor:pointer}
.dw-end button.g{background:rgba(26,8,51,.6);color:#ffe7a6;box-shadow:inset 0 0 0 1.5px #f3c460}
.dw-sky .dw-end{top:61%}
.dw-sky .dw-end p{font-size:24px}
.dw-sky .dw-btns{position:absolute;left:0;right:0;bottom:0}
.dw-gl,.dw-fx{pointer-events:none}
.dw-word{position:absolute;z-index:2;left:0;right:0;top:11%;margin:0;text-align:center;pointer-events:none;font:700 clamp(52px,16vw,84px)/1.5 "Aref Ruqaa",serif;color:#ffe7a6;text-shadow:0 0 26px rgba(243,196,96,.7),0 2px 10px rgba(10,2,30,.8);opacity:0}
.dw-word.on{opacity:1;animation:dwW .9s cubic-bezier(.2,.9,.2,1)}
@keyframes dwW{from{opacity:0;transform:translateY(46px) scale(.6)}to{opacity:1;transform:none}}
.dw-rose .dw-end{padding:26px 0 6px}
.dw-rose .dw-end::before{content:"";position:absolute;z-index:-1;inset:0 -20px -40px;background:linear-gradient(180deg,rgba(22,6,44,0),rgba(22,6,44,.72) 34%,rgba(22,6,44,.86))}
.dw.done .dw-names,.dw.done .dw-top,.dw.done .dw-end{opacity:1}
.dw.done .dw-top{transform:none}
.dw.done .dw-end{pointer-events:auto}
.dw-photo{--w:min(100vw,62vh);background:#1b0b33}
.dw-photo canvas{left:calc(50% - var(--w)/2);right:auto;width:var(--w);height:max(100%,calc(var(--w)*1.38 + 25vh))}
.dw-photo .dw-top{top:max(3.2vh,calc(env(safe-area-inset-top) + 6px))}
.dw-photo .dw-hi{font-size:clamp(24px,calc(var(--w)*.084),46px);line-height:1.4}
.dw-photo .dw-nm{font-size:clamp(46px,calc(var(--w)*.185),96px);line-height:1.25}
.dw-photo .dw-word{top:6.5%;font-size:clamp(48px,calc(var(--w)*.16),84px)}
.dw-photo .dw-hint{font-size:24px;font-weight:700}
.dw-photo .dw-end::before{left:calc(50% - var(--w)/2);right:calc(50% - var(--w)/2)}
.dw-sun canvas{height:100%}
.dw-win .dw-hint{color:#fff;text-shadow:0 1px 3px rgba(60,16,40,.95),0 0 16px rgba(60,16,40,.8)}
.dw-win .dw-hi{text-shadow:0 1px 3px rgba(60,16,50,.9),0 0 18px rgba(60,16,50,.75)}
.dw-sr{position:absolute;width:1px;height:1px;margin:0;overflow:hidden}
.dw-sun .dw-end{padding:26px 0 6px}
.dw-omri{display:block;width:max-content;max-width:100%;margin:2px auto 0;padding:0 .25em .12em;font:700 46px/1.45 "Aref Ruqaa",Amiri,serif;text-shadow:none;color:transparent;background:linear-gradient(105deg,#ff5fa2 0 38%,#ffe3f0 50%,#ff5fa2 62% 100%);background-size:260% 100%;-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 1px 2px rgba(40,0,30,.9)) drop-shadow(0 0 12px rgba(255,60,140,.75));animation:dwOmri 3.4s linear infinite}
@keyframes dwOmri{from{background-position:130% 0}to{background-position:-30% 0}}
@media (prefers-reduced-motion:reduce){.dw.done .dw-both svg{animation:none}.dw-omri{animation:none;background-position:130% 0}}
.dw-sun .dw-end::before{content:"";position:absolute;z-index:-1;top:0;bottom:-40px;background:linear-gradient(180deg,rgba(22,6,34,0),rgba(22,6,34,.55) 40%,rgba(22,6,34,.78))}
.dw-wither .dw-top{opacity:1;transform:none}
.dw-wither .dw-hi{color:#f1e6e6;text-shadow:0 1px 3px rgba(10,10,16,.95),0 0 18px rgba(10,10,16,.8)}
.dw-wither .dw-word{top:auto;bottom:17%;font:700 clamp(34px,calc(var(--w)*.1),52px)/1.5 "Aref Ruqaa",serif;color:#f3dcdc;text-shadow:0 1px 3px rgba(10,6,10,.95),0 0 20px rgba(60,0,10,.85)}
.dw-wither .dw-hint{color:#fff;text-shadow:0 1px 3px rgba(10,10,16,.95),0 0 16px rgba(10,10,16,.85)}
.dw-wither .dw-end{padding:26px 0 6px}
.dw-wither .dw-end::before{content:"";position:absolute;z-index:-1;top:0;bottom:-40px;background:linear-gradient(180deg,rgba(8,6,12,0),rgba(8,6,12,.62) 38%,rgba(8,6,12,.86))}
.dw-wither.done .dw-word{opacity:0}
.dw-bloom .dw-hi,.dw-bloom .dw-word{color:#fff1d6}
.dw-lan .dw-hint{top:calc(max(5.5%,env(safe-area-inset-top) + 58px) + clamp(30px,var(--w)*.095,50px)*1.5 + 8px)}
.dw-lan .dw-word{bottom:auto;top:max(5.5%,calc(env(safe-area-inset-top) + 58px));color:#ffe9b8;font-size:clamp(30px,calc(var(--w)*.095),50px)}
.dw-love{position:absolute;z-index:2;left:0;right:0;transform:translateY(-50%);margin:0;text-align:center;pointer-events:none;font:700 clamp(27px,calc(var(--w)*.079),45px)/2.05 "Aref Ruqaa",serif;color:#ffe7a6;text-shadow:0 0 24px rgba(255,170,80,.85),0 2px 8px rgba(10,2,30,.85);opacity:0;transition:opacity 1.6s}
.dw-lan.done .dw-love{opacity:1}
.dw-pearl .dw-word{top:max(5%,calc(env(safe-area-inset-top) + 52px));font-size:clamp(34px,calc(var(--w)*.112),56px);color:#fff8ee;text-shadow:0 1px 3px rgba(84,10,52,.95),0 0 22px rgba(130,20,74,.85)}
.dw-pearl .dw-hint{bottom:max(12%,calc(env(safe-area-inset-bottom) + 70px));color:#fff;text-shadow:0 1px 3px rgba(50,18,10,.95),0 0 18px rgba(60,20,10,.9)}
.dw-pearl .dw-top{top:max(5.5%,calc(env(safe-area-inset-top) + 52px))}
.dw-pearl .dw-hi{color:#fff8ee;text-shadow:0 1px 3px rgba(84,10,52,.95),0 0 20px rgba(130,20,74,.85)}
.dw-pearl.done .dw-word{opacity:0}
.dw-pearl .dw-end{padding:30px 0 6px}
.dw-pearl .dw-end p{line-height:1.7;text-shadow:0 1px 4px rgba(38,10,14,.95),0 0 18px rgba(38,10,14,.9)}
.dw-hb{display:block;margin-top:2px;font:700 clamp(32px,calc(var(--w)*.1),46px)/1.5 "Aref Ruqaa",serif;color:#ffe7a6;text-shadow:0 0 22px rgba(255,150,120,.8),0 2px 8px rgba(38,10,14,.9)}
.dw-safe{background:#0b0406}
.dw-safe canvas{left:0;width:100%;height:100%}
.dw-safe.lit .dw-cap{opacity:0}
.dw-safe .dw-hint{bottom:max(44px,calc(env(safe-area-inset-bottom) + 30px));color:#fff;text-shadow:0 1px 3px rgba(20,4,4,.95),0 0 18px rgba(20,4,4,.95)}
.dw-pad{position:absolute;z-index:3;left:50%;bottom:max(18px,calc(env(safe-area-inset-bottom) + 8px));width:min(92vw,360px);box-sizing:border-box;padding:12px 14px 16px;border-radius:24px;background:linear-gradient(165deg,rgba(74,16,34,.93),rgba(26,6,14,.95));box-shadow:inset 0 0 0 1.5px rgba(243,196,96,.6),inset 0 1px 0 2px rgba(255,236,180,.12),0 16px 44px rgba(0,0,0,.6);transform:translate(-50%,calc(100% + 60px));transition:transform .6s cubic-bezier(.2,.9,.25,1)}
.dw-pad.on{transform:translate(-50%,0)}
.dw-pad p{margin:0 0 8px;text-align:center;font:700 18px/1.5 Tajawal,sans-serif;color:#ffe7a6}
.dw-code{display:flex;justify-content:center;gap:10px;direction:ltr;margin-bottom:12px}
.dw-code span{width:46px;height:clamp(40px,5.8vh,50px);border-radius:12px;background:#0c0306;box-shadow:inset 0 0 0 1.5px rgba(243,196,96,.38);display:grid;place-items:center;color:#ffe7a6;font:700 27px/1 Tajawal,sans-serif;text-shadow:0 0 12px rgba(243,196,96,.75);transition:box-shadow .2s,color .2s}
.dw-code .f{box-shadow:inset 0 0 0 1.5px #f3c460,0 0 12px rgba(243,196,96,.28)}
.dw-pad.bad .dw-code span{color:#ff7a94;box-shadow:inset 0 0 0 2px #ff5f80,0 0 14px rgba(255,70,110,.45);text-shadow:0 0 12px rgba(255,80,120,.8)}
.dw-pad.good .dw-code span{color:#a9f5b8;box-shadow:inset 0 0 0 2px #6fdc8c,0 0 16px rgba(90,230,130,.5);text-shadow:0 0 12px rgba(110,240,150,.8)}
.dw-pad.bad{animation:dwBad .45s}
@keyframes dwBad{20%{margin-left:-12px}40%{margin-left:12px}60%{margin-left:-8px}80%{margin-left:6px}}
.dw-keys{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;direction:ltr}
.dw-keys button{height:clamp(42px,6.1vh,54px);border:0;border-radius:14px;padding:0;display:grid;place-items:center;font:700 23px/1 Tajawal,sans-serif;color:#3a2410;background:linear-gradient(180deg,#ffe7a6,#f3c460 55%,#c9913a);box-shadow:0 4px 0 #8a5f20,inset 0 1px 0 rgba(255,255,255,.55);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .07s,box-shadow .07s}
.dw-keys button.p{transform:translateY(3px);box-shadow:0 1px 0 #8a5f20,inset 0 1px 0 rgba(255,255,255,.4)}
.dw-keys .d{background:linear-gradient(180deg,#6a2740,#3f1125);box-shadow:0 4px 0 #1d0610,inset 0 1px 0 rgba(255,220,180,.2)}
.dw-keys .d.p{box-shadow:0 1px 0 #1d0610}
.dw-keys svg{width:28px;height:20px;fill:none;stroke:#ffe7a6;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.dw-letter{--lw:300px;position:absolute;z-index:2;width:var(--lw);box-sizing:border-box;padding:calc(var(--lw)*.045) calc(var(--lw)*.04);border-radius:calc(var(--lw)*.03);text-align:center;pointer-events:none;color:#4a2410;font:700 calc(var(--lw)*.066)/1.72 "Aref Ruqaa",serif;background:radial-gradient(120% 90% at 50% 0,#fffaf0,#f6e6c4 62%,#e7cd9b);box-shadow:inset 0 0 0 2px #c9a35a,inset 0 0 0 5px rgba(255,250,236,.8),inset 0 0 0 6px rgba(201,163,90,.55),0 18px 40px rgba(20,2,4,.7),0 0 60px rgba(255,170,70,.28);opacity:0;transform:translate(-50%,-50%) translate(var(--dx,40px),var(--dy,200px)) rotate(-7deg) scale(.2,.05)}
.dw-letter.on{opacity:1;transform:translate(-50%,-50%);transition:opacity .4s,transform 1.5s cubic-bezier(.2,1.05,.3,1)}
.dw-letter b{display:block;margin-top:2px;color:#9a1f42;font-size:1.12em}
.dw-safe .dw-end{transition:opacity .2s}
.dw-safe.done .dw-end{transition:opacity 1s .5s}
.dw-safe .dw-end p{font:700 clamp(21px,6vw,26px)/1.6 "Aref Ruqaa",serif;color:#ffe7a6;margin-bottom:12px;text-shadow:0 1px 4px rgba(20,4,4,.95),0 0 18px rgba(20,4,4,.95)}
.dw-safe .dw-end::before{display:none}
@media (max-height:700px){.dw-pad{padding:8px 12px 13px}.dw-pad p{font-size:16px;margin-bottom:5px}.dw-code{margin-bottom:9px}.dw-keys{gap:7px}.dw-safe .dw-end p{font-size:19px;line-height:1.5;margin-bottom:8px}}
@media (prefers-reduced-motion:reduce){.dw-pad,.dw-letter.on{transition-duration:.01s}.dw-pad.bad{animation:none}}
.dw-cand{background:#0b0608}
.dw-cand canvas{left:0;width:100%;height:100%}
.dw-cap{position:absolute;z-index:2;left:64px;right:64px;top:max(14px,env(safe-area-inset-top));text-align:center;pointer-events:none;transition:opacity .8s;text-shadow:0 1px 4px rgba(6,2,4,.95),0 0 18px rgba(6,2,4,.9)}
.dw-cap small{display:block;font:700 14px/1.5 Tajawal,sans-serif;color:#f3c460}.dw-cap b{display:block;font:700 28px/1.35 "Aref Ruqaa",serif;color:#ffe7a6}
.dw-cand.lit .dw-cap{opacity:0}
.dw-hand{position:absolute;z-index:2;left:0;top:0;width:0;height:0;opacity:0;pointer-events:none;transition:opacity .35s}
.dw-hand.on{opacity:1}
.dw-hand i{position:absolute;left:-18px;top:0;width:50px;height:62px;transform-origin:36% 0;animation:dwtap 1.5s ease-in-out infinite;filter:drop-shadow(0 3px 7px rgba(0,0,0,.75))}
.dw-hand svg{display:block}
.dw-hand.no{animation:dwno .5s}
@keyframes dwtap{0%,64%,100%{transform:translateY(13px)}24%,36%{transform:translateY(0) scale(.93)}}
@media (prefers-reduced-motion:reduce){.dw-hand i{animation:none}}
@keyframes dwno{25%{margin-left:-9px}55%{margin-left:9px}80%{margin-left:-5px}}
.dw-cand .dw-hint{bottom:max(44px,calc(env(safe-area-inset-bottom) + 30px));color:#fff;text-shadow:0 1px 3px rgba(20,6,4,.95),0 0 18px rgba(20,6,4,.95)}
.dw-cand .dw-end p{font-size:21px;line-height:1.6;margin-bottom:10px;text-shadow:0 1px 4px rgba(20,6,4,.95),0 0 18px rgba(20,6,4,.95)}
.dw-cand .dw-hb{font-size:clamp(30px,calc(var(--w)*.092),42px);line-height:1.4;margin-top:0}
.dw-cand .dw-end::before{background:linear-gradient(transparent,rgba(11,6,8,.72) 42%)}
.dw-bird{background:#1a0a08}
.dw-bird .dw-word{top:max(12%,calc(env(safe-area-inset-top) + 62px));font-size:clamp(28px,calc(var(--w)*.088),44px);color:#fff8ee;text-shadow:0 1px 3px rgba(60,14,50,.95),0 0 22px rgba(90,20,70,.9)}
.dw-bird .dw-hint{bottom:max(9%,calc(env(safe-area-inset-bottom) + 46px));color:#fff;text-shadow:0 1px 3px rgba(30,10,4,.95),0 0 18px rgba(30,10,4,.95)}
.dw-bird .dw-top{top:max(8%,calc(env(safe-area-inset-top) + 58px))}
.dw-bird .dw-hi{font-size:clamp(28px,calc(var(--w)*.094),46px);color:#fff8ee;text-shadow:0 1px 3px rgba(60,14,50,.95),0 0 22px rgba(90,20,70,.9)}
.dw-bird .dw-msg{margin:4px 0 0;font:400 clamp(20px,calc(var(--w)*.06),28px)/1.7 Amiri,serif;color:#fff;text-shadow:0 1px 4px rgba(60,14,50,.95),0 0 18px rgba(80,20,60,.95)}
.dw-bird.done .dw-word{opacity:0}
.dw-bird .dw-end{padding:18px 0 0}.dw-bird .dw-end p{margin:0 0 8px}.dw-bird .dw-hb{margin-top:0;line-height:1.4}
.dw-bird .dw-end::before{content:"";position:absolute;z-index:-1;top:0;bottom:-40px;background:linear-gradient(180deg,rgba(26,8,6,0),rgba(26,8,6,.62) 40%,rgba(26,8,6,.85))}
@media (max-height:700px){.dw-cand .dw-end p{font-size:18px;line-height:1.45;margin-bottom:6px}.dw-pearl .dw-end{padding-top:14px}.dw-pearl .dw-end p{font-size:20px;line-height:1.55;margin-bottom:8px}.dw-hb{font-size:30px;margin-top:0;line-height:1.4}}
.dw-pearl .dw-end::before{content:"";position:absolute;z-index:-1;top:0;bottom:-40px;background:linear-gradient(180deg,rgba(46,14,18,0),rgba(46,14,18,.58) 34%,rgba(46,14,18,.82))}
.dw-cof{background:#1d0904}
.dw-cof canvas{height:100%}
.dw-cof .dw-top{top:max(12%,calc(env(safe-area-inset-top) + 54px));opacity:0;transform:none;transition:opacity .7s}
.dw-cof.ok .dw-top{opacity:1}
.dw-cof.up .dw-top{opacity:0}
.dw-cof .dw-hi{font-size:clamp(28px,calc(var(--w)*.096),48px);color:#fff3dc;text-shadow:0 1px 3px rgba(40,10,2,.95),0 0 22px rgba(60,16,4,.95)}
.dw-cof .dw-word{top:auto;right:9%;bottom:max(13.5%,calc(env(safe-area-inset-bottom) + 84px));font-size:clamp(30px,calc(var(--w)*.091),46px);color:#ffe9c4;text-shadow:0 1px 3px rgba(30,8,2,.95),0 0 24px rgba(40,10,2,.95)}
.dw-cof .dw-hint{bottom:max(44px,calc(env(safe-area-inset-bottom) + 30px));color:#fff;text-shadow:0 1px 3px rgba(20,6,2,.95),0 0 18px rgba(20,6,2,.95)}
.dw-cof.done .dw-word{opacity:0;animation:none}
.dw-cof .dw-end{transition:opacity .2s}
.dw-cof.done .dw-end{transition:opacity 1.1s .3s}
.dw-cof .dw-end p{font-size:21px;line-height:1.55;margin-bottom:10px;text-shadow:0 1px 4px rgba(20,6,2,.95),0 0 18px rgba(20,6,2,.95)}
.dw-cof .dw-hb{font-size:clamp(30px,calc(var(--w)*.092),42px);line-height:1.35;margin-top:0}
.dw-cof .dw-end::before{content:"";position:absolute;z-index:-1;top:-30px;bottom:-60px;background:linear-gradient(transparent,rgba(24,7,2,.74) 34%,rgba(18,5,1,.86))}
@media(max-height:700px){.dw-cof .dw-end p{font-size:18px;line-height:1.4;margin-bottom:7px}.dw-cof .dw-hb{font-size:28px;line-height:1.3}.dw-cof .dw-end button{min-height:44px;padding:10px 24px}}
.dw-cof .dw-end button.g{background:rgba(44,13,4,.66)}
.dw-star{background:#0a0a2a}
.dw-star canvas{height:100%}
.dw-star .dw-top{top:max(12%,calc(env(safe-area-inset-top) + 58px));opacity:0;transform:none;transition:opacity .7s}
.dw-star.ok .dw-top{opacity:1}
.dw-star.up .dw-top{opacity:0}
.dw-star .dw-hi{font-size:clamp(30px,calc(var(--w)*.1),50px);color:#fff3dc;text-shadow:0 1px 3px rgba(4,4,30,.95),0 0 24px rgba(255,190,90,.35)}
.dw-star .dw-word{top:calc(var(--ny) + 6px);left:14px;right:14px;font-size:clamp(27px,calc(var(--w)*.082),42px);color:#ffe9b8;text-shadow:0 1px 3px rgba(6,4,34,.95),0 0 22px rgba(6,4,34,.9)}
.dw-star .dw-hint{bottom:max(44px,calc(env(safe-area-inset-bottom) + 30px));color:#fff;text-shadow:0 1px 3px rgba(6,3,20,.98),0 0 18px rgba(6,3,20,.98)}
.dw-star.done .dw-word{opacity:0;animation:none}
.dw-star .dw-end{top:calc(var(--ny) + 2px);transition:opacity .2s}
.dw-star.done .dw-end{transition:opacity 1.1s .3s}
.dw-star .dw-end p{font-size:23px;line-height:1.6;margin:0;text-shadow:0 1px 4px rgba(6,4,34,.98),0 0 18px rgba(6,4,34,.95)}
.dw-star .dw-hb{font-size:clamp(34px,calc(var(--w)*.11),50px);line-height:1.4;margin-top:2px}
.dw-star .dw-btns{position:absolute;left:0;right:0;bottom:0}
.dw-star .dw-end button.g{background:rgba(14,6,40,.72)}
@media(max-height:700px){.dw-star .dw-end p{font-size:19px;line-height:1.45}.dw-star .dw-hb{font-size:30px}.dw-star .dw-end button{min-height:44px;padding:10px 24px}}
.dw-box{--w:100vw;background:#4a1c22}
@media(min-aspect-ratio:3/4){.dw-box{--w:min(100vw,51vh)}}
.dw-box canvas{height:100%}
.dw-box .dw-top{top:var(--ty);opacity:0;transform:none;transition:opacity .7s}
.dw-box.ok .dw-top{opacity:1}
.dw-box.up .dw-top{opacity:0}
.dw-box .dw-hi{font-size:clamp(30px,calc(var(--w)*.1),50px);color:#fff6e2;text-shadow:0 1px 3px rgba(74,12,26,.95),0 0 22px rgba(90,14,34,.9)}
.dw-box .dw-word{top:calc(var(--ny) + 4px);left:14px;right:14px;font-size:clamp(27px,calc(var(--w)*.082),42px);color:#fff2d2;text-shadow:0 1px 3px rgba(66,10,22,.98),0 0 20px rgba(80,12,28,.95)}
.dw-box .dw-hint{top:var(--hy);bottom:auto;color:#fff;text-shadow:0 1px 3px rgba(66,10,22,.98),0 0 18px rgba(80,12,28,.98)}
.dw-box .dw-word:not(.on){animation:none}
.dw-box .dw-end{transition:opacity .2s}
.dw-box.done .dw-end{transition:opacity 1.1s .3s}
.dw-box .dw-end p{font-size:23px;line-height:1.55;margin:0 0 12px;text-shadow:0 1px 4px rgba(50,6,18,.98),0 0 18px rgba(60,8,20,.95)}
.dw-box .dw-hb{font-size:clamp(34px,calc(var(--w)*.11),50px);line-height:1.4;margin-top:0}
.dw-box .dw-end button.g{background:rgba(60,10,22,.72)}
@media(max-height:700px){.dw-box .dw-end{bottom:max(14px,calc(env(safe-area-inset-bottom) + 8px))}.dw-box .dw-end p{font-size:18px;line-height:1.4;margin-bottom:8px}.dw-box .dw-hb{font-size:28px;line-height:1.3}.dw-box .dw-end button{min-height:44px;padding:9px 24px}}
.dw-globe{--w:100vw;background:rgb(1,1,18)}
@media(min-aspect-ratio:3/4){.dw-globe{--w:min(100vw,54vh)}}
.dw-globe canvas{height:100%}
.dw-globe .dw-top{top:max(5%,calc(env(safe-area-inset-top) + 56px));opacity:0;transform:none;transition:opacity .7s}
.dw-globe.ok .dw-top{opacity:1}
.dw-globe.up .dw-top{opacity:0}
.dw-globe .dw-hi{font-size:clamp(28px,calc(var(--w)*.092),46px);color:#fff3dc;text-shadow:0 1px 3px rgba(2,2,20,.95),0 0 24px rgba(255,190,90,.35)}
.dw-globe .dw-word{top:max(5%,calc(env(safe-area-inset-top) + 56px));left:16px;right:16px;font-size:clamp(25px,calc(var(--w)*.076),38px);line-height:1.5;color:#ffe9b8;text-shadow:0 1px 3px rgba(2,2,20,.95),0 0 22px rgba(2,2,20,.9)}
.dw-globe .dw-hint{bottom:max(40px,calc(env(safe-area-inset-bottom) + 26px));color:#fff;text-shadow:0 1px 3px rgba(4,2,14,.98),0 0 18px rgba(4,2,14,.98)}
.dw-globe .dw-end{top:auto;bottom:max(16px,calc(env(safe-area-inset-bottom) + 10px));padding:0;opacity:0;pointer-events:none;transition:opacity .2s}
.dw-globe.done .dw-end{opacity:1;pointer-events:auto;transition:opacity 1s .2s}
.dw-globe .dw-end::before{display:none}
.dw-globe .dw-end p{display:none}
.dw-globe .dw-btns{position:static}
.dw-globe .dw-end button{min-height:44px;padding:10px 24px}
.dw-globe .dw-end button.g{background:rgba(10,6,30,.74)}
.dw-lock{--w:100vw;background:rgb(19,33,76)}
@media(min-aspect-ratio:3/4){.dw-lock{--w:min(100vw,54vh)}}
.dw-lock canvas{height:100%}
.dw-lock .dw-top{top:max(5%,calc(env(safe-area-inset-top) + 56px));opacity:0;transform:none;transition:opacity .7s}
.dw-lock.ok .dw-top{opacity:1}
.dw-lock.up .dw-top{opacity:0}
.dw-lock .dw-hi{font-size:clamp(25px,calc(var(--w)*.076),38px);line-height:1.5;color:#fff3dc;text-shadow:0 1px 3px rgba(6,10,50,.95),0 0 20px rgba(6,10,50,.8)}
.dw-lock .dw-word{top:max(5%,calc(env(safe-area-inset-top) + 56px));left:12px;right:12px;font-size:clamp(23px,calc(var(--w)*.07),36px);line-height:1.5;color:#fff0c4;text-shadow:0 1px 3px rgba(6,10,50,.98),0 0 18px rgba(6,10,50,.95),0 0 6px rgba(6,10,50,.8)}
.dw-lock .dw-hint{bottom:max(34px,calc(env(safe-area-inset-bottom) + 20px));color:#fff;text-shadow:0 1px 3px rgba(20,8,2,.98),0 0 16px rgba(20,8,2,.98),0 0 6px rgba(20,8,2,.9)}
.dw-lock .dw-end{top:auto;bottom:max(16px,calc(env(safe-area-inset-bottom) + 10px));padding:0;opacity:0;pointer-events:none;transition:opacity .2s}
.dw-lock.done .dw-end{opacity:1;pointer-events:auto;transition:opacity 1s .2s}
.dw-lock .dw-end::before,.dw-lock .dw-end p{display:none}
.dw-lock .dw-btns{position:static}
.dw-lock .dw-end button{min-height:44px;padding:10px 24px}
.dw-lock .dw-end button.g{background:rgba(24,10,4,.82)}
.dw-kite{--w:100vw;background:#8d86ab;touch-action:none}
@media(min-aspect-ratio:3/4){.dw-kite{--w:min(100vw,54vh)}}
.dw-kite canvas{height:100%;touch-action:none}
.dw-kite .dw-top{top:max(5%,calc(env(safe-area-inset-top) + 56px));opacity:0;transform:none;transition:opacity .7s}
.dw-kite.ok .dw-top{opacity:1}
.dw-kite.up .dw-top{opacity:0}
.dw-kite .dw-hi{font-size:clamp(28px,calc(var(--w)*.092),46px);color:#fff8ee;text-shadow:0 1px 3px rgba(52,26,70,.95),0 0 22px rgba(70,30,80,.85)}
.dw-kite .dw-word{top:max(5%,calc(env(safe-area-inset-top) + 56px));left:14px;right:14px;font-size:clamp(26px,calc(var(--w)*.08),40px);line-height:1.5;color:#fff6dd;text-shadow:0 1px 3px rgba(44,20,62,.98),0 0 20px rgba(60,26,74,.95),0 0 6px rgba(44,20,62,.8)}
.dw-kite .dw-hint{bottom:max(40px,calc(env(safe-area-inset-bottom) + 26px));color:#fff;text-shadow:0 1px 3px rgba(20,8,10,.98),0 0 18px rgba(20,8,10,.98),0 0 6px rgba(20,8,10,.9)}
.dw-kite .dw-end{top:auto;bottom:max(16px,calc(env(safe-area-inset-bottom) + 10px));padding:0;opacity:0;pointer-events:none;transition:opacity .2s}
.dw-kite.done .dw-end{opacity:1;pointer-events:auto;transition:opacity 1s .2s}
.dw-kite .dw-end::before,.dw-kite .dw-end p{display:none}
.dw-kite .dw-btns{position:static}
.dw-kite .dw-end button{min-height:44px;padding:10px 24px}
.dw-kite .dw-end button.g{background:rgba(34,14,24,.82)}
.dw-hg{--w:100vw;background:#0b0f2b;touch-action:none}
@media(min-aspect-ratio:3/4){.dw-hg{--w:min(100vw,54vh)}}
.dw-hg canvas{height:100%;touch-action:none}
.dw-hg .dw-top{top:max(3%,calc(env(safe-area-inset-top) + 50px));opacity:0;transform:none;transition:opacity .7s}
.dw-hg.ok .dw-top{opacity:1}
.dw-hg.up .dw-top{opacity:0}
.dw-hg .dw-hi{font-size:clamp(27px,calc(var(--w)*.088),44px);color:#fff4da;text-shadow:0 1px 3px rgba(8,8,26,.95),0 0 22px rgba(8,8,26,.9)}
.dw-hg .dw-sub{margin:0;font-size:17px;font-weight:500;color:#f4d999;text-shadow:0 1px 3px rgba(8,8,26,.98),0 0 14px rgba(8,8,26,.95)}
.dw-hg .dw-word{top:max(3.2%,calc(env(safe-area-inset-top) + 50px));left:14px;right:14px;font-size:clamp(25px,calc(var(--w)*.076),38px);line-height:1.55;color:#fff2cc;text-shadow:0 1px 3px rgba(8,8,26,.98),0 0 20px rgba(8,8,26,.95),0 0 6px rgba(8,8,26,.85)}
.dw-hg .dw-hint{bottom:max(34px,calc(env(safe-area-inset-bottom) + 22px));color:#fff;text-shadow:0 1px 3px rgba(8,8,26,.98),0 0 18px rgba(8,8,26,.98),0 0 6px rgba(8,8,26,.9)}
.dw-hg .dw-end{top:auto;bottom:max(16px,calc(env(safe-area-inset-bottom) + 10px));padding:0;opacity:0;pointer-events:none;transition:opacity .2s}
.dw-hg.done .dw-end{opacity:1;pointer-events:auto;transition:opacity 1s .2s}
.dw-hg .dw-end::before,.dw-hg .dw-end p{display:none}
.dw-hg .dw-btns{position:static}
.dw-hg .dw-end button{min-height:44px;padding:10px 24px}
.dw-hg .dw-end button.g{background:rgba(10,10,30,.82)}
.dw-cal{--w:100vw;background:#130d22;touch-action:none}
@media(min-aspect-ratio:3/4){.dw-cal{--w:min(100vw,54vh)}}
.dw-cal canvas{height:100%;touch-action:none}
.dw-cal .dw-top{top:max(3%,calc(env(safe-area-inset-top) + 50px));opacity:0;transform:none;transition:opacity .7s}
.dw-cal.ok .dw-top{opacity:1}
.dw-cal.up .dw-top{opacity:0}
.dw-cal .dw-hi{font-size:clamp(27px,calc(var(--w)*.088),44px);color:#fff4da;text-shadow:0 1px 3px rgba(12,6,14,.96),0 0 22px rgba(12,6,14,.9)}
.dw-cal .dw-sub{margin:0;font-size:17px;font-weight:500;color:#f4d999;text-shadow:0 1px 3px rgba(12,6,14,.98),0 0 14px rgba(12,6,14,.95)}
.dw-cal .dw-word{top:max(4%,calc(env(safe-area-inset-top) + 52px));left:12px;right:12px;font-size:clamp(30px,calc(var(--w)*.09),46px);line-height:1.6;color:#fff2cc;text-shadow:0 1px 3px rgba(12,6,14,.98),0 0 22px rgba(12,6,14,.95)}
.dw-cal .dw-hint{bottom:max(30px,calc(env(safe-area-inset-bottom) + 18px));color:#fff;text-shadow:0 1px 3px rgba(12,6,14,.98),0 0 18px rgba(12,6,14,.98),0 0 6px rgba(12,6,14,.9)}
.dw-cal .dw-end{top:auto;bottom:max(16px,calc(env(safe-area-inset-bottom) + 10px));padding:0;opacity:0;pointer-events:none;transition:opacity .2s}
.dw-cal.done .dw-end{opacity:1;pointer-events:auto;transition:opacity 1s .2s}
.dw-cal .dw-end::before,.dw-cal .dw-end p{display:none}
.dw-cal .dw-btns{position:static}
.dw-cal .dw-end button{min-height:44px;padding:10px 24px}
.dw-cal .dw-end button.g{background:rgba(20,10,18,.84)}
.dw-pl{--w:100vw;background:#3a2026;touch-action:none}
@media(min-aspect-ratio:3/4){.dw-pl{--w:min(100vw,54vh)}}
.dw-pl canvas{height:100%;touch-action:none}
.dw-pl .dw-top{top:max(3%,calc(env(safe-area-inset-top) + 50px));opacity:0;transform:none;transition:opacity .7s}
.dw-pl.ok .dw-top{opacity:1}
.dw-pl.up .dw-top{opacity:0}
.dw-pl .dw-hi{font-size:clamp(27px,calc(var(--w)*.088),44px);color:#fff4da;text-shadow:0 1px 3px rgba(34,10,22,.95),0 0 22px rgba(34,10,22,.9)}
.dw-pl .dw-sub{margin:0;font-size:17px;font-weight:500;color:#ffd9a8;text-shadow:0 1px 3px rgba(34,10,22,.98),0 0 14px rgba(34,10,22,.95)}
.dw-pl .dw-word{top:max(3.2%,calc(env(safe-area-inset-top) + 50px));left:14px;right:14px;font-size:clamp(24px,calc(var(--w)*.072),36px);line-height:1.55;color:#fff2cc;text-shadow:0 1px 3px rgba(34,10,22,.98),0 0 20px rgba(34,10,22,.95),0 0 6px rgba(34,10,22,.85)}
.dw-pl .dw-word small{display:block;margin-top:4px;font-size:.76em;color:#ffd9a8}
.dw-pl .dw-hint{bottom:max(34px,calc(env(safe-area-inset-bottom) + 22px));color:#fff;text-shadow:0 1px 3px rgba(34,10,22,.98),0 0 18px rgba(34,10,22,.98),0 0 6px rgba(34,10,22,.9)}
.dw-pl .dw-end{top:auto;bottom:max(16px,calc(env(safe-area-inset-bottom) + 10px));padding:0;opacity:0;pointer-events:none;transition:opacity .2s}
.dw-pl.done .dw-end{opacity:1;pointer-events:auto;transition:opacity 1s .2s}
.dw-pl .dw-end::before,.dw-pl .dw-end p{display:none}
.dw-pl .dw-btns{position:static}
.dw-pl .dw-end button{min-height:44px;padding:10px 24px}
.dw-pl .dw-end button.g{background:rgba(40,14,26,.82)}
/* فجر 2/1: وياج بالطريق */
.rd{--u:.36px;background:#1a0d12}
.rd button,.rd textarea{-webkit-tap-highlight-color:transparent}
.rd>canvas:first-child{display:none}
.rd-stage{position:absolute;overflow:hidden}
.rd-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.rd-box{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:calc(var(--u)*34);color:#3a2010}
.rd-box p{margin:0}
.rd-box .rd-reply{width:100%;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*34)}
.rd-head{font:700 calc(var(--u)*44)/1.4 Tajawal,sans-serif;color:#8a4a1c}
.rd-box .rd-sub{font:500 calc(var(--u)*38)/1.4 Tajawal,sans-serif;color:#8a4a1c;margin-top:calc(var(--u)*-22)}
.rd-main{font:700 calc(var(--u)*96)/1.55 'Aref Ruqaa',Amiri,serif}
.rd-box .rd-main.xl{font-size:calc(var(--u)*108)}
.rd-box .rd-main.sm{font-size:calc(var(--u)*72)}
.rd-box .rd-main.red{font-size:calc(var(--u)*98);color:#6d1526}
.rd-sign{font:400 calc(var(--u)*62)/1.5 'Aref Ruqaa',serif;color:#8c1f2d}
.rd-line{font:400 calc(var(--u)*52)/1.7 Amiri,serif;overflow-wrap:anywhere}
.rd-small{font:500 calc(var(--u)*36)/1.6 Tajawal,sans-serif;color:#8a4a1c}
.rd-btn{font:800 calc(var(--u)*46)/1.4 Tajawal,sans-serif;color:#3a1c06;background:linear-gradient(#ffe6a8,#eebc52);border:0;border-radius:999px;padding:calc(var(--u)*24) calc(var(--u)*70);min-height:46px;box-shadow:0 calc(var(--u)*10) calc(var(--u)*30) rgba(40,15,0,.35);cursor:pointer}
.rd-btn:active{transform:scale(.96)}
.rd-btn:disabled{opacity:.65}
.rd-ans{width:90%;font:500 max(16px,calc(var(--u)*40))/1.6 Tajawal,sans-serif;color:#3a2010;text-align:center;background:rgba(255,255,255,.5);border:0;border-bottom:2px solid #b08a5a;border-radius:10px 10px 0 0;padding:8px;resize:none;-webkit-user-select:text;user-select:text;touch-action:auto}
.rd-play{display:flex;align-items:center;gap:calc(var(--u)*30);background:#7d1f33;color:#fff3dc;border:0;border-radius:999px;padding:calc(var(--u)*20) calc(var(--u)*56) calc(var(--u)*20) calc(var(--u)*28);font:700 calc(var(--u)*44)/1.4 Tajawal,sans-serif;cursor:pointer}
.rd-play i{width:calc(var(--u)*90);height:calc(var(--u)*90);border-radius:50%;background:#ffe2a0 linear-gradient(#7d1f33,#7d1f33) center/36% 40% no-repeat;clip-path:circle(50%)}
.rd-play:not(.on) i{background:#ffe2a0;position:relative}
.rd-play:not(.on) i::after{content:'';position:absolute;left:32%;top:28%;border-style:solid;border-width:calc(var(--u)*20) calc(var(--u)*34) calc(var(--u)*20) 0;border-color:transparent #7d1f33 transparent transparent}
.rd-snow{position:absolute;inset:0;z-index:1;pointer-events:none}
/* شريط الطريق: خمس أظرف وسيارة تتقدم من اليمين لليسار */
.rd-road{position:absolute;z-index:3;left:12px;right:68px;top:max(12px,calc(env(safe-area-inset-top) + 2px));height:52px;border-radius:26px;background:rgba(22,8,16,.66)}
.rd-dash{position:absolute;left:28px;right:28px;top:20px;height:2px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.5) 0 6px,transparent 6px 11px)}
.rd-env{position:absolute;top:0;right:calc(8px + (100% - 56px)*var(--i)/4);width:40px;height:40px;border:0;background:none;padding:0;display:grid;place-items:center;cursor:pointer}
.rd-env svg{width:27px;height:21px;fill:#4d3d45;stroke:#b9a7ae;stroke-width:2;stroke-linejoin:round}
.rd-env svg .f{fill:none}
.rd-env.e-ready svg{fill:#f6c862;stroke:#7a3d0c;animation:dwBeat 1.3s infinite}
.rd-env.e-open svg{fill:#fff3dc;stroke:#c98a3a}
.rd-env.e-cur::after{content:'';position:absolute;top:33px;left:12px;width:16px;height:3px;border-radius:3px;background:#ffe2a0}
.rd-env.e-no svg{animation:dwBad .5s}
.rd-car{position:absolute;top:36px;--p:0;right:calc(16px + (100% - 56px)*var(--p));width:24px;height:15px;transition:right 1.2s}
.rd-car svg{display:block;width:24px;height:15px;fill:#ffe2a0;transform:scaleX(-1)}
.rd-status{position:absolute;z-index:3;left:0;right:0;bottom:max(14px,env(safe-area-inset-bottom));width:fit-content;max-width:calc(100% - 28px);margin:0 auto;text-align:center;font:700 14px/1.7 Tajawal,sans-serif;color:#fff;background:rgba(22,8,16,.72);border-radius:18px;padding:7px 16px}
.rd-status[hidden]{display:none}
/* الواجهة الأولى */
.rd-intro{position:absolute;inset:0;z-index:2;display:none;flex-direction:column;justify-content:space-between;align-items:center;text-align:center;padding:calc(env(safe-area-inset-top) + 9vh) 22px calc(env(safe-area-inset-bottom) + 24px)}
.rd.is-intro .rd-intro{display:flex}
.rd.is-intro .rd-road,.rd.is-intro .rd-status,.rd.is-intro .rd-box{display:none}
.rd-intro h2{margin:0;font:700 clamp(44px,13vw,66px)/1.4 'Aref Ruqaa',serif;color:#3b1430}
.rd-lead{margin:0 0 18px;font:400 25px/1.8 Amiri,serif;color:#fff4e2;text-shadow:0 2px 12px rgba(0,0,0,.85)}
.rd-intro .rd-btn{font-size:20px;padding:14px 46px}
.rd-note{margin:44px auto 0;max-width:310px;font:500 13.5px/1.7 Tajawal,sans-serif;color:#f7eadc;text-shadow:0 1px 6px rgba(0,0,0,.95)}
/* الطريق اللي يمشي */
.rd-pos,.rd-vid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.rd-vid{opacity:0;transition:opacity .6s;pointer-events:none}
.rd-vid.on{opacity:1}
.rd-vid::-webkit-media-controls-start-playback-button{display:none!important;-webkit-appearance:none}
.rd-bg{transition:opacity .7s}
.rd.is-road .rd-bg{opacity:0}
.rd.is-road .rd-box{visibility:hidden}
.rd-stage.rd-drift{animation:rdDrift 16s ease-in-out infinite alternate}
@keyframes rdDrift{from{transform:scale(1)}to{transform:scale(1.035) translateY(-.6%)}}
.rd-two{width:calc(var(--u)*510);height:auto;display:block;margin:calc(var(--u)*-16) 0 calc(var(--u)*-22);filter:drop-shadow(0 0 calc(var(--u)*26) rgba(255,196,92,.55))}
.rd-on{position:absolute;z-index:3;left:0;right:0;bottom:max(12px,env(safe-area-inset-bottom));width:fit-content;max-width:calc(100% - 28px);margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:1px;border:0;border-radius:22px;padding:7px 24px 8px;background:linear-gradient(#ffe6a8,#eebc52);color:#3a1c06;box-shadow:0 8px 24px rgba(30,10,0,.45);cursor:pointer}
.rd-on b{font:800 17px/1.5 Tajawal,sans-serif}
.rd-on span{font:600 12.5px/1.5 Tajawal,sans-serif;color:#5a3210}
.rd-on:active{transform:scale(.97)}
.rd-on[hidden]{display:none}
/* الظرف الحقيقي: يجي من آخر الطريق، ينكسر ختمه، وتصعد البطاقة منه */
.rd-seal{--lw:min(80vw,330px,46vh);--lh:calc(var(--lw)*1.3152);position:absolute;inset:0;z-index:2;display:none;overflow:hidden}
.rd.is-sealed .rd-seal{display:block}
.rd-seal p{position:absolute;left:0;right:0;width:fit-content;margin:0 auto;font:800 18px/1.6 Tajawal,sans-serif;color:#fff3dc;background:rgba(22,8,16,.72);border-radius:20px;padding:5px 20px;animation:rdIn .6s .9s both}
.rd-seal .rd-new{bottom:calc(50% + var(--lh)*.3 + 14px)}
.rd-seal .rd-sm{top:calc(50% + var(--lh)*.29 + 44px);font-weight:600;font-size:14px;animation-delay:1.3s}
.rd-letter{position:absolute;left:calc(50% - var(--lw)/2);top:calc(50% - var(--lh)*.725);width:var(--lw);height:var(--lh);border:0;padding:0;background:none;cursor:pointer;transition:transform .8s cubic-bezier(.3,.7,.2,1)}
.rd-fly{will-change:transform;position:absolute;inset:0;display:block;transform-origin:50% 62%;animation:rdFly 1.15s var(--d,.35s) cubic-bezier(.16,.8,.24,1) both;filter:drop-shadow(0 calc(var(--lw)*.05) calc(var(--lw)*.07) rgba(0,0,0,.5))}
@keyframes rdFly{0%{opacity:0;transform:translateY(-6%) scale(.06) rotate(-9deg)}14%{opacity:1}100%{opacity:1;transform:none}}
.rd-fly img{position:absolute;display:block;height:auto;-webkit-user-drag:none}
.rd-shut{left:.1%;top:45.5%;width:99.8%;transition:opacity .3s .26s}
.rd-front{left:0;top:47.93%;width:100%;opacity:0}
.rd-in,.rd-flap{position:absolute;left:0;width:100%;background:url(media/d18-env-back.webp) 0 0/100% auto no-repeat;opacity:0}
.rd-flap{top:0;height:48.7%;transform-origin:50% 100%;transform:scaleY(-.7)}
.rd-in{top:48.6%;height:27.4%;background-position:0 100%}
.rd-slot{position:absolute;inset:0;clip-path:inset(-60% 0 1.6% 0);opacity:0}
.rd-paper{position:absolute;left:7.5%;top:8.7%;width:85.1%;aspect-ratio:647/835;background:url(media/d18-env-card.webp) 0 0/100% 100% no-repeat;transform:translateY(47%);display:flex;flex-direction:column;align-items:center;padding-top:25%;box-sizing:border-box}
.rd-paper em{font:700 calc(var(--lw)*.095)/1.5 'Aref Ruqaa',serif;color:#6d1526}
.rd-paper small{font:400 calc(var(--lw)*.066)/1.6 Amiri,serif;color:#8a4a1c}
.rd.is-opening .rd-letter{transform:translateY(12%)}
.rd.is-opening .rd-shut{opacity:0;animation:rdCrack .28s}
@keyframes rdCrack{25%{transform:rotate(-1.4deg) scale(1.01)}60%{transform:rotate(1.3deg) scale(1.015)}}
.rd.is-opening .rd-front,.rd.is-opening .rd-in,.rd.is-opening .rd-slot,.rd.is-opening .rd-flap{opacity:1}
.rd.is-opening .rd-flap{transform:none;transition:transform .6s .24s cubic-bezier(.3,.6,.3,1)}
.rd.is-opening .rd-paper{transform:none;transition:transform .95s .74s cubic-bezier(.2,.75,.25,1)}
.rd.is-opening .rd-seal p{opacity:0;animation:none;transition:opacity .2s}
.rd.is-opening.is-shown .rd-letter{transform:translateY(20%) scale(1.5);opacity:0;transition:transform .7s ease-in,opacity .55s}
.rd.is-shown .rd-box>*{animation:rdIn .7s both}
.rd.is-shown .rd-box>:nth-child(2){animation-delay:.12s}
.rd.is-shown .rd-box>:nth-child(3){animation-delay:.3s}
.rd.is-shown .rd-box>:nth-child(4){animation-delay:.6s}
.rd.is-shown .rd-box>:nth-child(5){animation-delay:.85s}
.rd.is-shown .rd-box>:nth-child(6){animation-delay:1.05s}
@keyframes rdIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.rd .dw-hand{z-index:4}
@media (prefers-reduced-motion:reduce){.rd-env.e-ready svg,.rd-fly,.rd-seal p,.rd-stage.rd-drift{animation:none}.rd.is-shown .rd-box>*{animation:none}.rd-letter *,.rd-letter{transition:none!important}}
.rd-play.on i{animation:rdv 1.1s ease-in-out infinite}
@keyframes rdv{50%{transform:scale(1.14)}}
@media (prefers-reduced-motion:reduce){.rd-play.on i{animation:none}}
.rd .rd-play~.rd-reply{margin-top:calc(var(--u)*150)}
`;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v,a=0,b=1) => Math.max(a,Math.min(b,v));
  const lerp = (a,b,t) => a+(b-a)*t;
  const ease = t => t*t*(3-2*t);
  const hex = h => [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const mix = (a,b,t) => a.map((v,i)=>Math.round(lerp(v,b[i],t)));
  const css = (c,a=1) => 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')';
  function rng(s){ return () => (s = (s*16807)%2147483647)/2147483647; }

  /* ألوان السما من آخر الليل لحد الشروق: فوق، وسط، قريب الأفق، الأفق */
  const SKY = [
    [0,  '#080320','#150a3a','#2a1150','#43195c'],
    [.3, '#120a3c','#31185f','#7a2d72','#c2557a'],
    [.6, '#2a2468','#7a3d86','#e0708a','#ffac78'],
    [1,  '#3c4a9c','#a05a9c','#ff9a82','#ffd88a']].map(k=>[k[0],...k.slice(1).map(hex)]);
  function skyAt(p){ let i=0; while(i<SKY.length-2 && p>SKY[i+1][0]) i++; const a=SKY[i],b=SKY[i+1],t=clamp((p-a[0])/(b[0]-a[0])); return [1,2,3,4].map(k=>mix(a[k],b[k],t)); }

  /* ---------- نخلة: جذع مايل وسعف بيه خوص ---------- */
  function palm(x, bx, by, h, lean, R, F=1){
    const tx=bx+lean, ty=by-h, cx=bx+lean*.15, cy=by-h*.55, w=h*.034*(.5+.5*F);
    x.beginPath(); x.moveTo(bx-w*1.25,by); x.quadraticCurveTo(cx-w*.8,cy,tx-w*.55,ty); x.lineTo(tx+w*.55,ty); x.quadraticCurveTo(cx+w*.8,cy,bx+w*1.25,by); x.fill();
    for(let k=1;k<26;k++){ const t=k/26, u=1-t, px=u*u*bx+2*u*t*cx+t*t*tx, py=u*u*by+2*u*t*cy+t*t*ty, ww=lerp(w*1.45,w*.8,t); x.beginPath(); x.moveTo(px-ww,py-h*.008); x.lineTo(px+ww,py-h*.008); x.lineTo(px+ww*.75,py+h*.012); x.lineTo(px-ww*.75,py+h*.012); x.fill(); }
    x.beginPath(); x.arc(tx,ty,w*1.5,0,7); x.fill();
    const n=19; x.lineCap='round';
    for(let i=0;i<n;i++){
      const a=lerp(-Math.PI*1.16,Math.PI*.16,i/(n-1))+(R()-.5)*.12, L=h*F*lerp(.36,.46,R()), droop=h*F*(.10+.17*Math.abs(Math.cos(a)))*(1+R()*.3);
      const ex=tx+Math.cos(a)*L, ey=ty+Math.sin(a)*L+droop, mx=tx+Math.cos(a)*L*.58, my=ty+Math.sin(a)*L*.78-h*F*.035;
      x.lineWidth=Math.max(.8,h*.007); x.beginPath(); x.moveTo(tx,ty); x.quadraticCurveTo(mx,my,ex,ey); x.stroke();
      const m=Math.max(14,Math.round(h*F/7)); x.lineWidth=Math.max(.5,h*.0042);
      for(let k=2;k<=m;k++){ const t=k/m,u=1-t, px=u*u*tx+2*u*t*mx+t*t*ex, py=u*u*ty+2*u*t*my+t*t*ey, dx=2*u*(mx-tx)+2*t*(ex-mx), dy=2*u*(my-ty)+2*t*(ey-my), g=Math.atan2(dy,dx), l=h*F*.088*Math.sin(Math.PI*clamp(t*.82+.14));
        for(const s of [-1,1]){ const q=g+s*(.62+.1*R()); x.beginPath(); x.moveTo(px,py); x.quadraticCurveTo(px+Math.cos(q)*l*.6,py+Math.sin(q)*l*.6,px+Math.cos(q)*l,py+Math.sin(q)*l+l*.28); x.stroke(); } }
    }
    for(const s of [-1,1]) for(let k=0;k<9;k++){ x.beginPath(); x.ellipse(tx+s*w*(1.5+R()*1.5),ty+w*(1.6+R()*3.2),w*.5,w*.75,0,0,7); x.fill(); }
  }

  /* ---------- بغداد من بعيد: قبة ومنارتين وبيوت ونخيل ---------- */
  function city(x, W, Y, s, R, win){
    x.fillRect(0,Y-2*s,W,4*s);
    for(let px=-10*s; px<W+10*s;){ const w=(13+R()*20)*s, h=(7+R()*17)*s; x.fillRect(px,Y-h,w+.6,h); if(R()<.3) x.fillRect(px+w*.3,Y-h-4*s,w*.22,4*s);
      for(let k=0;k<2;k++) if(R()<.5) win.push([px+w*(.2+R()*.6),Y-h*(.25+R()*.5),(.7+R()*.5)*s]); px+=w; }
    const c=W*.27, d=17*s, b=Y-27*s;
    x.fillRect(c-d*1.25,b,d*2.5,27*s);
    x.fillRect(c-d*.82,b-7*s,d*1.64,8*s);
    x.beginPath(); x.moveTo(c-d*.8,b-6*s); x.bezierCurveTo(c-d*1.25,b-21*s,c-d*.5,b-31*s,c,b-41*s); x.bezierCurveTo(c+d*.5,b-31*s,c+d*1.25,b-21*s,c+d*.8,b-6*s); x.fill();
    x.fillRect(c-.6*s,b-50*s,1.2*s,11*s); x.lineWidth=1.1*s; x.beginPath(); x.arc(c,b-52*s,2.4*s,-.7,3.9); x.stroke();
    for(const m of [c-d*2.15,c+d*2.15]){ x.fillRect(m-2.5*s,Y-70*s,5*s,70*s); x.fillRect(m-4.2*s,Y-58*s,8.4*s,2.6*s); x.fillRect(m-3.8*s,Y-70*s,7.6*s,2.2*s);
      x.beginPath(); x.moveTo(m-2.7*s,Y-70*s); x.quadraticCurveTo(m-3.4*s,Y-78*s,m,Y-85*s); x.quadraticCurveTo(m+3.4*s,Y-78*s,m+2.7*s,Y-70*s); x.fill(); win.push([m,Y-62*s,1.3*s]); }
    for(const [u,h,l] of [[.04,42,-3],[.52,34,2],[.60,46,4],[.655,32,-3],[.80,44,3],[.87,56,-5],[.95,38,3]]) palm(x,W*u,Y,h*s,l*s,R);
  }

  /* ---------- المشهد المشترك ---------- */
  function Scene(cv, opt){
    const x=cv.getContext('2d'); let W,H,K,far,near,win,stars,hy;
    function size(){
      K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; cv.width=W*K; cv.height=H*K; hy=H*opt.horizon;
      const R=rng(71), s=clamp(Math.min(W/400,H/800),.75,1.7); win=[];
      far=document.createElement('canvas'); far.width=W*K; far.height=H*K; let f=far.getContext('2d'); f.scale(K,K); f.fillStyle=f.strokeStyle='#000'; city(f,W,hy,s,R,win);
      near=document.createElement('canvas'); near.width=W*K; near.height=H*K; f=near.getContext('2d'); f.scale(K,K); f.fillStyle=f.strokeStyle='#000';
      if(opt.palms){
        const G=rng(17), L=H*.56;
        f.beginPath(); f.moveTo(0,H); f.lineTo(0,H*.925); f.bezierCurveTo(W*.16,H*.91,W*.3,H*.955,W*.5,H*.972); f.bezierCurveTo(W*.7,H*.955,W*.86,H*.905,W,H*.915); f.lineTo(W,H); f.fill();
        const F=clamp(W*.62/L,.3,1); palm(f,-W*.015,H*.95,L,W*.085,G,F); palm(f,W*1.03,H*.95,L*.72,-W*.075,G,F*1.12);
        f.lineWidth=1.3; for(let i=0;i<90;i++){ const gx=G()*W, e=Math.abs(gx/W-.5)*2, gy=H*(.975-.055*e), gh=(8+G()*18)*e+3; f.beginPath(); f.moveTo(gx,gy+6); f.quadraticCurveTo(gx,gy-gh*.5,gx+(G()-.5)*12,gy-gh); f.stroke(); }
      }
      stars=Array.from({length:Math.round(W*H/2300)},()=>({x:R()*W,y:Math.pow(R(),1.25)*hy*.97,r:Math.pow(R(),3)*1.3+.35,p:R()*6.28,v:.5+R()*1.6,c:R()<.25?'255,222,170':'235,232,255'}));
    }
    const tint = (img,col) => { // يلوّن الظل الأسود بلون الوقت، ويعيد الرسم بس إذا تغيّر اللون
      const t=img.tc||(img.tc=document.createElement('canvas')); if(img.tcol===col) return t; img.tcol=col;
      if(t.width!==img.width){ t.width=img.width; t.height=img.height; }
      const c=t.getContext('2d'); c.globalCompositeOperation='copy'; c.drawImage(img,0,0); c.globalCompositeOperation='source-in'; c.fillStyle=col; c.fillRect(0,0,t.width,t.height); return t; };
    function draw(t,p,sun,mid){
      x.setTransform(K,0,0,K,0,0);
      const C=skyAt(p), g=x.createLinearGradient(0,0,0,hy); g.addColorStop(0,css(C[0])); g.addColorStop(.45,css(C[1])); g.addColorStop(.82,css(C[2])); g.addColorStop(1,css(C[3])); x.fillStyle=g; x.fillRect(0,0,W,hy+1);
      const sa=clamp(1-p*1.55); if(sa>0) for(const s of stars){ const a=sa*(still?.8:.45+.55*Math.abs(Math.sin(s.p+t*s.v*.6))); x.fillStyle='rgba('+s.c+','+a+')'; x.beginPath(); x.arc(s.x,s.y,s.r,0,7); x.fill(); }
      if(sun){
        const r=sun.r, big=Math.max(W,H*.6)*(.55+.45*p); x.globalCompositeOperation='lighter';
        let q=x.createRadialGradient(sun.x,sun.y,r*.5,sun.x,sun.y,big); q.addColorStop(0,'rgba(255,176,96,'+(.30+.32*p)+')'); q.addColorStop(.3,'rgba(255,120,110,'+(.16+.1*p)+')'); q.addColorStop(1,'rgba(255,90,120,0)'); x.fillStyle=q; x.fillRect(0,0,W,hy);
        if(p>.35){ const ra=clamp((p-.35)/.5)*.13; x.save(); x.translate(sun.x,sun.y); x.rotate(still?0:t*.025); for(let i=0;i<14;i++){ const L=big*(i%2?.8:1.1); x.rotate(Math.PI*2/14); const w=i%2?.035:.06, gr=x.createLinearGradient(0,0,0,-L); gr.addColorStop(0,'rgba(255,214,140,'+ra+')'); gr.addColorStop(1,'rgba(255,180,120,0)'); x.fillStyle=gr; x.beginPath(); x.moveTo(0,0); x.lineTo(-L*w,-L); x.lineTo(L*w,-L); x.fill(); } x.restore(); }
        x.globalCompositeOperation='source-over';
        q=x.createRadialGradient(sun.x,sun.y,0,sun.x,sun.y,r*1.9); q.addColorStop(0,'rgba(255,240,190,.95)'); q.addColorStop(.5,'rgba(255,214,130,.85)'); q.addColorStop(.56,'rgba(255,196,110,.35)'); q.addColorStop(1,'rgba(255,160,90,0)'); x.fillStyle=q; x.beginPath(); x.arc(sun.x,sun.y,r*1.9,0,7); x.fill();
        q=x.createLinearGradient(0,sun.y-r,0,sun.y+r); q.addColorStop(0,'#fffbe6'); q.addColorStop(.55,'#ffe08c'); q.addColorStop(1,'#ffab58'); x.fillStyle=q; x.beginPath(); x.arc(sun.x,sun.y,r,0,7); x.fill();
      }
      mid && mid(x);
      const fc=mix(hex('#0a0420'),hex('#5b2358'),clamp(p*1.05));
      x.drawImage(tint(far,css(fc)),0,0,W,H);
      const wa=clamp(1-p*1.3); if(wa>0){ x.fillStyle='rgba(255,206,120,'+.85*wa+')'; for(const w of win) x.fillRect(w[0]-w[2],w[1]-w[2],w[2]*1.7,w[2]*2); }
      // دجلة: انعكاس السما والمدينة ولمعة الشمس
      const g2=x.createLinearGradient(0,hy,0,H), dk=hex('#0a0424'); g2.addColorStop(0,css(mix(C[3],dk,.28))); g2.addColorStop(.35,css(mix(C[2],dk,.42))); g2.addColorStop(1,css(mix(C[0],dk,.5))); x.fillStyle=g2; x.fillRect(0,hy,W,H-hy);
      x.save(); x.beginPath(); x.rect(0,hy,W,H-hy); x.clip(); x.globalAlpha=.42; x.translate(0,hy*2); x.scale(1,-1); x.drawImage(far.tc,0,0,W,H); x.restore();
      if(sun){ const up=clamp((hy-sun.y)/(sun.r*2)+.25); x.globalCompositeOperation='lighter'; const R=rng(9); for(let i=0;i<64;i++){ const d=i/64, y=hy+2+Math.pow(d,1.35)*(H-hy), w=(sun.r*(.5+R()*.9))*(1+d*.9), o=(R()-.5)*sun.r*(.6+d*1.5), a=up*(.5-.3*d)*(still?.8:.45+.55*Math.sin(t*(1+R()*2)+i*1.7)); if(a<=0) continue; x.fillStyle='rgba(255,'+Math.round(205-40*d)+',130,'+a+')'; x.beginPath(); x.ellipse(sun.x+o,y,w*.5,.9+d*2,0,0,7); x.fill(); } x.globalCompositeOperation='source-over'; }
      x.lineWidth=1; for(let i=0;i<16;i++){ const d=(i+.5)/16, y=hy+Math.pow(d,1.5)*(H-hy), sh=still?0:Math.sin(t*.5+i*2.1)*14; x.strokeStyle=css(C[3],.05+.10*(1-d)); x.beginPath(); for(let u=((i*83)%120)-60+sh;u<W;u+=120+(i*37)%70){ x.moveTo(u,y); x.lineTo(u+34+d*46,y); } x.stroke(); }
      if(opt.palms) x.drawImage(tint(near,css(mix(hex('#050212'),hex('#200a2c'),p))),0,0,W,H);
    }
    size(); return {x,size,draw,get W(){return W},get H(){return H},get hy(){return hy}};
  }

  /* ---------- ألعاب نارية ذهبية ---------- */
  function Fire(){
    const P=[]; const COL=['255,231,166','243,196,96','255,160,190','255,250,235'];
    return { burst(cx,cy,n=70,pow=1,heart=false){ if(still) return; for(let i=0;i<n;i++){ let vx,vy; const a=i/n*6.283; if(heart){ vx=16*Math.sin(a)**3*9*pow; vy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*9*pow; } else { const s=(60+Math.random()*130)*pow; vx=Math.cos(a)*s; vy=Math.sin(a)*s; } P.push({x:cx,y:cy,vx,vy,l:0,m:1.3+Math.random()*.9,r:.9+Math.random()*1.4,c:COL[heart?2:Math.random()*4|0]}); } },
      draw(x,dt){ x.save(); x.lineCap='round'; for(let i=P.length;i--;){ const q=P[i]; q.l+=dt; if(q.l>q.m){ P.splice(i,1); continue; } const k=Math.pow(.22,dt); q.vx*=k; q.vy=q.vy*k+55*dt; q.x+=q.vx*dt; q.y+=q.vy*dt; const a=Math.pow(1-q.l/q.m,1.3); x.strokeStyle='rgba('+q.c+','+a+')'; x.lineWidth=q.r*1.7; x.beginPath(); x.moveTo(q.x-q.vx*.07,q.y-q.vy*.07); x.lineTo(q.x,q.y); x.stroke(); } x.restore(); } };
  }

  /* ---------- نغمات ناعمة ---------- */
  function Chime(){ let ac; const wake=()=>{ try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); ac.resume(); }catch(e){} };
    const note=(f,when=0,vol=.13,len=1.8)=>{ if(!ac) return; const t=ac.currentTime+when; [[1,1],[2,.28],[3,.1]].forEach(([m,v])=>{ const o=ac.createOscillator(),g=ac.createGain(); o.type='sine'; o.frequency.value=f*m; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol*v,t+.012); g.gain.exponentialRampToValueAtTime(.0005,t+len/m); o.connect(g).connect(ac.destination); o.start(t); o.stop(t+len+.05); }); };
    return {wake,note,chord(){ [261.6,329.6,392,493.9,587.3,784].forEach((f,i)=>note(f,i*.11,.11,3.4)); },close(){ try{ ac&&ac.close(); }catch(e){} }}; }
  const SCALE=[261.6,293.7,329.6,392,440,523.3,587.3,659.3,784,880,1046.5,1174.7,1318.5,1568];

  /* ---------- الغلاف ---------- */
  function shell(label, html, onClose){
    if(!document.getElementById('dw-css')){ const s=document.createElement('style'); s.id='dw-css'; s.textContent=CSS; document.head.appendChild(s); }
    const el=document.createElement('div'); el.className='dw'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label',label); el.tabIndex=-1;
    el.innerHTML='<canvas aria-hidden="true"></canvas><button type="button" class="dw-x" aria-label="سدّي"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg></button>'+html; document.body.appendChild(el); el.focus();
    const ch=Chime(); let live=true, raf, last=0, fn, rs;
    const close=()=>{ if(!live) return; live=false; cancelAnimationFrame(raf); removeEventListener('resize',onR); ch.close(); el.remove(); onClose&&onClose(); };
    const onR=()=>rs&&rs();
    addEventListener('resize',onR); el.querySelector('.dw-x').onclick=close;
    el.addEventListener('keydown',e=>{ if(e.key==='Escape'){ e.stopPropagation(); close(); } });
    el.addEventListener('pointerdown',ch.wake); el.addEventListener('pointerup',ch.wake);
    const loop=ts=>{ if(!live) return; const t=ts/1000, dt=Math.min(.05,last?t-last:.016); last=t; fn(t,dt); raf=requestAnimationFrame(loop); };
    return {el,cv:el.querySelector('canvas'),ch,close,run(f,r){ fn=f; rs=r; raf=requestAnimationFrame(loop); }};
  }
  // ختام كل مفاجأة فجر: الاسمين وبيناتهن قلب
  const BOTH = '<p class="dw-both" role="img" aria-label="أحمد وعذراء"><span>أحمد</span><svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C5 15.6 1 12 1 7.2 1 3.8 3.6 1.4 6.7 1.4c2.100 0 4.100 1.100 5.300 3 1.200-1.900 3.200-3 5.300-3C20.400 1.400 23 3.800 23 7.200 23 12 19 15.600 12 21z"/></svg><span>عذراء</span></p>';
  const END = line => '<div class="dw-end"><p>'+line+'</p><div class="dw-btns"><button type="button" class="dw-again">مرة ثانية</button><button type="button" class="g dw-close">سدّي</button></div></div>';

  /* ========== 1: السما تنرسم بإصبعها ========== */
  const N=14;
  function heartPts(cx,cy,s){ const f=t=>[cx+16*Math.sin(t)**3*s, cy-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+2.5)*s];
    const M=720, all=[], len=[0]; for(let i=0;i<=M;i++){ all.push(f(i/M*Math.PI*2)); if(i) len.push(len[i-1]+Math.hypot(all[i][0]-all[i-1][0],all[i][1]-all[i-1][1])); }
    const pts=[]; let j=0; for(let k=0;k<N;k++){ const L=len[M]*k/N; while(len[j]<L) j++; pts.push(all[j]); } return {pts,all}; }
  function sky(o={}){
    const S=shell('ارسمي السما بإصبعج','<p class="dw-hint" style="top:62%">اضغطي النجمة اللي تضوي،<br>واسحبي إصبعج على النجوم</p><div class="dw-names"><span>عذراء</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21S3 14.6 3 8.6C3 5.5 5.4 3.4 8 3.4c1.7 0 3.1.9 4 2.3.9-1.4 2.3-2.3 4-2.3 2.6 0 5 2.1 5 5.2C21 14.6 12 21 12 21z"/></svg><span>أحمد</span></div>'+END('حتى السما من تنطبق نجومها،<br>ترسم اسمج يم اسمي.'),o.onClose);
    S.el.classList.add('dw-sky');
    const sc=Scene(S.cv,{horizon:.86}), fire=Fire(), names=S.el.querySelector('.dw-names'), hint=S.el.querySelector('.dw-hint');
    let H, n=0, lit=[], fin=null, finger=null, p=.1, down=false, shots=0;
    const place=()=>{ const s=Math.min(sc.W*.84/32,sc.H*.46/30,17), cy=sc.H*.40; H=heartPts(sc.W/2,cy,s); names.style.top=(cy-s*1.5)+'px'; names.style.fontSize=clamp(s*3.6,28,60)+'px'; };
    place();
    const hit=(a,b)=>{ if(fin!==null||n>=N) return; const q=H.pts[n]; if(Math.hypot(a-q[0],b-q[1])<Math.max(30,sc.W*.075)) take(); };
    const take=()=>{ const q=H.pts[n]; lit[n]=performance.now()/1000; S.ch.note(SCALE[n]); fire.burst(q[0],q[1],12,.32); n++; if(n===1) hint.innerHTML='حلو… كملي النجوم الباقية'; if(n===4) hint.classList.add('off'); if(n===N) setTimeout(()=>{ fin=performance.now()/1000; finger=null; S.ch.chord(); S.el.classList.add('done'); },350); };
    const pt=e=>{ const r=S.cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
    S.cv.onpointerdown=e=>{ down=true; try{S.cv.setPointerCapture(e.pointerId);}catch(_){} finger=pt(e); hit(...finger); if(fin!==null) fire.burst(finger[0],finger[1],60,.8); };
    S.cv.onpointermove=e=>{ if(!down||fin!==null) return; const L=e.getCoalescedEvents?e.getCoalescedEvents():[]; for(const v of (L.length?L:[e])){ finger=pt(v); hit(...finger); } };
    S.cv.onpointerup=S.cv.onpointercancel=()=>{ down=false; finger=null; };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el&&n<N){ e.preventDefault(); S.ch.wake(); take(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ n=0; lit=[]; fin=null; shots=0; S.el.classList.remove('done'); hint.innerHTML='اضغطي النجمة اللي تضوي،<br>واسحبي إصبعج على النجوم'; hint.classList.remove('off'); };
    const star=(x,a,b,r,al)=>{ const g=x.createRadialGradient(a,b,0,a,b,r*5); g.addColorStop(0,'rgba(255,244,205,'+al+')'); g.addColorStop(.18,'rgba(255,222,140,'+al*.6+')'); g.addColorStop(1,'rgba(243,196,96,0)'); x.fillStyle=g; x.beginPath(); x.arc(a,b,r*5,0,7); x.fill(); x.fillStyle='rgba(255,252,238,'+al+')'; x.beginPath(); for(let i=0;i<8;i++){ const q=i*Math.PI/4, R=i%2?r*.42:r*2.1; x.lineTo(a+Math.cos(q)*R,b+Math.sin(q)*R); } x.fill(); };
    S.run((t,dt)=>{
      p+=((fin!==null?.46:.1+.12*n/N)-p)*Math.min(1,dt*.7);
      const now=performance.now()/1000;
      sc.draw(t,p,null,x=>{
        const f=fin===null?0:ease(clamp((now-fin)/1.6));
        x.save(); x.lineCap=x.lineJoin='round';
        if(f>0){ x.beginPath(); H.all.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])); x.closePath(); const c=H.pts[0], g=x.createRadialGradient(c[0],c[1]+sc.W*.2,10,c[0],c[1]+sc.W*.2,sc.W*.5); g.addColorStop(0,'rgba(194,54,127,'+.34*f+')'); g.addColorStop(1,'rgba(243,120,150,'+.12*f+')'); x.fillStyle=g; x.fill(); const b=still?1:.8+.2*Math.sin(t*2); for(const [w,a] of [[18,.10],[8,.24],[3,1]]){ x.lineWidth=w; x.strokeStyle='rgba(255,205,105,'+a*f*b+')'; x.stroke(); } }
        for(let i=1;i<=n;i++){ const a=H.pts[i-1]; let b=i<N?(i<n?H.pts[i]:null):H.pts[0]; if(!b||(i===N&&n<N)) continue; const k=i<N?ease(clamp((now-lit[i])/.35)):ease(clamp((now-lit[N-1]-.1)/.35)); const e=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]; for(const [w,al] of [[7,.16],[1.8,.9]]){ x.lineWidth=w; x.strokeStyle='rgba(255,205,105,'+al*(1-f*.85)+')'; x.beginPath(); x.moveTo(...a); x.lineTo(...e); x.stroke(); } }
        if(finger&&n&&n<N){ const a=H.pts[n-1]; x.lineWidth=1.6; x.strokeStyle='rgba(255,231,166,.55)'; x.beginPath(); x.moveTo(...a); x.lineTo(...finger); x.stroke(); }
        H.pts.forEach((q,i)=>{ if(i<n){ const k=clamp((now-lit[i])/.5); star(x,q[0],q[1],4.4+5*(1-k),1-.35*f); } else { star(x,q[0],q[1],2.3,.62); if(i===n&&fin===null){ const u=still?.5:(t*.75)%1; x.lineWidth=2; x.strokeStyle='rgba(255,231,166,'+(1-u)+')'; x.beginPath(); x.arc(q[0],q[1],8+u*24,0,7); x.stroke(); star(x,q[0],q[1],4.2,.95); } } });
        x.restore();
        if(fin!==null&&shots<9&&now-fin>.5+shots*.55){ shots++; if(shots===1) fire.burst(sc.W/2,sc.H*.38,90,1.1,true); else fire.burst(sc.W*(.12+Math.random()*.76),sc.H*(.08+Math.random()*.42),64,.75+Math.random()*.45); }
        fire.draw(x,dt);
      });
    },()=>{ sc.size(); place(); });
    return S;
  }

  /* ========== 2: شروق الشمس بإصبعها ========== */
  function sunrise(o={}){
    const S=shell('طلّعي الشمس بإصبعج','<p class="dw-hint" style="top:40%">حطي إصبعج على الضوه،<br>وارفعي الشمس لفوق</p><div class="dw-top"><p class="dw-hi">صباح الخير يا شمسي</p><p class="dw-nm">عذراء</p></div>'+END('الشمس تطلع كل يوم،<br>بس يومي ما يبدي إلا بيج.'),o.onClose);
    const sc=Scene(S.cv,{horizon:.70,palms:true}), fire=Fire(), hint=S.el.querySelector('.dw-hint');
    let goal=0, p=0, down=false, ly=0, fin=null, step=0, birds=[];
    const span=()=>sc.H*.36, rad=()=>clamp(sc.W*.125,38,74);
    const finish=()=>{ if(fin!==null) return; fin=performance.now()/1000; goal=1; down=false; S.ch.chord(); S.el.classList.add('done'); birds=Array.from({length:11},(_,i)=>{ const s=i%2?1:-1,k=Math.ceil(i/2); return {x:-40-k*25+Math.random()*6,y:k*12*s+Math.random()*7,f:Math.random()*6,z:.8+Math.random()*.35}; }); };
    const move=d=>{ if(fin!==null) return; goal=clamp(goal+d); if(goal>.08) hint.classList.add('off'); const s=Math.floor(goal*9); if(s>step){ step=s; S.ch.note(SCALE[s],0,.1,2.2); } if(goal>=.985) finish(); };
    S.cv.onpointerdown=e=>{ down=true; ly=e.clientY; try{S.cv.setPointerCapture(e.pointerId);}catch(_){} };
    S.cv.onpointermove=e=>{ if(!down) return; move((ly-e.clientY)/span()); ly=e.clientY; };
    S.cv.onpointerup=S.cv.onpointercancel=()=>{ down=false; };
    S.el.addEventListener('keydown',e=>{ if(e.key==='ArrowUp'&&e.target===S.el){ e.preventDefault(); S.ch.wake(); move(.06); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ goal=0; fin=null; step=0; birds=[]; S.el.classList.remove('done'); hint.classList.remove('off'); };
    S.run((t,dt)=>{
      p+=(goal-p)*Math.min(1,dt*(fin!==null||goal===0?2.2:9));
      const r=rad(), bob=still||goal>.02?0:Math.abs(Math.sin(t*1.7))*r*.28, sun={x:sc.W/2,y:sc.hy+r*.55-bob-p*(span()*.86+r*.4),r};
      sc.draw(t,p,sun,x=>{
        if(fin===null&&goal<.02&&!still){ for(let i=0;i<3;i++){ const u=((t*.6+i/3)%1), y=sun.y-r-16-u*62; x.strokeStyle='rgba(255,231,166,'+Math.sin(u*Math.PI)*.9+')'; x.lineWidth=3; x.lineCap='round'; x.lineJoin='round'; x.beginPath(); x.moveTo(sun.x-11,y+8); x.lineTo(sun.x,y); x.lineTo(sun.x+11,y+8); x.stroke(); } }
        if(birds.length){ const a=performance.now()/1000-fin; x.strokeStyle='rgba(52,18,62,.85)'; x.lineCap='round'; for(const b of birds){ const bx=b.x+a*46, by=sc.H*.50+b.y-a*5, w=8.5*b.z, u=still?.3:Math.sin(a*7+b.f)*.75; x.lineWidth=1.9*b.z; x.beginPath(); x.moveTo(bx-w,by-w*u); x.quadraticCurveTo(bx-w*.4,by-w*.35*(1+u*.3),bx,by); x.quadraticCurveTo(bx+w*.4,by-w*.35*(1+u*.3),bx+w,by-w*u); x.stroke(); } }
        fire.draw(x,dt);
      });
    },()=>sc.size());
    return S;
  }
  // إذا علقت صورة 12 ثانية تنطلب من جديد، وأول نسخة توصل تمشي؛ وما توقف المحاولات والشاشة مفتوحة
  const loader=(S,slow)=>n=>new Promise(r=>{ let ok=false, q=0; const go=()=>{ if(ok||(q&&!S.el.isConnected)) return; const m=q++, i=new Image(); let dead=false; const tm=setTimeout(()=>{ if(!dead){ dead=true; go(); } },12000+m*6000);
    i.onload=()=>{ clearTimeout(tm); if(!ok){ ok=true; r(i); } }; i.onerror=()=>{ clearTimeout(tm); if(!dead){ dead=true; if(q>2) slow(); setTimeout(go,1500+m*1000); } };
    const u=SRC(n); i.src=m&&!/^(data|blob|file):/.test(u)&&location.protocol!=='file:'?u+'?r='+m:u; }; go(); });
  /* ========== شروق الشمس بصور حقيقية: 3 صور لنفس المكان، والشمس وانعكاسها بالشيدر ========== */
  const SP_FS=`precision highp float; uniform sampler2D A,B,C; uniform vec2 uR; uniform float uT,uP,uH; const vec2 S=vec2(941.,1672.); const float HY=1112.;
float h1(float n){ return fract(sin(n)*43758.5453); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float n=i.x+i.y*57.; return mix(mix(h1(n),h1(n+1.),f.x),mix(h1(n+57.),h1(n+58.),f.x),f.y); }
void main(){ vec2 q=gl_FragCoord.xy; q.y=uR.y-q.y; float k=max(uR.x/S.x,uR.y/S.y); vec2 p=(q-uR*.5)/k+S*.5;
 float d=max(p.y-HY,0.), wm=smoothstep(0.,14.,d); vec2 o=vec2(sin(p.y*.55/(1.+d*.012)-uT*1.7)+sin(p.y*.23+p.x*.02+uT*1.1),sin(p.x*.035+p.y*.31/(1.+d*.01)-uT*1.3)*.5)*(.35+min(d,160.)*.006)*wm*(1.-smoothstep(150.,330.,d));
 vec2 v=clamp((p+o)/S,.001,.999); vec3 a=texture2D(A,v).rgb,b=texture2D(B,v).rgb,c=texture2D(C,v).rgb;
 float e1=smoothstep(.02,.50,uP), e2=smoothstep(.46,1.,uP); float lf=clamp((p.y-500.)/620.,0.,1.); float w1=smoothstep(0.,1.,e1*1.5-.5*(1.-lf)*(1.-e1)); vec3 col=mix(mix(a,b,w1),c,e2*.94);
 vec2 sp=vec2(470.,mix(1150.,640.,pow(uP,.92))); float r=50.; float up=smoothstep(1150.,1010.,sp.y), hi=smoothstep(980.,680.,sp.y);
 float br=dot(texture2D(B,clamp(p/S,.001,.999)).rgb,vec3(.75,.25,0.)); float sky=p.y<985.?1.:(p.y>1098.?0.:smoothstep(.40,.56,br));
 vec2 t=p-sp; float l=length(t); vec3 warm=mix(vec3(1.,.36,.10),vec3(1.,.78,.42),hi);
 float pulse=uH*(.5+.5*sin(uT*2.4));
 float g=(.55*exp(-l/(70.+60.*hi))+.34*exp(-l/(240.+120.*hi)))*(.35+.65*up)+pulse*.20*exp(-length(p-vec2(470.,1085.))/120.);
 float occ=mix(.22,1.,sky)*(1.-.75*smoothstep(1098.,1120.,p.y)); vec3 add=warm*g*occ; col=1.-(1.-col)*(1.-clamp(add,0.,1.));
 float an=atan(t.y,t.x), ry=pow(.5+.5*sin(an*7.+uT*.10),5.)*.6+pow(.5+.5*sin(an*11.-uT*.07+1.3),7.)*.5; vec3 gold=vec3(1.,.80,.36);
 float hal=(.95*exp(-max(l-r*.7,0.)/46.)+.42*exp(-l/190.)+ry*.34*exp(-l/210.))*smoothstep(.02,.55,hi+up*.35)*occ; col=mix(col,max(col,mix(gold,vec3(1.,.93,.70),exp(-max(l-r,0.)/30.))),clamp(hal,0.,1.));
 float disc=1.-smoothstep(r-mix(5.,16.,hi),r+mix(4.,12.,hi),l); vec3 dc=mix(mix(vec3(1.,.89,.54),vec3(1.,.95,.66),1.-smoothstep(r*.1,r*1.05,l)),vec3(1.,.995,.93),hi); col=max(col,vec3(1.,.74,.30)*exp(-max(l-r,0.)/mix(16.,30.,hi))*sky*.98); col=mix(col,max(col,dc),disc*sky);
 if(d>0.){ float wd=22.+d*.22, dz=log(1.+d/22.), x=(p.x-470.+(ns(vec2(dz*9.,uT*.6))-.5)*wd*1.1)/wd; float sx=40./(26.+d*.42);
  float n=ns(vec2(p.x*.085*sx+uT*.22,dz*34.-uT*.9)), n2=ns(vec2(p.x*.19*sx-uT*.35+40.,dz*61.+uT*.7)); float gl=smoothstep(.50,.62,n*.62+n2*.42);
  float ref=exp(-x*x*.9)*(.10+.95*gl)*up*(1.-smoothstep(300.,500.,d)*.8); float dk=smoothstep(.10,.36,dot(texture2D(B,v).rgb,vec3(.6,.4,0.))); col=mix(col,max(col,mix(vec3(1.,.66,.26),vec3(1.,.93,.66),hi)),clamp(ref*dk,0.,1.)); }
 float top=smoothstep(620.,60.,p.y)*e2; col=mix(col,col*vec3(.66,.56,.80),top*.75); gl_FragColor=vec4(col,1.); }`;
  function sunPhoto(o={}){
    const S=shell('طلّعي الشمس بإصبعج','<canvas class="dw-fx" aria-hidden="true"></canvas><p class="dw-hint" style="top:74%">لحظة، الشمس جاية</p><div class="dw-top"><p class="dw-hi">صباح الخير يا شمسي</p>'+BOTH+'</div>'+END('الشمس تطلع كل يوم،<br>بس يومي ما يبدي إلا بيج<b class="dw-omri">يا عمري انتي</b>'),o.onClose);
    S.el.classList.add('dw-photo','dw-sun');
    const cv=S.cv, gl=cv.getContext('webgl',{antialias:false}), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), hint=S.el.querySelector('.dw-hint'), fire=Fire();
    if(!gl) S.el.style.background='#1a0833 url('+SRC('d03a-sun-3.jpg')+') center/cover';
    let W,H,K,U,tex=[],got=0,goal=0,p=0,down=false,ly=0,fin=null,step=0;
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } }; size();
    const load=loader(S,()=>{ if(!got) hint.textContent='النت ضعيف، الشمس بالطريق'; });
    const setup=()=>{ if(!gl) return; const g=gl.createProgram(); for(const [t,c] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,SP_FS]]){ const q=gl.createShader(t); gl.shaderSource(q,c); gl.compileShader(q); if(!gl.getShaderParameter(q,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(g,q); } gl.linkProgram(g); gl.useProgram(g); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(g,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0); U={}; for(const n of ['A','B','C','uR','uT','uP','uH']) U[n]=gl.getUniformLocation(g,n); };
    const addTex=i=>{ if(gl){ const t=gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i); for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); tex.push(t); } got++; };
    const cap=()=>got<2?0:got<3?.44:1;   // الشمس ما تصعد لصورة بعدها ما واصلة
    const tell=()=>{ if(fin!==null) return; const wait=cap()<1&&goal>=cap()-.005; hint.innerHTML=wait?'لحظة، الشمس جاية':goal<.05?'حطي إصبعج على الضوه،<br>وارفعي الشمس لفوق':'ارفعيها بعد'; hint.classList.remove('off'); };
    (async()=>{ for(let i=1;i<4;i++){ const im=await load('d03a-sun-'+i+'.jpg'); if(!S.el.isConnected) return; if(i===1){ setup(); } addTex(im); if(i===1) S.el.classList.add('ok'); if(!down) tell(); } })();
    const finish=()=>{ if(fin!==null) return; fin=performance.now()/1000; goal=1; down=false; hint.classList.add('off'); S.ch.chord(); S.el.classList.add('done'); fire.burst(W/2,H*.40,60,1.2); };
    const move=d=>{ if(fin!==null||!got) return; goal=clamp(goal+d,0,cap()); if(cap()<1&&goal>=cap()-.005){ tell(); return; } if(goal>.05) hint.classList.add('off'); const s=Math.floor(goal*9); if(s>step){ step=s; S.ch.note(SCALE[s],0,.1,2.2); } if(goal>=.97) finish(); };
    cv.onpointerdown=e=>{ down=true; ly=e.clientY; try{cv.setPointerCapture(e.pointerId);}catch(_){} };
    cv.onpointermove=e=>{ if(!down) return; move((ly-e.clientY)/(H*.36)); ly=e.clientY; };
    cv.onpointerup=cv.onpointercancel=()=>{ if(!down) return; down=false; if(fin===null&&got) tell(); };
    S.el.addEventListener('keydown',e=>{ if(e.key==='ArrowUp'&&e.target===S.el){ e.preventDefault(); S.ch.wake(); move(.06); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ goal=0; fin=null; step=0; S.el.classList.remove('done'); tell(); };
    S.run((t,dt)=>{
      if(!got) return;
      p+=(goal-p)*Math.min(1,dt*(fin!==null||goal===0?1.9:8));
      if(gl){ gl.viewport(0,0,cv.width,cv.height); ['A','B','C'].forEach((n,i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,tex[i]||tex[tex.length-1]); gl.uniform1i(U[n],i); }); gl.uniform2f(U.uR,cv.width,cv.height); gl.uniform1f(U.uT,still?0:t%600); gl.uniform1f(U.uP,p); gl.uniform1f(U.uH,fin===null&&!still?clamp(1-p*8):0); gl.drawArrays(gl.TRIANGLES,0,3); }
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      if(fin===null&&goal<.03&&!still&&cap()>0){ const x=W/2, y0=H/2+(1010-836)*Math.max(W/941,H/1672); fx.lineWidth=3; fx.lineCap='round'; fx.lineJoin='round'; for(let i=0;i<3;i++){ const u=(t*.55+i/3)%1, y=y0-u*70; fx.strokeStyle='rgba(255,231,166,'+Math.sin(u*Math.PI)*.95+')'; fx.beginPath(); fx.moveTo(x-12,y+8); fx.lineTo(x,y); fx.lineTo(x+12,y+8); fx.stroke(); } }
      fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); const e=gl&&gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== 3: وردة تفتّح باللمس (ثري دي) ========== */
  const VS_HEAD=`precision highp float; uniform float uO,uYaw,uPit,uF,uAsp,uCy; const float D=6.;
vec3 tilt(vec3 p){ float c=cos(uYaw),s=sin(uYaw); p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z); c=cos(uPit); s=sin(uPit); return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z); }
vec4 proj(vec3 p){ float w=D-p.z; return vec4(p.x*uF/uAsp,p.y*uF+uCy*w,((w-2.)/8.*2.-1.)*w,w); }
float q2(float a){return a*a;}
vec3 rose(float x,float th){ float T=(th+6.2832)/53.407; float o=smoothstep(T*.5,T*.5+.5,uO);
 float ph=1.5708*exp(-th/25.133)*mix(.25,1.,o*(1.-.70*smoothstep(.22,.95,T))); ph+=(.05*sin(th*5.3)+.03*sin(th*11.7))*x*x*x*o*(1.-T)*(1.-T);
 float m=mod(3.6*th,6.28318)/3.14159; float X=1.-.5*q2(1.25*q2(1.-m)-.25);
 float y=1.95653*x*x*q2(1.27689*x-1.)*sin(ph); float r=X*(x*sin(ph)+y*cos(ph));
 return vec3(r*sin(th),X*(x*cos(ph)-y*sin(ph)),r*cos(th)); }
vec3 stemC(float t){ vec3 a=-tilt(vec3(0.,1.,0.)); vec3 p1=a*.7,p2=vec3(-.10,-1.9,-.35),p3=vec3(.22,-5.2,-.2); float u=1.-t; return 3.*u*u*t*p1+3.*u*t*t*p2+t*t*t*p3; }
`;
  const ROSE_VS=VS_HEAD+`attribute vec2 a; varying vec3 vN,vP; varying vec2 vA;
void main(){ float x=a.x,t=a.y,e=.006; vec3 p=rose(x,t); vec3 dx=rose(x+e,t)-rose(x-e,t), dt=rose(x,t+e)-rose(x,t-e); vN=tilt(cross(dt,dx)); vec3 v=tilt(p); vP=v; vA=a; gl_Position=proj(v); }`;
  const ROSE_FS=`precision highp float; varying vec3 vN,vP; varying vec2 vA; uniform float uO,uDay;
void main(){ vec3 N=normalize(vN+1e-6),V=normalize(vec3(0.,0.,6.)-vP); if(dot(N,V)<0.)N=-N; float x=vA.x,T=(vA.y+6.2832)/53.407;
 vec3 L=normalize(vec3(.45,.85,.65)),B=normalize(vec3(-.55,.35,-.75)); float w=pow(clamp(dot(N,L)*.5+.5,0.,1.),1.7);
 vec3 deep=vec3(.20,.0,.035),mid=vec3(.70,.02,.10),lip=vec3(.98,.22,.33); vec3 c=mix(deep,mid,smoothstep(.12,.8,x)); c=mix(c,lip,smoothstep(.80,1.,x)*.62);
 float vein=sin(vA.y*95.+sin(x*9.)*1.5)*.5+.5; c*=1.-.03*vein*smoothstep(.3,.9,x);
 float ao=mix(.22,1.,smoothstep(.18,.96,x))*mix(1.,.62,smoothstep(.55,1.,T)*(1.-x*.6));
 vec3 o=c*(.16+1.18*w)*ao; float f=1.-max(dot(N,V),0.); o+=vec3(1.,.42,.46)*pow(f,2.6)*.40*ao;
 o+=mix(vec3(.75,.40,.95),vec3(1.,.68,.36),uDay)*pow(clamp(dot(N,B)*.6+.4,0.,1.),3.)*.55*smoothstep(.45,1.,x);
 vec3 H=normalize(L+V); o+=vec3(1.,.78,.74)*pow(max(dot(N,H),0.),26.)*.13*ao; o*=mix(.86,1.08,uDay); gl_FragColor=vec4(pow(o,vec3(.88)),1.); }`;
  const LEAF_VS=VS_HEAD+`attribute vec4 a; varying vec3 vN,vP; varying vec3 vK;
vec3 pos(float u,float v,float k,float id){
 if(k<.5){ vec3 c=stemC(u); float r=mix(.050,.066,u); return c+vec3(cos(v)*r,0.,sin(v)*r)+vec3(0.,sin(v)*r*.5*(1.-u),0.); }
 if(k<1.5){ float an=id*1.25664+.3, o=smoothstep(.0,.35,uO), el=mix(1.25,-.75,o)*1., L=.62; float w=.15*sin(3.1416*pow(u,.7))*(1.-u*.35)*v; float b=el-u*mix(-.25,.9,o); vec3 d=vec3(sin(an),0.,cos(an)),s=vec3(cos(an),0.,-sin(an)); float rr=.10+u*L*cos(b)+mix(.12,.0,o)*sin(3.1416*u); return tilt(d*rr+s*w+vec3(0.,u*L*sin(b)-.03-.05*abs(v)*w,0.)); }
 float sd=id<.5?1.:-1.; float L=id<.5?1.25:1.05; vec3 c=stemC(id<.5?.50:.60); float wd=.36*pow(sin(3.1416*pow(u,.78)),.85)*(1.+.05*sin(u*62.)*step(.2,abs(v))); float ar=u*(1.-u*.55);
 return c+vec3(sd*(u*L*.86+.02),ar*L*.75+wd*v*.62+abs(v)*.05,u*.35+wd*v*-.55+.10*abs(v)); }
void main(){ float e=.01; vec3 p=pos(a.x,a.y,a.z,a.w); vec3 du=pos(a.x+e,a.y,a.z,a.w)-pos(a.x-e,a.y,a.z,a.w),dv=pos(a.x,a.y+e,a.z,a.w)-pos(a.x,a.y-e,a.z,a.w); vN=cross(du,dv); vP=p; vK=a.xyz; gl_Position=proj(p); }`;
  const LEAF_FS=`precision highp float; varying vec3 vN,vP,vK; uniform float uO,uDay;
void main(){ vec3 N=normalize(vN+1e-6),V=normalize(vec3(0.,0.,6.)-vP); if(dot(N,V)<0.)N=-N; vec3 L=normalize(vec3(.45,.85,.65)); float w=clamp(dot(N,L)*.55+.45,0.,1.);
 vec3 c=vec3(.10,.30,.13); if(vK.z>1.5){ float m=smoothstep(.05,.0,abs(vK.y)); float s=smoothstep(.86,1.,sin((vK.x*2.2-abs(vK.y)*.55)*26.)); c=mix(vec3(.07,.27,.12),vec3(.34,.56,.26),max(m*.8,s*.35)); }
 vec3 o=c*(.25+1.1*w); float f=1.-max(dot(N,V),0.); o+=mix(vec3(.45,.28,.65),vec3(.95,.66,.32),uDay)*pow(f,2.4)*.42; gl_FragColor=vec4(pow(o,vec3(.9)),1.); }`;
  const DEW_VS=VS_HEAD+`attribute vec3 a; uniform float uPx; void main(){ vec3 v=tilt(rose(a.x,a.y)); v.z+=.035; gl_Position=proj(v); gl_PointSize=a.z*uPx; }`;
  const DEW_FS=`precision highp float; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float e=smoothstep(1.,.72,r); float low=smoothstep(-.3,1.,p.y+p.x*.35); vec3 c=mix(vec3(.45,.02,.10),vec3(1.,.72,.74),low*low); float h=smoothstep(.26,.05,length(p-vec2(-.36,-.42))); c+=h; float al=e*(.42+.45*low*low+h); gl_FragColor=vec4(c*al,al); }`;

  function RoseGL(cv){
    const gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true}); if(!gl) return null;
    const prog=(v,f)=>{ const p=gl.createProgram(); for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){ const o=gl.createShader(t); gl.shaderSource(o,s); gl.compileShader(o); if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(p,o); } gl.linkProgram(p); const u={}; for(const n of ['uO','uYaw','uPit','uF','uAsp','uCy','uDay','uPx']) u[n]=gl.getUniformLocation(p,n); return {p,u,a:gl.getAttribLocation(p,'a')}; };
    const buf=(k,d)=>{ const b=gl.createBuffer(); gl.bindBuffer(k,b); gl.bufferData(k,d,gl.STATIC_DRAW); return b; };
    const patch=(nu,nv,f,V,I,n)=>{ const b=V.length/n; for(let i=0;i<=nu;i++) for(let j=0;j<=nv;j++) V.push(...f(i/nu,j/nv)); for(let i=0;i<nu;i++) for(let j=0;j<nv;j++){ const q=b+i*(nv+1)+j; I.push(q,q+1,q+nv+1,q+1,q+nv+2,q+nv+1); } };
    const mk=(pr,V,I,n)=>({pr,n,v:buf(gl.ARRAY_BUFFER,new Float32Array(V)),i:I&&buf(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I)),c:I?I.length:V.length/n});
    let V=[],I=[]; patch(1180,26,(u,v)=>[.008+v*.992,-6.2832+u*53.407],V,I,2); const R=mk(prog(ROSE_VS,ROSE_FS),V,I,2);
    V=[];I=[]; patch(40,12,(u,v)=>[u,v*6.2832,0,0],V,I,4); for(let k=0;k<5;k++) patch(16,6,(u,v)=>[u*.985+.01,v*2-1,1,k],V,I,4); for(let k=0;k<2;k++) patch(60,12,(u,v)=>[u*.965+.005,v*2-1,2,k],V,I,4); const G=mk(prog(LEAF_VS,LEAF_FS),V,I,4);
    V=[]; const r=rng(33); for(let i=0;i<64;i++){ const k=Math.floor(r()*20), m=.35+r()*1.3; V.push(.62+r()*.34,-6.2832+(k*6.28318+m*3.14159)/3.6,.028+Math.pow(r(),2)*.05); } const W=mk(prog(DEW_VS,DEW_FS),V,null,3);
    const draw=(m,s)=>{ gl.useProgram(m.pr.p); for(const n in s) if(m.pr.u[n]) gl.uniform1f(m.pr.u[n],s[n]); gl.bindBuffer(gl.ARRAY_BUFFER,m.v); gl.enableVertexAttribArray(m.pr.a); gl.vertexAttribPointer(m.pr.a,m.n,gl.FLOAT,false,0,0); if(m.i){ gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i); gl.drawElements(gl.TRIANGLES,m.c,gl.UNSIGNED_SHORT,0); } else gl.drawArrays(gl.POINTS,0,m.c); };
    return { size(){ const k=Math.min(devicePixelRatio||1,2); cv.width=cv.clientWidth*k; cv.height=cv.clientHeight*k; },
      render(s){ gl.viewport(0,0,cv.width,cv.height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); draw(G,s); draw(R,s); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); draw(W,s); gl.depthMask(true); },
      free(){ const e=gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } };
  }

  /* أوراق ورد تطير */
  function Petals(){ const P=[]; const C=[['#ff7f97','#b3122f'],['#f5476a','#8c0a24'],['#ffb0bd','#d32a4c']];
    return { add(x,y,n,W,up){ if(still) return; for(let i=0;i<n;i++) P.push({x:x+(Math.random()-.5)*W*.5,y:y+(Math.random()-.5)*W*.3,vx:(Math.random()-.5)*W*(up?.95:.15),vy:up?-(120+Math.random()*330):20+Math.random()*25,s:9+Math.random()*13,a:Math.random()*6.3,va:(Math.random()-.5)*2.4,f:Math.random()*6.3,vf:1.3+Math.random()*2.6,c:C[Math.random()*3|0],p:Math.random()*6.3}); },
      draw(x,dt,H){ for(let i=P.length;i--;){ const q=P[i], k=Math.pow(.38,dt); q.vx*=k; q.vy=q.vy*k+62*dt; q.p+=dt*1.6; q.x+=(q.vx+Math.sin(q.p)*26)*dt; q.y+=q.vy*dt; q.a+=q.va*dt; q.f+=q.vf*dt; if(q.y>H+30){ P.splice(i,1); continue; }
        x.save(); x.translate(q.x,q.y); x.rotate(q.a); const fl=Math.cos(q.f); x.scale(Math.abs(fl)*.85+.15,1); const s=q.s, g=x.createLinearGradient(0,-s,0,s); g.addColorStop(0,fl>0?q.c[0]:q.c[1]); g.addColorStop(1,q.c[1]); x.fillStyle=g; x.beginPath(); x.moveTo(0,s); x.bezierCurveTo(-s*1.15,s*.25,-s*.95,-s*1.05,-s*.12,-s*.82); x.quadraticCurveTo(0,-s*.66,s*.12,-s*.82); x.bezierCurveTo(s*.95,-s*1.05,s*1.15,s*.25,0,s); x.fill(); x.restore(); } } }; }

  const WORDS=['ضحكتج','عيونج','صوتج','حنيتج','روحج','اشتاقيتلج'];
  function rose(o={}){
    const S=shell('وردة تفتّح بلمستج','<canvas class="dw-gl" aria-hidden="true"></canvas><canvas class="dw-fx" aria-hidden="true"></canvas><p class="dw-word" aria-live="polite"></p><p class="dw-hint" style="bottom:max(4%,34px)">المسي الوردة حتى تفتّح</p><div class="dw-top"><p class="dw-hi">صباح الورد يا وردتي</p><p class="dw-nm">عذراء</p></div>'+END('الورد يفتّح من تطلع الشمس،<br>وقلبي يفتّح من أشوفج.'),o.onClose);
    S.el.classList.add('dw-rose');
    const sc=Scene(S.cv,{horizon:.86}), gcv=S.el.querySelector('.dw-gl'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), R=RoseGL(gcv), fire=Fire(), pet=Petals(), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint');
    let K, k=0, open=0, p=.12, fin=null, kick=0, lastP=0; const CY=.45;
    const size=()=>{ sc.size(); R&&R.size(); K=Math.min(devicePixelRatio||1,2); fcv.width=sc.W*K; fcv.height=sc.H*K; }; R&&R.size(); K=Math.min(devicePixelRatio||1,2); fcv.width=sc.W*K; fcv.height=sc.H*K;
    const tap=()=>{ if(fin!==null){ pet.add(sc.W/2,sc.H*CY,10,sc.W,true); return; } if(k>=WORDS.length) return; hint.classList.add('off'); word.classList.remove('on'); void word.offsetWidth; word.textContent=WORDS[k]; word.classList.add('on'); S.ch.note(SCALE[k*2],0,.12,2.4); S.ch.note(SCALE[k*2+2],.09,.07,2.2); k++; kick=1; fire.burst(sc.W/2,sc.H*(CY-.06),18,.7); pet.add(sc.W/2,sc.H*CY,2,sc.W*.5,true);
      if(k===WORDS.length) setTimeout(()=>{ if(!S.el.isConnected||k<WORDS.length) return; word.classList.remove('on'); fin=performance.now()/1000; S.ch.chord(); S.el.classList.add('done'); pet.add(sc.W/2,sc.H*CY,48,sc.W,true); fire.burst(sc.W/2,sc.H*(CY-.05),80,1.3); },2300); };
    S.cv.onpointerdown=tap;
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); S.ch.wake(); tap(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ k=0; fin=null; S.el.classList.remove('done'); word.classList.remove('on'); hint.classList.remove('off'); };
    S.run((t,dt)=>{
      const goal=k/WORDS.length; open+=(goal-open)*Math.min(1,dt*1.9); kick*=Math.pow(.05,dt);
      p+=((.12+.40*goal)-p)*Math.min(1,dt*.8); sc.draw(t,p,null,x=>{ const r=sc.W*.75, g=x.createRadialGradient(sc.W/2,sc.H*CY,10,sc.W/2,sc.H*CY,r); g.addColorStop(0,'rgba(255,190,150,'+(.10+.30*open)+')'); g.addColorStop(1,'rgba(255,150,150,0)'); x.fillStyle=g; x.fillRect(0,0,sc.W,sc.hy); });
      const sz=Math.min(sc.W*.86,sc.H*.46);
      R&&R.render({uO:open,uYaw:.35+(still?0:Math.sin(t*.35)*.18)+open*.5,uPit:lerp(.26,.80,ease(open))+(still?0:Math.sin(t*.9)*.02)-kick*.05,uF:6*sz/sc.H/1.02*(1+kick*.035),uAsp:sc.W/sc.H,uCy:1-2*(CY+.075),uDay:clamp(p*1.9),uPx:6*sz/sc.H*gcv.height/12*.95});
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,sc.W,sc.H);
      if(k===0&&!still){ const u=(t*.6)%1; fx.lineWidth=2; fx.strokeStyle='rgba(255,231,166,'+(1-u)*.8+')'; fx.beginPath(); fx.arc(sc.W/2,sc.H*(CY-.02),sz*(.22+u*.2),0,7); fx.stroke(); }
      if(fin!==null&&t-lastP>.55){ lastP=t; pet.add(Math.random()*sc.W,-20,1,sc.W,false); }
      pet.draw(fx,dt,sc.H); fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); R&&R.free(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== 3ب: وردة حقيقية (صور) تفتّح باللمس ========== */
  const SRC = n => (window.DAWN_SRC||{})[n] || 'media/'+n;
  const RP_FS=`precision highp float; uniform sampler2D A,B; uniform vec2 uR; uniform vec4 uA,uB; uniform float uT,uW,uDay,uTime,uBr; const vec2 S=vec2(395.2,702.2);
vec2 warp(vec2 p,vec4 m,vec4 s){ vec2 u=(p-m.xy)/m.zw; vec2 q=s.xy+u*s.zw; vec2 k=u; if(k.y>0.)k.y*=1.+1.6*smoothstep(.8,1.3,k.y); float f=smoothstep(1.02,1.95,length(k)); f=max(f,smoothstep(400.,424.,p.y)*smoothstep(22.,48.,abs(p.x-180.))); return mix(q,p,f); }
vec3 tap(sampler2D t,vec2 p){ vec2 v=p/S; v.y=abs(v.y); v.x=1.-abs(1.-abs(v.x)); return texture2D(t,clamp(v,.0015,.9985)).rgb; }
void main(){ vec2 p=gl_FragCoord.xy; p.y=uR.y-p.y; float k=uR.x/uR.y<.60?uR.x/(S.x*.94):uR.y/S.y; p.x=(p.x-uR.x*.5)/k+S.x*.498; p.y=S.y-(uR.y-p.y)/k;
 vec4 m=mix(uA,uB,uT); m.zw*=1.+uBr; m.y-=uBr*m.w; vec3 c=mix(tap(A,warp(p,m,uA)),tap(B,warp(p,m,uB)),uW);
 float up=smoothstep(0.,-160.,p.y); c*=1.-.45*up; vec3 n=c*vec3(.50,.44,.74)*.72; float l=dot(c,vec3(.3,.6,.1)); n=mix(n,vec3(l)*vec3(.42,.36,.80),.35); c=mix(n,c,uDay); gl_FragColor=vec4(c,1.); }`;
  const BOX=[[185,345,52,73],[188.5,333.5,71.5,86.5],[190,321.5,117,100.5],[197,319,164,129]];
  function rosePhoto(o={}){
    const S=shell('وردة تفتّح بلمستج','<canvas class="dw-fx" aria-hidden="true"></canvas><p class="dw-word" aria-live="polite"></p><p class="dw-hint" style="bottom:max(6%,40px)">لحظة، الوردة جاية</p><div class="dw-top"><p class="dw-hi">صباح الورد يا وردتي</p><p class="dw-nm">عذراء</p></div>'+END('الورد يفتّح من تطلع الشمس،<br>وقلبي يفتّح من أشوفج.'),o.onClose);
    S.el.classList.add('dw-rose','dw-photo');
    const cv=S.cv, gl=cv.getContext('webgl',{antialias:false}), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), fire=Fire();
    if(!gl){ S.el.style.background='#1a0833 url('+SRC('d02b-rose-4.jpg')+') center bottom/cover'; }
    let last=-9,W,H,K,U,tex=[],got=0,ready=false,k=0,s=0,day=0,fin=null,lastP=0,spr=[]; const P=[];
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } }; size();
    const load=loader(S,()=>{ if(!ready) hint.textContent='النت ضعيف، الوردة بالطريق'; });
    const sprite=(im,sx,sy,sw,sh)=>{ const c=document.createElement('canvas'); c.width=c.height=96; const x=c.getContext('2d'); x.translate(48,48); x.beginPath(); x.moveTo(0,42); x.bezierCurveTo(-30,30,-46,-8,-30,-32); x.bezierCurveTo(-18,-46,16,-47,29,-33); x.bezierCurveTo(46,-10,32,28,0,42); x.clip(); x.drawImage(im,sx*im.width,sy*im.height,sw*im.width,sh*im.height,-48,-48,96,96); let g=x.createRadialGradient(-12,-16,4,0,0,52); g.addColorStop(0,'rgba(255,120,130,.28)'); g.addColorStop(.6,'rgba(90,0,14,.05)'); g.addColorStop(1,'rgba(50,0,10,.62)'); x.fillStyle=g; x.fillRect(-48,-48,96,96); return c; };
    const setup=()=>{ if(gl){ const p=gl.createProgram(); for(const [t,c] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,RP_FS]]){ const q=gl.createShader(t); gl.shaderSource(q,c); gl.compileShader(q); if(!gl.getShaderParameter(q,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(p,q); } gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(p,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0); U={}; for(const n of ['A','B','uR','uA','uB','uT','uW','uDay','uBr']) U[n]=gl.getUniformLocation(p,n);
        tex=[]; } };
    const addTex=i=>{ if(gl){ const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i); for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); tex.push(t); } got++; };
    const say=()=>k===0?'المسي الوردة حتى تفتّح':k===WORDS.length-1?'المسي آخر لمسة':'المسي بعد';
    const can=()=>got>Math.ceil((k+1)/2);   // صورة المرحلة الجاية واصلة؟
    const tell=()=>{ if(k<WORDS.length) hint.textContent=can()?say():'لحظة، الوردة جاية'; };
    (async()=>{ for(let i=1;i<5;i++){ const im=await load('d02b-rose-'+i+'.jpg'); if(!S.el.isConnected) return;
      if(i===1){ setup(); addTex(im); spr=[sprite(im,.45,.47,.07,.045),sprite(im,.41,.49,.06,.04)]; spr.push(spr[0],spr[1]); ready=true; S.el.classList.add('ok'); } else addTex(im);
      if(i===2){ spr[2]=sprite(im,.39,.47,.08,.05); spr[3]=sprite(im,.43,.44,.06,.04); }
      tell(); } })();
    const scl=()=>W/H<.6?W/(395.2*.94):H/702.2, pos=(x,y)=>[W/2+(x-196.8)*scl(),H-(702.2-y)*scl()];
    const add=(n,up)=>{ if(still) return; const [cx,cy]=pos(194,320); for(let i=0;i<n;i++) P.push({x:up?cx+(Math.random()-.5)*W*.55:Math.random()*W,y:up?cy+(Math.random()-.5)*W*.35:-30,vx:up?(Math.random()-.5)*W*1.05:0,vy:up?-(90+Math.random()*340):25,s:.20+Math.random()*.26,a:Math.random()*6.3,va:(Math.random()-.5)*2,f:Math.random()*6.3,vf:1.1+Math.random()*2.2,i:Math.random()*4|0,p:Math.random()*6.3}); };
    const tap=()=>{ if(!ready) return; const [cx,cy]=pos(194,300); if(fin!==null){ add(8,true); return; } if(k>=WORDS.length||!can()) return; hint.classList.add('off'); last=performance.now()/1000; word.classList.remove('on'); void word.offsetWidth; word.textContent=WORDS[k]; word.classList.add('on'); S.ch.note(SCALE[k*2],0,.12,2.4); S.ch.note(SCALE[k*2+2],.09,.07,2.2); k++; fire.burst(cx,cy,16,.7); add(2,true);
      if(k<WORDS.length){ const kk=k; setTimeout(()=>{ if(S.el.isConnected&&k===kk){ tell(); hint.classList.remove('off'); } },900); }
      if(k===WORDS.length) setTimeout(()=>{ if(!S.el.isConnected||k<WORDS.length) return; word.classList.remove('on'); fin=performance.now()/1000; S.ch.chord(); S.el.classList.add('done'); add(40,true); fire.burst(cx,cy,70,1.3); },2600); };
    cv.onpointerdown=tap;
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); S.ch.wake(); tap(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ k=0; last=-9; fin=null; hint.textContent='المسي الوردة حتى تفتّح'; S.el.classList.remove('done'); word.classList.remove('on'); hint.classList.remove('off'); };
    const R=rng(5), dew=Array.from({length:26},()=>({x:(R()-.5)*1.7,y:(R()-.5)*1.5,p:R()*9,v:.5+R()*.8}));
    S.run((t,dt)=>{
      if(!ready) return;
      const goal=k/2; s+=clamp(goal-s,-2.6*dt,.62*dt*(1+Math.max(0,goal-s)*1.1)); day+=(clamp(k/WORDS.length)-day)*Math.min(1,dt*.9);
      const i=Math.min(2,Math.floor(s+1e-4)), f=clamp(s-i), w=ease(clamp((f-.06)/.38)), br=still?0:Math.sin(t*1.1)*.006, A=BOX[i],B=BOX[i+1];
      if(gl){ gl.viewport(0,0,cv.width,cv.height); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,tex[i]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,tex[i+1]||tex[i]); gl.uniform1i(U.A,0); gl.uniform1i(U.B,1); gl.uniform2f(U.uR,cv.width,cv.height); gl.uniform4f(U.uA,...A); gl.uniform4f(U.uB,...B); gl.uniform1f(U.uT,f); gl.uniform1f(U.uW,w); gl.uniform1f(U.uDay,.12+.88*ease(day)); gl.uniform1f(U.uBr,br); gl.drawArrays(gl.TRIANGLES,0,3); }
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      const M=A.map((v,q)=>lerp(v,B[q],f)), c=scl();
      for(const d of dew){ if(d.x*d.x+d.y*d.y>.85) continue; const a=still?0:Math.pow(Math.max(0,Math.sin(t*d.v+d.p)),24); if(a<.03) continue; const [x,y]=pos(M[0]+d.x*M[2]*.9,M[1]+d.y*M[3]*.9), r=(3+5*a); fx.strokeStyle='rgba(255,246,225,'+a*.9+')'; fx.lineWidth=1.1; fx.beginPath(); fx.moveTo(x-r,y); fx.lineTo(x+r,y); fx.moveTo(x,y-r); fx.lineTo(x,y+r); fx.stroke(); }
      if(k<WORDS.length&&t-last>.9&&!still){ const u=(t*.6)%1, [x,y]=pos(M[0],M[1]); fx.lineWidth=2; fx.strokeStyle='rgba(255,231,166,'+(1-u)*.85+')'; fx.beginPath(); fx.arc(x,y,c*(M[3]*.95+10+u*38),0,7); fx.stroke(); }
      if(fin!==null&&t-lastP>.6){ lastP=t; add(1,false); }
      for(let j=P.length;j--;){ const q=P[j], e=Math.pow(.38,dt); q.vx*=e; q.vy=q.vy*e+60*dt; q.p+=dt*1.5; q.x+=(q.vx+Math.sin(q.p)*24)*dt; q.y+=q.vy*dt; q.a+=q.va*dt; q.f+=q.vf*dt; if(q.y>H+40){ P.splice(j,1); continue; } const fl=Math.cos(q.f); fx.save(); if(fin!==null) fx.globalAlpha=clamp((q.y-H*.2)/(H*.09)); fx.translate(q.x,q.y); fx.rotate(q.a); fx.scale(q.s*(Math.abs(fl)*.82+.18),q.s); fx.drawImage(spr[q.i],-48,-48); fx.restore(); }
      fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); const e=gl&&gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== شباك عليه ندى: تمسحه بإصبعها، تطلع بغداد، وبعدين ينكتبون الاسمين على البخار ========== */
  function winPhoto(o={}){
    const S=shell('شباك الندى','<p class="dw-hint" style="top:60%">لحظة، الشباك جاي</p><div class="dw-top"><p class="dw-hi">صباح الخير يا قطرة الندى</p></div><p class="dw-sr" role="img" aria-label="أحمد وعذراء مكتوبة على الشباك"></p>'+END('مسحتي الندى عن الشباك،<br>ومسحتي التعب عن روح أحمد'),o.onClose);
    S.el.classList.add('dw-photo','dw-sun','dw-win');
    const cv=S.cv, x=cv.getContext('2d'), hint=S.el.querySelector('.dw-hint'), fire=Fire(), IW=941, IH=1670;
    const mk=()=>document.createElement('canvas'), dc=mk(), dx=dc.getContext('2d'), fog=mk(), nc=mk();
    let W,H,K,k,ox,oy,dew,clear,names,down=false,px,py,fin=null,step=0,wrote=0,drops=[],cells,fogOk=false;
    const GX=9, GY=14;
    const paint=(c,im)=>c.drawImage(im,ox,oy,IW*k,IH*k);
    const reset=()=>{ cells=new Set(); drops=[]; step=0; wrote=0; dx.setTransform(K,0,0,K,0,0); dx.globalCompositeOperation='source-over'; dx.clearRect(0,0,W,H); if(dew) paint(dx,dew); };
    const mist=()=>{ if(!dew) return; const f=fog.getContext('2d'); f.setTransform(K,0,0,K,0,0); f.globalCompositeOperation='source-over'; f.clearRect(0,0,W,H); paint(f,dew); f.globalCompositeOperation='destination-in'; const g=f.createLinearGradient(0,0,0,H); g.addColorStop(0,'rgba(0,0,0,.96)'); g.addColorStop(.33,'rgba(0,0,0,.96)'); g.addColorStop(.47,'rgba(0,0,0,0)'); f.fillStyle=g; f.fillRect(0,0,W,H); fogOk=true; };
    const size=()=>{ const old=W&&dew?mk():null; if(old){ old.width=dc.width; old.height=dc.height; old.getContext('2d').drawImage(dc,0,0); }
      K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; k=Math.max(W/IW,H/IH); ox=(W-IW*k)/2; oy=(H-IH*k)/2; for(const c of [cv,dc,fog]){ c.width=W*K; c.height=H*K; }
      if(old){ dx.setTransform(1,0,0,1,0,0); dx.drawImage(old,0,0,dc.width,dc.height); dx.setTransform(K,0,0,K,0,0); mist(); } }; size(); reset();
    const load=loader(S,()=>{ if(!clear) hint.textContent='النت ضعيف، الشباك بالطريق'; });
    const tell=()=>{ if(fin!==null) return; hint.innerHTML=!clear?'لحظة، الشباك جاي':cells.size<4?'الشباك عليه ندى،<br>امسحيه بإصبعج':'امسحي بعد'; hint.classList.remove('off'); };
    (async()=>{ dew=await load('d04-win-1.jpg'); if(!S.el.isConnected) return; reset(); mist(); clear=await load('d04-win-2.jpg'); if(!S.el.isConnected) return; S.el.classList.add('ok'); tell(); names=await load('d04-names3.webp'); })();
    // حدود الجام بالصورة، والمسح ينحسب بس على اللي مبين منه بالشاشة
    const x0=()=>Math.max(0,ox+IW*k*.055), x1=()=>Math.min(W,ox+IW*k*.945), y0=()=>Math.max(0,oy+IH*k*.03), y1=()=>oy+IH*k*.68;
    const R=()=>Math.max(38,W*.125);
    const dab=(a,b,r,s=1)=>{ const g=dx.createRadialGradient(a,b,r*.35,a,b,r); g.addColorStop(0,'rgba(0,0,0,'+s+')'); g.addColorStop(.7,'rgba(0,0,0,'+s*.75+')'); g.addColorStop(1,'rgba(0,0,0,0)'); dx.fillStyle=g; dx.beginPath(); dx.arc(a,b,r,0,7); dx.fill(); };
    const wipe=(ax,ay,bx,by)=>{ if(!clear||fin!==null) return; const r=R(), d=Math.hypot(bx-ax,by-ay), n=Math.max(1,Math.ceil(d/(r*.22))); dx.globalCompositeOperation='destination-out';
      const X0=x0(),X1=x1(),Y0=y0(),Y1=y1(),cw=(X1-X0)/GX,chh=(Y1-Y0)/GY;
      for(let i=1;i<=n;i++){ const a=lerp(ax,bx,i/n), b=lerp(ay,by,i/n); dab(a,b,r); for(let q=0;q<GX;q++) for(let j=0;j<GY;j++) if(Math.hypot(X0+(q+.5)*cw-a,Y0+(j+.5)*chh-b)<r*.85) cells.add(q+j*GX); }
      dx.globalCompositeOperation='source-over';
      if(!still&&d>3&&drops.length<14&&Math.random()<.16&&by<H*.6) drops.push({x:bx+(Math.random()-.5)*r*1.5,y:by+r*.7,v:20,r:2.2+Math.random()*2,l:60+Math.random()*H*.22,p:Math.random()*6});
      if(cells.size>3) hint.classList.add('off'); const c=cells.size/(GX*GY), s=Math.floor(c*16); if(s>step){ step=s; S.ch.note(SCALE[Math.min(s,SCALE.length-1)],0,.09,2); } if(c>=.62) finish(); };
    const finish=()=>{ if(fin!==null) return; fin=0; down=false; hint.classList.add('off'); S.ch.chord(); fire.burst(ox+IW*k*.43,oy+IH*k*.53,50,1.1); };
    cv.onpointerdown=e=>{ if(fin!==null) return; down=true; px=e.offsetX; py=e.offsetY; try{cv.setPointerCapture(e.pointerId);}catch(_){} wipe(px,py,px+.1,py); };
    cv.onpointermove=e=>{ if(!down) return; const a=e.offsetX,b=e.offsetY; wipe(px,py,a,b); px=a; py=b; };
    cv.onpointerup=cv.onpointercancel=()=>{ if(!down) return; down=false; if(fin===null) tell(); };
    let row=0; S.el.addEventListener('keydown',e=>{ if((e.key==='ArrowDown'||e.key===' ')&&e.target===S.el){ e.preventDefault(); S.ch.wake(); const y=lerp(y0(),y1(),(row%7+.5)/7); row++; wipe(x0(),y,x1(),y); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ fin=null; row=0; S.el.classList.remove('done'); reset(); tell(); };
    S.run((t,dt)=>{
      if(!dew) return; x.setTransform(K,0,0,K,0,0); x.globalAlpha=1; paint(x,clear||dew);
      // قطرات تنزل وتسوي خط بالندى
      if(drops.length){ dx.globalCompositeOperation='destination-out'; for(let i=drops.length;i--;){ const q=drops[i]; q.v=Math.min(170,q.v+dt*(60+80*Math.sin(t*3+q.p))); const s=Math.max(4,q.v)*dt; q.y+=s; q.l-=s; q.x+=Math.sin(q.y*.06+q.p)*.25; dab(q.x,q.y,q.r*1.6,.8); if(q.l<0||q.y>H*.8) drops.splice(i,1); } dx.globalCompositeOperation='source-over'; }
      if(fin!==null&&(names||fin<2.4)) fin+=still?9:dt;
      const a=fin===null?1:1-ease(clamp(fin/1.3)); if(a>0&&clear){ x.globalAlpha=a; x.drawImage(dc,0,0,W,H); }
      if(a>.3) for(const q of drops){ x.globalAlpha=a; const g=x.createRadialGradient(q.x-q.r*.3,q.y-q.r*.4,0,q.x,q.y,q.r*1.3); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.5,'rgba(255,214,190,.45)'); g.addColorStop(1,'rgba(90,40,60,.55)'); x.fillStyle=g; x.beginPath(); x.ellipse(q.x,q.y,q.r,q.r*1.35,0,0,7); x.fill(); }
      if(fin!==null&&fogOk){ const f=ease(clamp((fin-1.9)/1.5)); if(f>0){ x.globalAlpha=f; x.drawImage(fog,0,0,W,H); }
        if(names&&fin>3){ const u=clamp((fin-3.1)/3), w=Math.min(W*.86,H*.44), h=w*names.height/names.width, nx=(W-w)/2, ny=H*.165; nc.width=w*K; nc.height=h*K; const n=nc.getContext('2d'); n.drawImage(names,0,0,nc.width,nc.height);
          if(u<1){ n.globalCompositeOperation='destination-in'; const e=1-u*1.12, g=n.createLinearGradient(0,0,nc.width,0); g.addColorStop(clamp(e),'rgba(0,0,0,0)'); g.addColorStop(clamp(e+.1),'#000'); n.fillStyle=g; n.fillRect(0,0,nc.width,nc.height); }
          x.globalAlpha=1; x.drawImage(nc,nx,ny,w,h);
          if(u>0&&u<1&&!still){ const gx=nx+w*(1-u), gy=ny+h*(.48+.16*Math.sin(u*34)), g=x.createRadialGradient(gx,gy,0,gx,gy,26); g.addColorStop(0,'rgba(255,248,220,.85)'); g.addColorStop(1,'rgba(255,214,140,0)'); x.fillStyle=g; x.fillRect(gx-26,gy-26,52,52); }
          const s=Math.floor(u*8); if(s>wrote){ wrote=s; S.ch.note(SCALE[4+s],0,.08,2.4); if(s===8) fire.burst(W/2,ny+h*.45,46,.9,true); }
          if(u>=.9) S.el.classList.add('done'); } }
      x.globalAlpha=1;
      if(fin===null&&clear&&!cells.size&&!still){ const v=(t*.42)%1, gx=W/2+Math.sin(v*6.283)*W*.25, gy=H*.43+Math.sin(v*12.566)*H*.035; const g=x.createRadialGradient(gx,gy,4,gx,gy,30); g.addColorStop(0,'rgba(255,255,255,.75)'); g.addColorStop(.4,'rgba(255,240,200,.35)'); g.addColorStop(1,'rgba(255,240,200,0)'); x.fillStyle=g; x.fillRect(gx-30,gy-30,60,60); }
      fire.draw(x,dt);
    },size);
    return S;
  }
  /* ========== وردة أول فجر ذبلت: كل لمسة تطيّح أوراقها ========== */
  function witherPhoto(o={}){
    const S=shell('الوردة اللي ذبلت','<p class="dw-word" aria-live="polite"></p><p class="dw-hint" style="top:17%">لحظة، الوردة جاية</p><div class="dw-top"><p class="dw-hi">تذكرين وردة أول فجر؟</p></div>'+END('هيج صارت من گلتي «نصير أصدقاء»…<br>ما سقيتيها، فذبلت.'),o.onClose);
    S.el.classList.add('dw-photo','dw-wither');
    const cv=S.cv, x=cv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), IW=941, IH=1670;
    const WORDS=['ذبلت…','ورقة ورا ورقة…','ما بقى منها شي'], HINTS=['المسيها','المسيها مرة ثانية','المسيها بعد مرة…'];
    const im=[]; let W,H,K,k,ox,oy,stage=0,shown=0,fade=1,dark=0,fin=null,P=[],last=-9;
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; k=Math.max(W/IW,H/IH); ox=(W-IW*k)/2; oy=(H-IH*k)/2; cv.width=W*K; cv.height=H*K; }; size();
    const at=(u,v)=>[ox+IW*k*u, oy+IH*k*v];
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، الوردة بالطريق'; });
    const tell=()=>{ if(fin!==null||stage>=3) return; hint.textContent=HINTS[stage]; hint.classList.remove('off'); };
    (async()=>{ for(let i=1;i<=3;i++){ const m=await load('d05-wither-'+i+'.jpg'); if(!S.el.isConnected) return; im[i-1]=m; if(i===1){ S.el.classList.add('ok'); tell(); } } })();
    // ورقة وردة يابسة تطيح بهدوء
    const drop=(n,spread)=>{ if(still) return; for(let i=0;i<n;i++){ const [cx,cy]=at(.6+(Math.random()-.5)*spread,.47+(Math.random()-.3)*.06); P.push({x:cx,y:cy,vx:(Math.random()-.2)*30,vy:10+Math.random()*30,s:(.7+Math.random()*.6)*Math.max(14,W*.045),a:Math.random()*6.3,va:(Math.random()-.5)*2.4,f:Math.random()*6.3,vf:1.4+Math.random()*2,p:Math.random()*6.3,d:i*.35}); } };
    const petal=(q)=>{ const fl=Math.cos(q.f); x.save(); x.translate(q.x,q.y); x.rotate(q.a); x.scale(Math.abs(fl)*.8+.2,1); const s=q.s, g=x.createLinearGradient(0,-s*.6,0,s*.6); g.addColorStop(0,'#7a0f1e'); g.addColorStop(.55,'#56070f'); g.addColorStop(1,'#2e0408'); x.fillStyle=g; x.beginPath(); x.moveTo(0,s*.55); x.bezierCurveTo(-s*.55,s*.25,-s*.5,-s*.45,0,-s*.55); x.bezierCurveTo(s*.5,-s*.45,s*.55,s*.25,0,s*.55); x.fill(); x.strokeStyle='rgba(120,70,40,.55)'; x.lineWidth=1; x.stroke(); x.restore(); };
    const tap=()=>{ if(!im[0]||fin!==null||stage>=3) return; if(stage<2&&!im[stage+1]) return;
      hint.classList.add('off'); last=performance.now()/1000; word.classList.remove('on'); void word.offsetWidth; word.textContent=WORDS[stage]; word.classList.add('on');
      try{ navigator.vibrate&&navigator.vibrate(stage===2?[60,80,120]:50); }catch(_){}
      if(stage<2){ shown=stage; stage++; fade=0; drop(stage===1?7:5,.12); const s0=stage; setTimeout(()=>{ if(S.el.isConnected&&stage===s0) tell(); },1600); }
      else { stage=3; drop(2,.05); setTimeout(()=>{ if(!S.el.isConnected||stage<3) return; fin=0; S.el.classList.add('done'); },2600); } };
    cv.onpointerdown=tap;
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); tap(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ stage=0; shown=0; fade=1; dark=0; fin=null; P=[]; word.classList.remove('on'); S.el.classList.remove('done'); tell(); };
    S.run((t,dt)=>{
      if(!im[0]) return; x.setTransform(K,0,0,K,0,0); x.globalAlpha=1;
      const cur=Math.min(stage,2); fade=Math.min(1,fade+dt/(still?.01:1.4));
      x.drawImage(im[Math.min(shown,2)]||im[0],ox,oy,IW*k,IH*k);
      if(cur!==shown&&im[cur]){ x.globalAlpha=fade*fade*(3-2*fade); x.drawImage(im[cur],ox,oy,IW*k,IH*k); x.globalAlpha=1; if(fade>=1) shown=cur; }
      // كل ما تذبل أكثر، الدنيا تعتم
      const want=stage>=3?.42:stage*.1; dark+=(want-dark)*Math.min(1,dt*.8); if(dark>.005){ x.fillStyle='rgba(6,6,12,'+dark+')'; x.fillRect(0,0,W,H); }
      for(let j=P.length;j--;){ const q=P[j]; if(q.d>0){ q.d-=dt; continue; } q.p+=dt*1.3; q.vy=Math.min(70,q.vy+dt*22); q.x+=(q.vx+Math.sin(q.p)*28)*dt; q.y+=q.vy*dt; q.a+=q.va*dt; q.f+=q.vf*dt; if(q.y>H+40){ P.splice(j,1); continue; } petal(q); }
      // حلقة خافتة حول الوردة: المسيها
      if(stage<3&&fin===null&&t-last>1.6&&!still){ const u=(t*.5)%1, [cx,cy]=at(.6,.47); x.lineWidth=2; x.strokeStyle='rgba(235,225,225,'+(1-u)*.55+')'; x.beginPath(); x.arc(cx,cy,IW*k*(.12+u*.08),0,7); x.stroke(); }
    },size);
    return S;
  }
  /* ========== نفس الوردة الذبلانة ترجع تفتّح: كل لمسة ترجّعلها الروح ========== */
  function bloomPhoto(o={}){
    const S=shell('الوردة رجعت تفتّح','<p class="dw-word" aria-live="polite"></p><p class="dw-hint" style="top:17%">لحظة، الوردة جاية</p><div class="dw-top"><p class="dw-hi">صباح الورد يا وردتي</p></div>'+END('هيج صار گلبي من رجعتيلي…<br>إنتِ المي والشمس،<br>وأني الوردة اللي ما تعيش بدونج.<br>أحبج يا عذراء.'),o.onClose);
    S.el.classList.add('dw-photo','dw-wither','dw-bloom');
    const cv=S.cv, x=cv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), fire=Fire(), IW=941, IH=1670;
    const IMG=['d05-wither-3','d05-wither-2','d05-wither-1','d02b-rose-2','d02b-rose-3','d02b-rose-4'], UPTO=[0,2,3,5]; // كل لمسة توصل لأي صورة
    const HEAD=[[.58,.43],[.6,.48],[.6,.5],[.48,.48],[.48,.47],[.5,.46]];
    const WORDS=['لمستج رجّعتلها الروح…','ورقة ورا ورقة…','فتّحت من جديد'], HINTS=['المسيها','المسيها مرة ثانية','المسيها بعد مرة…'];
    const im=[]; let W,H,K,k,ox,oy,stage=0,shown=0,fade=1,fin=null,P=[],last=-9,lastP=0,tm=0;
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; k=Math.max(W/IW,H/IH); ox=(W-IW*k)/2; oy=(H-IH*k)/2; cv.width=W*K; cv.height=H*K; }; size();
    const at=([u,v])=>[ox+IW*k*u, oy+IH*k*v];
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، الوردة بالطريق'; });
    const can=()=>stage<3&&!!im[UPTO[stage+1]];
    const tell=()=>{ if(fin!==null||stage>=3||!im[0]) return; hint.textContent=can()?HINTS[stage]:'لحظة، الوردة جاية'; hint.classList.remove('off'); };
    (async()=>{ for(let i=0;i<IMG.length;i++){ const m=await load(IMG[i]+'.jpg'); if(!S.el.isConnected) return; im[i]=m; if(i===0) S.el.classList.add('ok'); if(shown===UPTO[stage]) tell(); } })();
    // الورق يصعد من جوّه ويرجع للوردة
    const rise=n=>{ if(still) return; const [cx,cy]=at(HEAD[UPTO[stage]]); for(let i=0;i<n;i++){ const a=Math.random()*3.14, r=W*(.35+Math.random()*.35); P.push({x0:cx+Math.cos(a)*r,y0:cy+Math.abs(Math.sin(a))*r+H*.08,cx,cy,u:-i*.09,s:(.6+Math.random()*.6)*Math.max(13,W*.04),a:Math.random()*6.3,va:(Math.random()-.5)*4,f:Math.random()*6.3,p:Math.random()*6.3}); } };
    const rain=()=>P.push({fall:1,x:Math.random()*W,y:-30,s:(.6+Math.random()*.6)*Math.max(13,W*.04),a:Math.random()*6.3,va:(Math.random()-.5)*2,f:Math.random()*6.3,p:Math.random()*6.3});
    const petal=(q,al)=>{ const fl=Math.cos(q.f); x.save(); x.globalAlpha=al; x.translate(q.x,q.y); x.rotate(q.a); x.scale(Math.abs(fl)*.8+.2,1); const s=q.s, g=x.createLinearGradient(0,-s*.6,0,s*.6); g.addColorStop(0,'#ff4a5c'); g.addColorStop(.5,'#c9142b'); g.addColorStop(1,'#6d0614'); x.fillStyle=g; x.beginPath(); x.moveTo(0,s*.55); x.bezierCurveTo(-s*.55,s*.25,-s*.5,-s*.45,0,-s*.55); x.bezierCurveTo(s*.5,-s*.45,s*.55,s*.25,0,s*.55); x.fill(); x.restore(); };
    const tap=()=>{ if(!im[0]||fin!==null||!can()||shown!==UPTO[stage]) return;
      hint.classList.add('off'); last=performance.now()/1000; word.classList.remove('on'); void word.offsetWidth; word.textContent=WORDS[stage]; word.classList.add('on');
      try{ navigator.vibrate&&navigator.vibrate(40); }catch(_){}
      stage++; fade=0; rise(10+stage*5); const [cx,cy]=at(HEAD[UPTO[stage]]); fire.burst(cx,cy,14+stage*8,.8); };
    const landed=()=>{ if(stage<3){ tell(); return; } const [cx,cy]=at(HEAD[5]); fire.burst(cx,cy,70,1.3); clearTimeout(tm); tm=setTimeout(()=>{ if(!S.el.isConnected||stage<3) return; fin=0; S.el.classList.add('done'); },1500); };
    cv.onpointerdown=tap;
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); tap(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ clearTimeout(tm); stage=0; shown=0; fade=1; fin=null; P=[]; word.classList.remove('on'); S.el.classList.remove('done'); tell(); };
    S.run((t,dt)=>{
      if(!im[0]) return; x.setTransform(K,0,0,K,0,0); x.globalAlpha=1;
      x.drawImage(im[shown],ox,oy,IW*k,IH*k);
      if(shown<UPTO[stage]){ const n=shown+1; fade=Math.min(1,fade+dt/(still?.01:n===3?2:1.3)); const e=fade*fade*(3-2*fade);
        x.globalAlpha=e; x.drawImage(im[n],ox,oy,IW*k,IH*k); x.globalAlpha=1;
        // نور دافي يغطي التبديل
        const [ax,ay]=at(HEAD[shown]), [bx,by]=at(HEAD[n]), gx=lerp(ax,bx,e), gy=lerp(ay,by,e), pw=Math.sin(fade*Math.PI)*(n===3?.95:.5), r=IW*k*(n===3?.62:.42);
        const g=x.createRadialGradient(gx,gy,0,gx,gy,r); g.addColorStop(0,'rgba(255,240,205,'+pw+')'); g.addColorStop(.35,'rgba(255,190,120,'+pw*.6+')'); g.addColorStop(1,'rgba(255,150,90,0)'); x.fillStyle=g; x.fillRect(0,0,W,H);
        if(fade>=1){ shown=n; fade=0; if(shown===UPTO[stage]) landed(); } }
      if(fin!==null&&!still&&t-lastP>.55){ lastP=t; rain(); }
      for(let j=P.length;j--;){ const q=P[j]; q.a+=q.va*dt; q.f+=dt*2;
        if(q.fall){ q.p+=dt*1.4; q.x+=Math.sin(q.p)*26*dt; q.y+=55*dt; if(q.y>H+40){ P.splice(j,1); continue; } petal(q,.95); continue; }
        q.u+=dt/1.5; if(q.u<0) continue; if(q.u>=1){ P.splice(j,1); continue; } const e=q.u*q.u*(3-2*q.u); q.x=lerp(q.x0,q.cx,e)+Math.sin(q.p+q.u*5)*W*.06*(1-e); q.y=lerp(q.y0,q.cy,e); petal(q,Math.min(1,q.u*5,(1-q.u)*4)); }
      x.globalAlpha=1;
      if(stage<3&&shown===UPTO[stage]&&can()&&t-last>1.6&&!still){ const u=(t*.5)%1, [cx,cy]=at(HEAD[shown]); x.lineWidth=2; x.strokeStyle='rgba(255,231,190,'+(1-u)*.75+')'; x.beginPath(); x.arc(cx,cy,IW*k*(.12+u*.08),0,7); x.stroke(); }
      fire.draw(x,dt);
    },size);
    return S;
  }
  /* ========== فوانيس دجلة: كل لمسة تطيّر فوانيس، وبالأخير يصيرن قلب ========== */
  function lanternPhoto(o={}){
    const S=shell('فوانيس دجلة','<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، دجلة جاي</p><p class="dw-love">أحبج عذراء<br>يا شمسي</p>'+END('كل فانوس طار من بين إيديج<br>شايل أمنية وحدة: إنتِ.'),o.onClose);
    S.el.classList.add('dw-photo','dw-wither','dw-lan');
    const cv=S.cv, x=cv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), love=S.el.querySelector('.dw-love'), fire=Fire(), IW=941, IH=1672, SEA=.625;
    const SPOT=[[.5,.3],[.2,.27],[.8,.25],[.33,.42],[.68,.38],[.1,.4],[.9,.41],[.52,.47],[.36,.24],[.66,.23],[.22,.36],[.8,.34],[.45,.38],[.58,.29],[.08,.25],[.93,.29],[.27,.49],[.74,.48],[.42,.32],[.12,.5]];
    const SEND=[1,1,2,2,3,4,7], N=20, WORDS=['فانوس لعيونج','فانوس لضحكتج','لصوتج من تحجين','لگلبج الطيب','لكل يوم وياج','لكل شوگ بگلبي','وكل فوانيس بغداد إلج'];
    let bg,lan,W,H,K,k,ox,oy,slots=[],L=[],n=0,last=-9,all=null,fin=false,tm=0,now=0;
    const glow=document.createElement('canvas'); glow.width=glow.height=128; { const g=glow.getContext('2d'), r=g.createRadialGradient(64,64,0,64,64,64); r.addColorStop(0,'rgba(255,190,95,.55)'); r.addColorStop(.35,'rgba(255,150,60,.2)'); r.addColorStop(1,'rgba(255,130,50,0)'); g.fillStyle=r; g.fillRect(0,0,128,128); }
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; k=Math.max(W/IW,H/IH); ox=(W-IW*k)/2; oy=(H-IH*k)/2; cv.width=W*K; cv.height=H*K;
      const cy=innerHeight*.29, s=Math.min(W*.0255,innerHeight*.0135), P=heartPts(W/2,cy,s).all, D=[0]; for(let i=1;i<P.length;i++) D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
      slots=[]; let j=0; for(let i=0;i<N;i++){ while(D[j]<D[D.length-1]*i/N) j++; slots.push(P[j]); } love.style.top=(cy+s*.8)+'px'; }; size();
    const load=loader(S,()=>{ if(!bg) hint.textContent='النت ضعيف، دجلة بالطريق'; });
    const tell=()=>{ hint.textContent=!lan?'لحظة، دجلة جاي':n===0?'المسي النهر':n===SEND.length-1?'آخر لمسة…':'المسي بعد'; hint.classList.remove('off'); };
    (async()=>{ bg=await load('d07-dijla.jpg'); if(!S.el.isConnected) return; S.el.classList.add('ok'); lan=await load('d07-lantern.webp'); if(S.el.isConnected) tell(); })();
    const tap=px=>{ if(!bg||!lan||n>=SEND.length||now-last<.7) return; last=now;
      word.classList.remove('on'); void word.offsetWidth; word.textContent=WORDS[n]; word.classList.add('on'); try{ navigator.vibrate&&navigator.vibrate(30); }catch(_){}
      const c=SEND[n]; for(let i=0;i<c;i++){ const id=L.length, [u,v]=SPOT[id]; // أماكن موزعة بالسما جوّه الكتابة
        L.push({id,x0:clamp(px/W+(i-(c-1)/2)*.13,.08,.92),u,v,t0:now+i*.28,d:4.2+Math.random()*1.4,s:.085+((id*7)%5)*.011,p:Math.random()*6.3}); }
      n++; if(n===SEND.length){ hint.classList.add('off'); all=now+6.2; } else tell(); };
    cv.onpointerdown=e=>tap(e.clientX-cv.getBoundingClientRect().left);
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); tap(W*(.25+Math.random()*.5)); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ clearTimeout(tm); L=[]; n=0; all=null; fin=false; last=-9; word.classList.remove('on'); S.el.classList.remove('done'); tell(); };
    S.run((t,dt)=>{ now=t; if(!bg) return; x.setTransform(K,0,0,K,0,0); x.globalAlpha=1; x.drawImage(bg,ox,oy,IW*k,IH*k);
      const sea=oy+IH*k*SEA, g=all===null?0:clamp((t-all)/3.4), R=[];
      for(const q of L){ const a=(t-q.t0)/q.d; if(a<0) continue; const e=1-Math.pow(1-clamp(a),2.4), sway=still?0:Math.sin(t*.7+q.p);
        let X=lerp(q.x0*W,q.u*W,e)+sway*W*.012, Y=lerp(sea+H*.05,q.v*innerHeight,e)+(still?0:Math.sin(t*.9+q.p*2)*4), z=W*q.s*lerp(1.5,1,e);
        if(g>0){ const h=ease(clamp(g*1.5-q.id/N*.5)), [hx,hy]=slots[q.id]; X=lerp(X,hx+sway*1.5,h); Y=lerp(Y,hy,h); z=lerp(z,W*.088,h); }
        R.push([X,Y,z,Math.min(1,a*6),still?0:sway*.06,q.p]); }
      // انعكاس الفوانيس على الماي
      x.save(); x.beginPath(); x.rect(0,sea,W,H); x.clip(); x.globalCompositeOperation='lighter';
      for(const [X,Y,z,al] of R){ x.globalAlpha=al*.34; const w=z*1.5; x.drawImage(glow,X-w/2+Math.sin(t*2+X)*1.5,sea-z*1.3,w,z*2.6); } x.restore();
      R.sort((a,b)=>a[2]-b[2]);
      for(const [X,Y,z,al,r,p] of R){ const fl=still?1:.92+.08*Math.sin(t*7+p*9)*Math.sin(t*3.1+p), w=z*3.1; x.globalCompositeOperation='lighter'; x.globalAlpha=al*fl*.8; x.drawImage(glow,X-w/2,Y-w/2,w,w);
        x.globalCompositeOperation='source-over'; x.globalAlpha=al; x.save(); x.translate(X,Y); x.rotate(r); const h=z*lan.naturalHeight/lan.naturalWidth; x.drawImage(lan,-z/2,-h/2,z,h); x.restore(); }
      x.globalAlpha=1;
      if(g>=1&&!fin){ fin=true; fire.burst(W/2,innerHeight*.29,90,1.5,true); tm=setTimeout(()=>S.el.isConnected&&fin&&S.el.classList.add('done'),350); }
      if(lan&&n<SEND.length&&t-last>1.8&&!still){ const u=(t*.45)%1; x.lineWidth=2; x.strokeStyle='rgba(255,226,170,'+(1-u)*.8+')'; x.beginPath(); x.ellipse(W/2,sea+IH*k*.045,W*(.05+u*.16),W*(.016+u*.05),0,0,7); x.stroke(); }
      fire.draw(x,dt);
    },size);
    return S;
  }
  /* ========== الصدفة واللؤلؤة: لمستين يطلع الضوه من جوّه، والثالثة تنفتح وتنكتب الأسامي لؤلؤة لؤلؤة ========== */
  const PEARL_FS=`precision highp float; uniform sampler2D A,N,P,M; uniform vec2 uR; uniform float uT,uL,uS,uO,uW,uD; const vec2 I=vec2(941.,1672.); const float Y=1.77683; const vec4 Q=vec4(.110521,.296651,.790648,.153110);
float h(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y); }
// لمعة ناعمة: نقطة بكل خانة، تضوي وتطفي بوقتها
float spk(vec2 p,float t,float z){ vec2 i=floor(p),f=fract(p); float a=h(i),b=h(i+17.3),c=h(i+41.7); vec2 q=(f-vec2(.3+.4*a,.3+.4*b))*vec2(1.,1.4); return exp(-dot(q,q)*z)*pow(max(.5+.5*sin(t*(1.1+c*1.6)+c*40.),0.),7.); }
float lum(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
void main(){ vec2 px=gl_FragCoord.xy; px.y=uR.y-px.y; float k=max(uR.x/I.x,uR.y/I.y); vec2 uv=((px-uR*.5)/k+I*.5)/I; vec3 m=texture2D(M,uv).rgb;
 // الموج يتحرك، بدون ما يهز الصدفة
 float sea=smoothstep(.182,.196,uv.y)*(1.-smoothstep(.27,.36,uv.y))*(1.-smoothstep(.28,.45,mix(m.r,max(m.r,m.g),smoothstep(0.,.3,uO))));
 vec2 u=uv+vec2(sin(uv.y*430.+uT*1.7+sin(uv.x*21.+uT*.6)*1.6),.4*sin(uv.x*64.+uT*1.3))*sea*.0021;
 // الصدفة المسكّرة: ترجف وتتنفس وتنرفع
 vec2 c0=vec2(.497,.672), r=(u-c0)*vec2(1.,Y); float an=uS*sin(uT*29.)*.013, s=1.+.007*sin(uT*1.7)*uL+uO*.075, ca=cos(an), sa=sin(an); r=vec2(ca*r.x+sa*r.y,ca*r.y-sa*r.x)/s;
 vec2 ua=mix(u,c0+r/vec2(1.,Y),smoothstep(.12,.5,m.r)); vec3 a=texture2D(A,ua).rgb; float e=texture2D(M,ua).r-.5, up=1.-smoothstep(.43,.60,uv.y), pl=.8+.2*sin(uT*2.3);
 vec2 d2=(uv-vec2(.497,.52))*vec2(1.,Y); float d=length(d2), ang=atan(d2.y,d2.x), ray=pow(n(vec2(ang*7.,uT*.33)),2.)*.6+pow(n(vec2(ang*19.+4.,uT*.5)),3.)*.7;
 float ot=max(-e,0.), li=uL*pl; a+=a*vec3(1.,.70,.58)*li*.55*smoothstep(0.,.5,e)*(1.-.4*uv.y);
 a+=vec3(1.,.76,.58)*li*up*(.85*exp(-abs(e)*34.)+.42*exp(-ot*11.)*step(e,0.)+ray*.95*exp(-ot*5.5)*step(e,0.));
 // الصدفة المفتوحة
 vec2 v=vec2(.5,.56)+(u-vec2(.5,.56))*(1.+.045*(1.-uO)); vec3 b=texture2D(N,v).rgb; vec2 pu=(v-Q.xy)/Q.zw;
 if(pu.x>0.&&pu.x<1.&&pu.y>0.&&pu.y<1.){ vec3 c=texture2D(P,pu).rgb; float f=mix(.93,.07,uW), df=clamp((lum(c)-lum(b))*3.6,0.,1.), hd=step(.001,uW)*step(uW,.999), w=smoothstep(f-.006,f+.022,v.x), ed=smoothstep(0.,.03,pu.x)*(1.-smoothstep(.97,1.,pu.x))*smoothstep(0.,.05,pu.y)*(1.-smoothstep(.95,1.,pu.y));
  b=mix(b,c,w*ed); b+=vec3(1.,.90,.80)*df*(exp(-abs(v.x-f-.012)*34.)*hd*.62+w*spk(v*vec2(58.,103.),uT*1.6,22.)*.9); b+=vec3(1.,.72,.62)*exp(-pow(length((v-vec2(f,.376))*vec2(1.,Y))*9.,2.))*hd*.26*ed; }
 // لمعة قوس قزح على اللؤلؤة
 vec2 pc=(v-vec2(.5,.5845))*vec2(1.,Y)/.157; float pr=length(pc), in_=1.-smoothstep(.80,1.,pr); vec3 film=.5+.5*cos(6.2832*(pr*.9+pc.x*.35-pc.y*.2+uT*.09+vec3(0.,.33,.67))); b+=(film-.5)*.15*in_*(.4+.6*pr); b+=vec3(1.,.95,.92)*in_*.22*exp(-pow((pc.x*.8+pc.y*.6-1.9*sin(uT*.42))*2.6,2.));
 b+=vec3(1.,.78,.70)*uD*.16*(.75+.25*sin(uT*1.5))*exp(-max(pr-1.,0.)*2.4)*smoothstep(.9,1.05,pr);
 float t=smoothstep(0.,1.,clamp((uO*1.75-d*.75-.42)/.42,0.,1.)); vec3 c=mix(a,b,t);
 float bl=pow(max(sin(3.14159*clamp(uO,0.,1.)),0.),1.6); c=1.-(1.-min(c,1.))*(1.-min(vec3(1.,.87,.79)*bl*(exp(-d*3.6)*.98+ray*exp(-d*1.5)*.8),1.));
 // لمعات الشمس على الماي والزبد
 float g=(spk(uv*vec2(74.,250.),uT*1.5,46.)+.7*spk(uv*vec2(121.,410.)+9.,uT*1.8,30.))*(.25+exp(-pow((uv.x-.5)*3.,2.))); c+=vec3(1.,.84,.62)*g*sea*.6;
 c+=vec3(1.,.95,.90)*spk(uv*vec2(96.,170.),uT*1.2,60.)*smoothstep(.42,.70,lum(c))*smoothstep(.70,.76,uv.y)*.8;
 gl_FragColor=vec4(c,1.); }`;
  function pearlPhoto(o={}){
    const S=shell('الصدفة واللؤلؤة','<canvas class="dw-fx" aria-hidden="true"></canvas><p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، البحر جاي</p><div class="dw-top"><p class="dw-hi">صباح الخير يا لؤلؤتي</p><p class="dw-sr">أحمد وعذراء، مكتوبين باللؤلؤ</p></div>'+END('البحر ضام لؤلؤة،<br>وأحمد لگى الأغلى…<b class="dw-hb">أحبج عذراء</b>'),o.onClose);
    S.el.classList.add('dw-photo','dw-pearl');
    const cv=S.cv, gl=cv.getContext('webgl',{antialias:false}), x2=gl?null:cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), fire=Fire(), IW=941, IH=1672;
    const IMG=['d08-pearl-1','d08-map','d08-pearl-2','d08-names'], NAME=['A','M','N','P'], WORDS=['البحر ضام سر…','سر يشبهج…','إنتِ'], HINTS=['المسي الصدفة','المسيها مرة ثانية','آخر لمسة…'];
    let W,H,K,k,ox,oy,U,tex=[],im=[],stage=0,L=0,sh=0,op=0,wr=0,dn=0,wait=0,last=-9,idle=0,B=[],lastB=0;
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; k=Math.max(W/IW,H/IH); ox=(W-IW*k)/2; oy=(H-IH*k)/2; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } }; size();
    const at=(u,v)=>[ox+IW*k*u,oy+IH*k*v];
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، البحر بالطريق'; });
    const addTex=i=>{ if(!gl) return; const t=gl.createTexture(); gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im[i]); for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); tex[i]=t; };
    const setup=()=>{ if(!gl) return; const g=gl.createProgram(); for(const [t,c] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,PEARL_FS]]){ const q=gl.createShader(t); gl.shaderSource(q,c); gl.compileShader(q); if(!gl.getShaderParameter(q,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(g,q); } gl.linkProgram(g); gl.useProgram(g); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(g,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0); U={}; for(const n of [...NAME,'uR','uT','uL','uS','uO','uW','uD']) U[n]=gl.getUniformLocation(g,n); };
    cv.addEventListener('webglcontextlost',e=>e.preventDefault()); cv.addEventListener('webglcontextrestored',()=>{ tex=[]; setup(); im.forEach((_,i)=>addTex(i)); });
    const can=()=>stage<2?im.length>1:im.length>3;
    const tell=()=>{ if(stage>2) return; hint.textContent=can()?HINTS[stage]:'لحظة، البحر جاي'; hint.classList.remove('off'); };
    (async()=>{ for(let i=0;i<4;i++){ const m=await load(IMG[i]+'.jpg'); if(!S.el.isConnected) return; if(i===0) setup(); im[i]=m; addTex(i); if(i===1) S.el.classList.add('ok'); if(i) tell(); } })();
    // حبات لؤلؤ صغيرة تطلع من جوّه الصدفة
    const bead=document.createElement('canvas'); bead.width=bead.height=64; { const g=bead.getContext('2d'), r=g.createRadialGradient(24,22,2,32,32,30); r.addColorStop(0,'#fff'); r.addColorStop(.35,'#fff1ea'); r.addColorStop(.75,'#f0bfb6'); r.addColorStop(1,'#b9756f'); g.fillStyle=r; g.beginPath(); g.arc(32,32,30,0,7); g.fill(); }
    const beads=(c,pow)=>{ if(still) return; const [cx,cy]=at(.5,.53); for(let i=0;i<c;i++){ const a=-Math.PI*(.12+Math.random()*.76), v=(150+Math.random()*300)*pow; B.push({x:cx+(Math.random()-.5)*W*.35,y:cy,vx:Math.cos(a)*v*.75,vy:Math.sin(a)*v,s:3+Math.random()*7,l:0,m:1.6+Math.random()*1.5}); } };
    const say=i=>{ word.classList.remove('on'); void word.offsetWidth; word.textContent=WORDS[i]; word.classList.add('on'); };
    const tap=()=>{ const t=performance.now()/1000; if(stage>2||t-last<.75) return; if(!can()){ tell(); return; } last=t; say(stage); try{ navigator.vibrate&&navigator.vibrate(35); }catch(_){}
      const [cx,cy]=at(.5,.36); stage++; sh=stage===2?1.25:.85; fire.burst(cx,cy,14+stage*12,.75+stage*.15);
      if(stage<3){ beads(stage*3,.6); tell(); } else { hint.classList.add('off'); wait=.35; } };
    cv.onpointerdown=tap;
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); tap(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ stage=0; L=sh=op=wr=dn=wait=0; B=[]; last=performance.now()/1000; word.classList.remove('on'); S.el.classList.remove('done'); tell(); };
    const star=(X,Y,r,a)=>{ fx.save(); fx.globalCompositeOperation='lighter'; fx.translate(X,Y); for(const [w,l] of [[0,1],[Math.PI/2,1],[Math.PI/4,.42],[-Math.PI/4,.42]]){ fx.save(); fx.rotate(w); const g=fx.createLinearGradient(-r*l,0,r*l,0); g.addColorStop(0,'rgba(255,240,225,0)'); g.addColorStop(.5,'rgba(255,250,244,'+a+')'); g.addColorStop(1,'rgba(255,240,225,0)'); fx.fillStyle=g; fx.beginPath(); fx.moveTo(-r*l,0); fx.quadraticCurveTo(0,r*.035,r*l,0); fx.quadraticCurveTo(0,-r*.035,-r*l,0); fx.fill(); fx.restore(); } fx.restore(); };
    S.run((t,dt)=>{ if(im.length<2) return;
      L+=(([.16,.6,1][Math.min(stage,2)])-L)*Math.min(1,dt*3.2); sh=Math.max(0,sh-dt*1.05);
      if(stage<3&&!still&&t-last>3&&t-idle>3.4){ idle=t; sh=Math.max(sh,.3); }  // كل شوية ترجف حتى تعرف اكو شي جوّه
      if(stage===3){ if(wait>0){ wait-=dt; if(wait<=0) beads(34,1); } else if(op<1){ op=Math.min(1,op+dt/(still?.01:2.7)); if(op>=1){ const [cx,cy]=at(.5,.58); fire.burst(cx,cy,60,1.2); } } else if(wr<1){ if(dn<.5) dn+=dt; else wr=Math.min(1,wr+dt/(still?.01:4.6)); if(wr>=1){ const [cx,cy]=at(.5,.376); fire.burst(cx,cy,80,1.05,true); stage=4; last=t; } } }
      if(stage===4&&t-last>.9){ stage=5; S.el.classList.add('done'); }
      const O=ease(op);
      if(gl){ if(!U||gl.isContextLost()) return; gl.viewport(0,0,cv.width,cv.height); NAME.forEach((n,i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,tex[i]||tex[0]); gl.uniform1i(U[n],i); }); gl.uniform2f(U.uR,cv.width,cv.height); gl.uniform1f(U.uT,still?0:t%900); gl.uniform1f(U.uL,L); gl.uniform1f(U.uS,still?0:Math.min(1,sh)); gl.uniform1f(U.uO,O); gl.uniform1f(U.uW,wr); gl.uniform1f(U.uD,wr>=1?1:0); gl.drawArrays(gl.TRIANGLES,0,3); }
      else { x2.setTransform(K,0,0,K,0,0); x2.drawImage(im[0],ox,oy,IW*k,IH*k); if(O>0&&im[2]){ x2.globalAlpha=O; x2.drawImage(im[2],ox,oy,IW*k,IH*k); x2.globalAlpha=1; } if(wr>0&&im[3]){ const [a,b]=at(104/IW,496/IH), w=744*k; x2.save(); x2.beginPath(); x2.rect(a+w*(1-wr),b,w,256*k); x2.clip(); x2.drawImage(im[3],a,b,w,256*k); x2.restore(); } }
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      if(stage===5&&!still&&t-lastB>.8){ lastB=t; const [cx,cy]=at(.12+Math.random()*.76,.5); B.push({x:cx,y:cy,vx:(Math.random()-.5)*16,vy:-(34+Math.random()*30),s:2+Math.random()*4,l:0,m:4.5,f:1}); }
      for(let i=B.length;i--;){ const q=B[i]; q.l+=dt; if(q.l>q.m){ B.splice(i,1); continue; } if(!q.f) q.vy+=330*dt; q.x+=q.vx*dt; q.y+=q.vy*dt; fx.globalAlpha=Math.min(1,q.l*6,(q.m-q.l)*2.2)*(q.f?.8:1); fx.drawImage(bead,q.x-q.s,q.y-q.s,q.s*2,q.s*2); } fx.globalAlpha=1;
      if(op>.75){ const a=clamp((op-.75)*4), [X,Y]=at(.572,.5155), p=still?.7:Math.pow(.5+.5*Math.sin(t*1.7),3); star(X,Y,W*(.12+.12*p),a*(.35+.65*p)); }
      if(stage<3&&can()&&t-last>1.6&&!still){ const u=(t*.5)%1, [cx,cy]=at(.497,.47); fx.lineWidth=2; fx.strokeStyle='rgba(255,240,220,'+(1-u)*.8+')'; fx.beginPath(); fx.arc(cx,cy,W*(.1+u*.13),0,7); fx.stroke(); }
      fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); const e=gl&&gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== شموع باسمنا (مربع 8): تلمس شمعة فتنتقل النار وحدة وحدة لحد ما يضوي «أحمد ♥ عذراء» ========== */
  const CAND=[[811,522,545],[810,472,503],[809,446,467],[806,394,424],[800,294,315],[798,357,387],[789,313,354],[789,312,336],[787,244,271],[763,289,315],[749,317,337],[746,448,473],[711,438,463],[706,464,487],[677,416,446],[664,482,518],[642,390,420],[631,486,524],[606,404,434],[599,500,524],[586,439,458],[559,500,529],[514,494,524],[493,459,491],[493,451,474],[472,505,541],[459,437,471],[436,499,520],[434,475,495],[377,502,533],[334,499,525],[312,470,493],[298,385,416],[297,431,456],[274,505,530],[227,522,556],[190,550,579],[162,488,518],[149,541,562],[149,521,540],[657,676,702],[648,718,745],[632,641,667],[623,756,784],[581,787,819],[572,617,650],[534,815,848],[516,635,668],[480,846,880],[476,680,708],[434,643,672],[427,820,853],[389,620,652],[378,791,823],[336,752,785],[327,627,660],[302,680,704],[301,718,750],[861,1089,1127],[815,1008,1038],[811,1114,1142],[765,1000,1034],[757,1116,1149],[743,1040,1063],[730,1076,1105],[706,1143,1175],[653,1130,1164],[627,1106,1130],[614,1058,1087],[594,1004,1037],[588,1135,1169],[565,929,963],[544,1164,1203],[491,1170,1197],[483,1133,1163],[427,1146,1182],[423,1097,1124],[410,1048,1081],[387,1188,1218],[343,1211,1251],[300,900,932],[297,1238,1277],[294,966,996],[293,934,956],[290,1097,1129],[290,1006,1034],[288,1054,1078],[281,1147,1174],[276,1182,1206],[242,1228,1263],[224,1117,1142],[187,1047,1081],[182,1123,1157],[143,1059,1088],[134,1130,1162],[113,1092,1131],[84,1157,1197]], CN=[40,18,39];
  const CAND_FS=`precision highp float; uniform sampler2D A,B,M,S,G; uniform vec2 uR,uO; uniform float uK,uT,uA,uP; const vec2 I=vec2(941.,1670.); const vec3 BG=vec3(.043,.024,.031);
void main(){ vec2 px=gl_FragCoord.xy; px.y=uR.y-px.y; vec2 uv=(px-uO)/uK/I;
 vec2 e=smoothstep(vec2(0.),vec2(.05,.045),uv)*(1.-smoothstep(vec2(.95,.90),vec2(1.),uv)); float ed=e.x*e.y; if(uv.x<=0.||uv.x>=1.||uv.y<=0.||uv.y>=1.){ gl_FragColor=vec4(BG,1.); return; }
 vec3 m=texture2D(M,uv).rgb; float i=floor(m.r*127.5+.5), w=m.b; vec3 s=texture2D(S,vec2((i+.5)/128.,.5)).rgb; vec2 f=(s.gb-.5)*2.;
 // الشعلة تتمايل وتطول وتقصر، والأسفل ثابت بالفتيلة
 vec2 q=uv-vec2(f.y*w*w*6.5,-f.x*w*w*4.5)/I; vec3 a=texture2D(A,uv).rgb, b=texture2D(B,q).rgb;
 float am=min(1.,texture2D(G,uv).r*1.25); am=max(am*(.93+.07*sin(uT*3.1+uv.x*4.)),uA); am=clamp(am,0.,1.);
 float red=step(39.5,i)*step(i,57.5); b*=1.+f.x*.10*m.g+uP*(.30*red*m.g+.06); a*=1.+vec3(.75,.42,.12)*am*m.g; a+=vec3(.15,.068,.016)*am*m.g*(1.-smoothstep(.10,.34,dot(a,vec3(.3,.59,.11))));
 float k=mix(am*am*(3.-2.*am),clamp(s.r*1.7-w*.7,0.,1.),m.g); vec3 c=mix(a,b,k); c+=vec3(1.,.50,.14)*texture2D(G,uv).r*.05;
 gl_FragColor=vec4(mix(BG,c,ed),1.); }`;
  const HAND='<div class="dw-hand" aria-hidden="true"><i><svg viewBox="0 0 50 62" width="50" height="62"><path d="M18 2.5c-3 0-5.2 2.3-5.2 5.2v25.2l-3.6-3.8c-2-2.1-5.2-2.3-7.2-.4-1.8 1.7-2 4.4-.6 6.4l11.7 16.6c2.7 3.9 7.2 6.2 12 6.2h6.4c8 0 14.4-6.4 14.4-14.4V32c0-2.7-2-4.7-4.6-4.7-1.1 0-2 .3-2.8.9-.6-2.1-2.4-3.5-4.6-3.5-1.2 0-2.3.4-3.1 1.1-.8-1.9-2.6-3.1-4.6-3.1-1 0-2 .3-2.9.8V7.700C23.200 4.800 21 2.500 18 2.500z" fill="#fff6e0" stroke="#7a3d0c" stroke-width="2" stroke-linejoin="round"/><path d="M23.300 25v9M30.800 27v8M38.300 30v6" fill="none" stroke="#c98a3a" stroke-width="1.8" stroke-linecap="round"/></svg></i></div>';
  function candlePhoto(o={}){
    const S=shell(o.name||'شموع باسمنا','<canvas class="dw-fx" aria-hidden="true"></canvas><div class="dw-cap"><small>'+(o.day||'')+'</small><b>'+(o.name||'شموع باسمنا')+'</b></div>'+HAND+'<p class="dw-hint" aria-live="polite">لحظة، نجهّز الشموع</p>'+END('كل شمعة ضوت بلمسة من إيدج،<br>مثل ما ضوّيتي قلبي…<b class="dw-hb">أحبج عذراء</b>'),o.onClose);
    S.el.classList.add('dw-photo','dw-cand');
    const cv=S.cv, gl=cv.getContext('webgl',{antialias:false}), x2=gl?null:cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), end=S.el.querySelector('.dw-end'), fire=Fire(), em=[], IW=941, IH=1670;
    const IMG=['d08-cand-off.jpg','d08-cand-on.jpg','d08-cand-map.png'], NAME=['A','B','M','S','G'], N=CAND.length, GAP=[.115,.17,.125], TELL=['المسي اسم أحمد','هسه المسي القلب','هسه المسي اسمج'], TIP=[22,49,70], BOX=[[149,244,811,575],[301,617,657,890],[84,900,861,1290]];
    const grp=CAND.map((_,i)=>i<CN[0]?0:i<CN[0]+CN[1]?1:2), ph=CAND.map((_,i)=>i*2.39996), lit=new Float64Array(N), at=new Float64Array(N), st=new Uint8Array(128*4), next=[0,0,0];
    let W,H,K,U,tex=[],im=[],cam,c0,c1,mv=0,cnt=0,done=0,down=false,all=0,step=0,hold=0,sparkT=0;
    // الكاميرا: الأسامي كلها تبين من الجنبين، وبالختام تصعد شوية حتى يصير مكان للكلام
    const fit=(a,b)=>{ const k=Math.min(W/(IW*.925),(b-a)/(IH*.66)), h=IH*k; let y=(a+b)/2-h*.47; y=h>=H?clamp(y,H-h,0):clamp(y,0,H-h); return {k,x:(W-IW*k)/2,y}; };
    const safe=()=>parseFloat(getComputedStyle(S.el.querySelector('.dw-x')).top)||14;
    const aim=()=>{ const t=safe(), e=H-end.offsetHeight-(H-end.getBoundingClientRect().bottom); c0=fit(t+34,H-104); const k=Math.min(c0.k,(e-t-48)/(IH*.66)), h=IH*k; c1={k,x:(W-IW*k)/2,y:Math.min(c0.y,Math.max(e-h*.8-4,t+48-h*.146))}; };
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; for(const q of [cv,fcv]){ q.width=W*K; q.height=H*K; } aim(); }; size();
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، الشموع بالطريق'; });
    // ضوه الشموع على الطاولة: كل شمعة شاعلة تفرش ضوها حواليها
    const LW=118, LH=209, lc=document.createElement('canvas'); lc.width=LW; lc.height=LH; const lx=lc.getContext('2d'), gs=document.createElement('canvas'); gs.width=gs.height=64; { const g=gs.getContext('2d'), r=g.createRadialGradient(32,32,1,32,32,31); r.addColorStop(0,'rgba(255,255,255,.62)'); r.addColorStop(.3,'rgba(255,255,255,.34)'); r.addColorStop(.65,'rgba(255,255,255,.1)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); }
    const glow=()=>{ lx.globalCompositeOperation='source-over'; lx.globalAlpha=1; lx.fillStyle='#000'; lx.fillRect(0,0,LW,LH); lx.globalCompositeOperation='lighter'; for(let i=0;i<N;i++) if(at[i]>.01){ const [x,,y]=CAND[i], r=21; lx.globalAlpha=at[i]*(.9+.1*(st[i*4+1]-128)/128); lx.drawImage(gs,x*LW/IW-r,(y+16)*LH/IH-r,r*2,r*2); } };
    const par=(t,flt)=>{ for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,flt],[gl.TEXTURE_MAG_FILTER,flt],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); };
    const addTex=i=>{ if(!gl||!im[i]) return; const t=gl.createTexture(); gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,i===2?gl.NONE:gl.BROWSER_DEFAULT_WEBGL); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im[i]); par(t,i===2?gl.NEAREST:gl.LINEAR); tex[i]=t; };
    const setup=()=>{ if(!gl) return; const g=gl.createProgram(); for(const [t,c] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,CAND_FS]]){ const q=gl.createShader(t); gl.shaderSource(q,c); gl.compileShader(q); if(!gl.getShaderParameter(q,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(g,q); } gl.linkProgram(g); gl.useProgram(g); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(g,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0); U={}; for(const n of [...NAME,'uR','uO','uK','uT','uA','uP']) U[n]=gl.getUniformLocation(g,n);
      for(const i of [3,4]){ const t=gl.createTexture(); gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); par(t,i===3?gl.NEAREST:gl.LINEAR); tex[i]=t; } };
    cv.addEventListener('webglcontextlost',e=>e.preventDefault()); cv.addEventListener('webglcontextrestored',()=>{ tex=[]; setup(); im.forEach((_,i)=>addTex(i)); });
    const ready=()=>im.length>2;
    const left=g=>{ let n=0; for(let i=0;i<N;i++) if(grp[i]===g&&!lit[i]) n++; return n; };
    // بالسره: اسم أحمد، بعده القلب، بعده اسمها. الإيد تأشر على اللي عليه الدور، وماكو شي يشتغل إلا بلمسة عليه
    const mine=()=>ready()&&!done&&step<3&&!next[step];
    const tell=()=>{ const on=mine(); if(on) hint.textContent=TELL[step]; hint.classList.toggle('off',!on); hand.classList.toggle('on',on); };
    (async()=>{ for(let i=0;i<3;i++){ const m=await load(IMG[i]); if(!S.el.isConnected) return; if(i===0) setup(); im[i]=m; addTex(i); if(i===0) S.el.classList.add('ok'); if(i===2) tell(); } })();
    // جمر ناعم يصعد من الشعلة
    const ember=(x,y,n)=>{ if(!still) for(let i=0;i<n&&em.length<160;i++) em.push({x:x+(Math.random()-.5)*6,y,vx:(Math.random()-.5)*(n>9?58:20),vy:-(16+Math.random()*(n>9?62:34)),l:0,m:.7+Math.random()*1.1,r:.5+Math.random()*.7,p:Math.random()*6.3}); };
    const embers=dt=>{ fx.save(); fx.globalCompositeOperation='lighter'; for(let i=em.length;i--;){ const q=em[i]; q.l+=dt; if(q.l>q.m){ em.splice(i,1); continue; } q.vx*=Math.pow(.35,dt); q.x+=(q.vx+Math.sin(q.l*6+q.p)*7)*dt; q.y+=q.vy*dt; const a=1-q.l/q.m; fx.fillStyle='rgba(255,120,24,'+a*.22+')'; fx.beginPath(); fx.arc(q.x,q.y,q.r*3.2,0,7); fx.fill(); fx.fillStyle='rgba(255,214,130,'+a+')'; fx.beginPath(); fx.arc(q.x,q.y,q.r,0,7); fx.fill(); } fx.restore(); };
    const xy=i=>[cam.x+CAND[i][0]*cam.k,cam.y+CAND[i][2]*cam.k];
    const light=(i,t)=>{ if(lit[i]) return; lit[i]=t; cnt++; const [x,y]=xy(i); ember(x,y-16*cam.k,3); };
    const start=(i,t)=>{ const g=grp[i]; light(i,t); if(!next[g]){ next[g]=t+.45; S.ch.note(SCALE[[2,4,6][g]],0,.05,1.6); const [x,y]=xy(i); ember(x,y-14*cam.k,16); try{ navigator.vibrate&&navigator.vibrate(25); }catch(_){} tell(); o.onTouch&&o.onTouch(); } };
    const pick=(x,y,any)=>{ let b=-1,m=any?1e9:40*40; for(let i=0;i<N;i++) if(grp[i]===step&&!lit[i]){ const p=xy(i), d=(p[0]-x)**2+(p[1]+4*cam.k-y)**2; if(d<m){ m=d; b=i; } } return b; };
    const over=(x,y)=>{ const q=BOX[step], ix=(x-cam.x)/cam.k, iy=(y-cam.y)/cam.k, m=16/cam.k; return ix>q[0]-m&&ix<q[2]+m&&iy>q[1]-m&&iy<q[3]+m; };
    const touch=(e,any)=>{ if(!ready()||done||step>2) return; const r=cv.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top; if(!any&&!next[step]) return; if(any&&!over(x,y)){ if(mine()){ hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); } return; } const i=pick(x,y,any); if(i>=0) start(i,performance.now()/1000); };
    cv.onpointerdown=e=>{ down=true; try{ cv.setPointerCapture(e.pointerId); }catch(_){} touch(e,true); };
    cv.onpointermove=e=>{ if(down) touch(e,false); }; cv.onpointercancel=()=>{ down=false; }; cv.onpointerup=()=>{ down=false; if(cnt&&o.onTouch) o.onTouch(); };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); if(mine()) start(TIP[step],performance.now()/1000); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ lit.fill(0); at.fill(0); next.fill(0); cnt=done=mv=all=step=hold=0; S.el.classList.remove('done','lit'); tell(); };
    S.run((t,dt)=>{ if(!im[0]) return;
      // النار تمشي لأقرب شمعة طافية من أي شمعة شاعلة بنفس الكلمة
        for(let g=0;g<3;g++) if(next[g]&&t>=next[g]&&left(g)){ let b=-1,m=1e9; for(let i=0;i<N;i++) if(grp[i]===g&&!lit[i]) for(let j=0;j<N;j++) if(lit[j]&&grp[j]===g){ const d=(CAND[i][0]-CAND[j][0])**2+(CAND[i][2]-CAND[j][2])**2; if(d<m){ m=d; b=i; } } if(b>=0) light(b,t); next[g]=t+(still?.01:GAP[g]); }
      if(step<3&&next[step]&&!left(step)){ if(!hold) hold=t+.35; else if(t>=hold){ hold=0; step++; tell(); } }
      if(cnt===N&&!done){ done=t; aim(); S.el.classList.add('lit'); hint.classList.add('off'); }
      if(done&&t-done>1.1&&!S.el.classList.contains('done')){ S.el.classList.add('done'); const [x,y]=[cam.x+476*cam.k,cam.y+760*cam.k]; fire.burst(x,y,90,1.05*Math.min(1,W/390),true); }
      all+=((done?1:0)-all)*Math.min(1,dt*1.4); if(done&&t-done>.6) mv=Math.min(1,mv+dt/1.8); const E=ease(mv); cam={k:c0.k+(c1.k-c0.k)*E,x:c0.x+(c1.x-c0.x)*E,y:c0.y+(c1.y-c0.y)*E};
      for(let i=0;i<N;i++){ const a=lit[i]?clamp((t-lit[i])/.55):0; at[i]=a; const p=ph[i], u=still?0:Math.sin(t*7.3+p)*.4+Math.sin(t*12.7+p*1.7)*.28+Math.sin(t*3.1+p*2.3)*.32, v=still?0:Math.sin(t*2.1+p*1.3)*.5+Math.sin(t*4.7+p)*.3+Math.sin(t*.9+CAND[i][0]*.012)*.4; st[i*4]=a*255; st[i*4+1]=128+u*120; st[i*4+2]=128+clamp(v,-1,1)*120; st[i*4+3]=255; }
      glow(); const hb=done&&!still?Math.pow(Math.max(0,Math.sin((t-done)*3.4)),6)*all:0;
      if(gl){ if(!U||gl.isContextLost()) return; gl.viewport(0,0,cv.width,cv.height); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
        gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D,tex[3]); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,128,1,0,gl.RGBA,gl.UNSIGNED_BYTE,st); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D,tex[4]); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,lc);
        NAME.forEach((n,i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,tex[i]||tex[0]); gl.uniform1i(U[n],i); }); gl.uniform2f(U.uR,cv.width,cv.height); gl.uniform2f(U.uO,cam.x*K,cam.y*K); gl.uniform1f(U.uK,cam.k*K); gl.uniform1f(U.uT,still?0:t%900); gl.uniform1f(U.uA,all*all); gl.uniform1f(U.uP,hb); gl.drawArrays(gl.TRIANGLES,0,3); }
      else { x2.setTransform(K,0,0,K,0,0); x2.fillStyle='#0b0608'; x2.fillRect(0,0,W,H); const d=[cam.x,cam.y,IW*cam.k,IH*cam.k]; x2.drawImage(im[0],...d); if(cnt&&im[1]){ x2.save(); if(cnt<N){ x2.beginPath(); for(let i=0;i<N;i++) if(at[i]>.2){ const [x,y]=xy(i); x2.moveTo(x+30*cam.k,y); x2.arc(x,y-6*cam.k,30*cam.k,0,7); } x2.clip(); } x2.drawImage(im[1],...d); x2.restore(); } }
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      if(mine()){ const [x,y]=xy(TIP[step]); hand.style.transform='translate('+x.toFixed(1)+'px,'+(y+2).toFixed(1)+'px)'; const u=(t%1.5)/1.5; if(!still) for(const v of [u-.3,u-.48]) if(v>0&&v<.52){ const a=1-v/.52; fx.lineWidth=3; fx.strokeStyle='rgba(255,226,150,'+a+')'; fx.beginPath(); fx.arc(x,y+2,8+(1-a)*34,0,7); fx.stroke(); } }
      if(done&&!still&&t-sparkT>.22){ sparkT=t; const i=Math.random()*N|0, [x,y]=xy(i); ember(x,y-30*cam.k,1); }
      embers(dt); fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); const e=gl&&gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== فجر 27: بلبل يجي للشباك، وبلمسة ثانية يروح ويرجع شايل بطاقة «أحمد ♥ عذراء» ========== */
  const BR={CB:[0,0,502,306,326,994],CN:[504,0,502,306,326,994],W:[762,308,440,300,0,0],D2:[0,586,184,270,166,1026],H2:[186,586,100,120,240,1026],F:[290,586,136,200,384,942],D1:[430,586,136,200,384,942],H1:[570,586,96,98,384,942],P1:[670,610,200,100,376,1100],PA:[0,308,570,276,320,1200],PB:[0,862,258,276,130,1200]}, PEN=[140,140,140,140,140,140,140,140,140,119,106,105,132,93,123,105,119,111,95,108,94,91,90,87,89,92,99,94,90,92,120,114,104,112,107,101,95,86,88,85,87,87,87,87,87,87,87,87,87,87,87];
  // الشباك: ضلفتين حقيقيات (d09-leaf) ينفتحن لبرا بنفس منظور الصورة: العين (470,860) والبعد 2383، والفتحة الكاملة 80 درجة
  const BIRD_FS=`precision highp float; uniform sampler2D A,M,F; uniform vec2 uR,uO; uniform float uK,uT,uL,uQ,uW; const vec2 I=vec2(941.,1670.), SUN=vec2(433.,874.), T=vec2(1024.,2048.);
float n1(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(fract(sin(i*91.7)*4375.5),fract(sin((i+1.)*91.7)*4375.5),f); }
vec3 dim(vec3 c){ return mix(vec3(dot(c,vec3(.3,.59,.11))),c,.66)*vec3(.30,.27,.44)+vec3(.010,.007,.022); }
void main(){ vec2 px=gl_FragCoord.xy; px.y=uR.y-px.y; vec2 uv=(px-uO)/uK/I; float below=max(0.,uv.y-1.); uv.y=uv.y>1.?2.-uv.y:uv.y;
 vec3 m=texture2D(M,uv).rgb; vec2 p=uv*I; float shut=1.-uW;
 // الغيم يمشي على مهله، والنخل والورد يتمايل
 vec2 sw=vec2(sin(uT*.9+p.y*.013+p.x*.006)+.5*sin(uT*2.1+p.x*.03),.45*sin(uT*1.3+p.x*.021))*1.9*m.r;
 float a=fract(uT*.021), b=fract(a+.5); vec2 dr=vec2(26.,-3.)*m.g; vec3 s1=texture2D(A,uv+(sw-dr*(a-.5))/I).rgb, s2=texture2D(A,uv+(sw-dr*(b-.5))/I).rgb; vec3 c=mix(s1,s2,abs(a*2.-1.)*step(.02,m.g));
 // جوه الغرفة عتمة لحد ما ينفتح الشباك، وبرا الفجر طالع
 float L=uL, lum=dot(c,vec3(.3,.59,.11)); vec3 room=mix(dim(c),vec3(.115,.055,.062)*(.55+.5*lum),.92*smoothstep(1180.,1250.,p.y)*smoothstep(.22,.50,c.g)); float Lo=mix(.62,1.,L); c=mix(room,c,mix(L,Lo,m.b));
 // الشمس تكبر وتفرش ضوها من الشباك
 vec2 q=p-SUN; float d=length(q), an=atan(q.y,q.x); float glow=exp(-d/95.)*(.30+.05*sin(uT*1.3)); float ray=pow(n1(an*7.+uT*.10)*.6+n1(an*15.-uT*.07)*.4,2.4)*exp(-d/330.)*step(p.y,1100.);
 float g=L*m.b*(1.-smoothstep(960.,1110.,p.y)); c+=vec3(1.,.66,.28)*(glow+ray*.55)*g*(1.-c*.55);
 // لمعة الشمس على الخشب
 float sh=smoothstep(1300.,1330.,p.y)*smoothstep(.55,.9,c.r)*step(p.y,1470.)*L*(1.-uQ); c*=1.+sh*.10*sin(uT*2.3+p.y*.07+p.x*.02);
 if(uW<1.){ vec3 flat_=c; float th=uW*1.3963, ct=cos(th), sn=sin(th);
  // ضوه المشربية ينفرش على الخشب
  if(p.y>1262.&&p.y<1500.){ float e=(p.y-1262.)/238.; vec2 w=vec2(470.+(p.x-470.)*(1.-e*.22),1009.-e*330.); float uu=w.x<471.?w.x-50.:892.-w.x; if(uu>0.){ float h=1.-texture2D(F,vec2(uu,w.y)*1.6/T,2.6).a; c+=vec3(1.,.52,.20)*h*.34*shut*shut*(1.-e*.75)*(.35+lum); } }
  for(int i=0;i<2;i++){ float R=float(i); vec2 z=vec2(mix(p.x,942.-p.x,R),p.y); float ax=z.x-470.-2.*R, u=(z.x-50.)/(ct-ax*sn/2383.), dz=u*sn, v=860.+(p.y-860.)*(2383.+dz)/2383.-72.; float aa=1.2/uK;
   float in_=smoothstep(-aa,aa,u)*smoothstep(-aa,aa,421.-u)*smoothstep(-aa,aa,v)*smoothstep(-aa,aa,1110.-v);
   // خيال الضلفة على الإطار
   float sd=(1.-smoothstep(0.,26.,v-1110.))*step(1110.,v)*step(0.,u)*step(u,421.); c*=1.-.45*sd*shut;
   if(in_>0.){ vec2 t=vec2(u,v)*1.6/T; vec4 f=texture2D(F,t); float open_=1.-texture2D(F,t,4.6).a, near=1.-texture2D(F,t,2.8).a;
    vec3 sky=texture2D(A,vec2(mix(200.,745.,p.x/941.),p.y<860.?p.y:860.+(p.y-860.)*.42)/I).rgb; sky=mix(sky*.84+vec3(.06,.025,.0),vec3(.17,.055,.022),smoothstep(.50,.92,uW));
    vec3 wd=mix(dim(f.rgb)*1.25,f.rgb*(vec3(.98,1.04,.90)+vec3(.42,.24,.02)*smoothstep(250.,950.,p.y)),L*.97)*(1.-.12*sin(th)); float hd=1.-smoothstep(34.,48.,length(vec2(u-389.,v-583.))); wd=mix(wd,f.rgb*f.rgb*vec3(1.05,.95,.62)+f.rgb*vec3(.18,.12,.03),hd*smoothstep(.54,.64,f.g/max(f.r,.01))*(1.-L*.6)); wd+=f.rgb*vec3(1.,.55,.26)*(near*.9+open_*.55)*shut*.8;
    vec3 lf=wd+sky*(1.-f.a)*1.12; lf+=vec3(1.,.56,.27)*open_*open_*.34*shut;
    // شق الضوه بين الضلفتين
    lf+=vec3(1.,.70,.40)*exp(-(421.-u)/2.2)*.8*step(uW,.02);
    c=mix(c,lf,in_*(1.-smoothstep(.994,.99995,uW))); } }
  // الورد گدام الضلفة
  vec2 fl=vec2(p.x+756.,p.y-940.); if(p.x<262.&&p.y>941.&&p.y<1238.) c=mix(c,flat_,texture2D(F,fl/T,-1.).r); }
 c*=1.-min(1.,below*2.2)*.85; gl_FragColor=vec4(c,1.); }`;
  function birdPhoto(o={}){
    const S=shell('البلبل','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، الصبح جاي</p><div class="dw-top"><p class="dw-hi">صباح الخير يا عمري</p><p class="dw-msg">دزيتلج وياه صباح الخير،<br>لأن هو يوصل لشباكج قبلي…</p><p class="dw-sr">على البطاقة مكتوب: أحمد وعذراء. أحمد يگول: أني أحبج يا أم حلگ البشة</p></div>'+END('<b class="dw-hb">أحبج عذراء</b>'),o.onClose);
    S.el.classList.add('dw-photo','dw-bird');
    const cv=S.cv, gl=cv.getContext('webgl',{antialias:false}), x2=gl?null:cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), end=S.el.querySelector('.dw-end'), fire=Fire(), petals=Petals(), IW=941, IH=1670;
    const IMG=['d09-bird-0.jpg','d09-map.jpg','d09-bird.webp','d09-leaf.webp'], HINTS=['المسي الشباك','المسي البلبل'], C1=[440,1060], C2=[310,1169], F1=[446,1166], F2=[289,1291], TOP=[572,1003];
    let W,H,K,k,ox,oy,U,tex=[],im=[],stage=0,st=0,L=0,up=0,shift=0,wr=0,sq=0,pa=0,pb=0,p1=0,fold=1,heart=0,last=0,ph=0,lastP=0,feather=null,ha=0,hw=0,hn=0,bl=9,bn=2,skyA=0,win=0,tt=0,w2=0,tc=null,tw=[],sp=null;
    const lift=()=>{ shift=Math.max(0,oy+1300*k-(H-(end.offsetHeight||150)-(parseFloat(getComputedStyle(end).bottom)||26))); };
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; k=Math.max(W/IW,H/IH); ox=(W-IW*k)/2; oy=(H-IH*k)/2; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } lift(); }; size();
    const sy=()=>oy-shift*ease(up), at=(x,y)=>[ox+x*k,sy()+y*k];
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، البلبل بالطريق'; });
    const addTex=i=>{ if(!gl||i===2||!im[i]) return; const t=gl.createTexture(), lf=i===3; gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lf); gl.texImage2D(gl.TEXTURE_2D,0,lf?gl.RGBA:gl.RGB,lf?gl.RGBA:gl.RGB,gl.UNSIGNED_BYTE,im[i]); if(lf){ gl.generateMipmap(gl.TEXTURE_2D); const x=gl.getExtension('EXT_texture_filter_anisotropic'); x&&gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,8); } for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,lf?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); tex[i]=t; };
    const setup=()=>{ if(!gl) return; const g=gl.createProgram(); for(const [t,c] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,BIRD_FS]]){ const q=gl.createShader(t); gl.shaderSource(q,c); gl.compileShader(q); if(!gl.getShaderParameter(q,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(g,q); } gl.linkProgram(g); gl.useProgram(g); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(g,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0); U={}; for(const n of ['A','M','F','uR','uO','uK','uT','uL','uQ','uW']) U[n]=gl.getUniformLocation(g,n); };
    cv.addEventListener('webglcontextlost',e=>e.preventDefault()); cv.addEventListener('webglcontextrestored',()=>{ tex=[]; setup(); im.forEach((_,i)=>addTex(i)); });
    // stage: 0 ينتظر لمسة الشباك، 1 يطير جاي، 2 واگف ينتظر لمسة، 3 يروح، 4 يرجع بالبطاقة، 5 ينزل يمها، 6 تنكتب الأسامي، 7 الختام
    const ready=()=>!!(im[2]&&im[3]), wants=()=>ready()&&(stage===0||stage===2&&st>.9);
    const tell=()=>{ const on=wants(); if(on) hint.textContent=HINTS[stage?1:0]; if(ready()) hint.classList.toggle('off',!on); hand.classList.toggle('on',on); };
    (async()=>{ for(const i of [0,1,3,2]){ const m=await load(IMG[i]); if(!S.el.isConnected) return; if(i===0) setup(); if(i===2){ const q=document.createElement('canvas'); q.width=m.naturalWidth; q.height=m.naturalHeight; q.getContext('2d').drawImage(m,0,0); im[2]=q; } else { im[i]=m; addTex(i); } if(i===3) S.el.classList.add('ok'); if(i===2) tell(); } })();
    const say=s=>{ word.classList.remove('on'); void word.offsetWidth; word.textContent=s; word.classList.add('on'); }, go=n=>{ stage=n; st=0; tell(); };
    const motes=Array.from({length:still?0:34},()=>({x:Math.random()*IW,y:Math.random()*1300,v:6+Math.random()*16,s:.6+Math.random()*1.5,p:Math.random()*6.3})), birds=[[0,0],[-26,13],[-24,-15],[-52,27],[-50,-26]];
    const act=()=>{ if(!wants()) return; try{ navigator.vibrate&&navigator.vibrate(25); }catch(_){} o.onTouch&&o.onTouch(); word.classList.remove('on'); go(stage?3:1); };
    cv.onpointerdown=e=>{ if(!wants()) return; const r=cv.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top; if(stage===2){ const [a,b]=at(440,1060); if(Math.hypot(x-a,(y-b)*.8)>Math.max(62,150*k)){ hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); return; } } act(); };
    cv.onpointerup=()=>{ if(stage>0&&o.onTouch) o.onTouch(); };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); act(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ up=wr=w2=sq=pa=pb=p1=heart=win=L=0; fold=1; feather=null; word.classList.remove('on'); S.el.classList.remove('done'); go(0); };
    const D=(n,dx=0,dy=0)=>{ const r=BR[n]; fx.drawImage(im[2],r[0],r[1],r[2],r[3],r[4]+dx,r[5]+dy,r[2],r[3]); };
    const bez=(P,u)=>{ const v=1-u, f=i=>v*v*v*P[0][i]+3*v*v*u*P[1][i]+3*v*u*u*P[2][i]+u*u*u*P[3][i]; return [f(0),f(1)]; };
    const wing=(m,ph,f,al)=>{ const a=2*Math.PI*ph, an=lerp(.12+.92*Math.sin(a),-1.15,f), r=BR.W, w=.50*(1-f*.72); fx.save(); fx.translate(440+m*35,1026+f*34); fx.scale(m,1); fx.rotate(-an); fx.scale(w,w*(.80+.20*Math.cos(a))); fx.globalAlpha*=al; fx.drawImage(im[2],r[0],r[1],r[2],r[3],-10,-112,r[2],r[3]); fx.restore(); };
    const wings=(f,al=1)=>{ const vis=f<1?al*Math.min(1,(1-f)*3):0; if(vis<=0) return; for(const m of [-1,1]) for(const [j,a] of [[.034,.20],[.017,.40],[0,.97]]) wing(m,ph-j*(1-f),f,a*vis); };
    const lids=(E,r)=>{ if(bl<.16){ const c=1-Math.abs(bl/.08-1); fx.fillStyle='#17110e'; for(const [x,y] of E){ fx.beginPath(); fx.ellipse(x,y,r*1.12,r*1.15*c,0,0,7); fx.fill(); } } };
    // البلبل بالجو: جناحات ترفرف ورا الجسم
    const fly=(x,y,s,tilt,legs)=>{ fx.save(); fx.translate(x,y); fx.rotate(tilt); fx.scale(s,s); fx.translate(-440,-1060); wings(0); if(legs){ fx.strokeStyle='#4a3a33'; fx.lineWidth=4.5; fx.lineCap='round'; for(const m of [-15,15]){ fx.beginPath(); fx.moveTo(440+m,1120); fx.lineTo(440+m*1.25,1120+legs); fx.stroke(); } } D('F'); fx.save(); fx.translate(431,1020); fx.rotate(-tilt*.7); fx.translate(-431,-1020); D('H1'); lids([[416,996.6],[446,995.8]],4.8); fx.restore(); fx.restore(); };
    // البلبل واگف: يتنفس ويميل راسه ويرمش
    const perch=(two,t)=>{ const F=two?F2:F1, N=two?[300,1123]:[431,1020], br=still?0:Math.sin(t*2.5)*.007, sx=1+sq*.10, sy_=1-sq*.13+br; fx.save(); fx.translate(F[0],F[1]); fx.scale(sx,sy_); fx.translate(-F[0],-F[1]); if(fold<1){ fx.save(); if(two){ fx.translate(C2[0],C2[1]); fx.scale(1.16,1.16); fx.translate(-440,-1060); } wings(fold); fx.restore(); } D(two?'D2':'D1'); fx.translate(N[0],N[1]); fx.rotate(ha); fx.translate(-N[0]+ha*14,-N[1]); D(two?'H2':'H1'); lids(two?[[281.3,1089.8],[315.7,1090.3]]:[[416,996.6],[446,995.8]],two?5.2:4.8); fx.restore(); };
    // البطاقة: فارغة أول، والأسامي تنكتب من اليمين لليسار
    const oc=document.createElement('canvas'); oc.width=502; oc.height=306; const oxc=oc.getContext('2d');
    const LN=['أحمد يگول: أني أحبج','يا أم حلگ البشة'], LY=[195,248]; try{ document.fonts.load('700 47px "Aref Ruqaa"',LN.join(' ')).catch(()=>{}); }catch(_){}
    const mk=()=>{ tc=LN.map((s,i)=>{ const c=document.createElement('canvas'); c.width=1004; c.height=170; const q=c.getContext('2d'); q.scale(2,2); q.font='700 47px "Aref Ruqaa",Amiri,serif'; q.direction='rtl'; q.textAlign='center'; tw[i]=q.measureText(s).width; q.fillStyle='rgba(255,240,210,.5)'; q.fillText(s,251.8,56); q.fillStyle='#2c140a'; q.fillText(s,251,55); return c; }); };
    const line=r=>{ sp=null; if(w2<=0) return; let d=w2*(tw[0]+tw[1]); for(const i of [0,1]){ const q=clamp(d/tw[i]); d-=tw[i]; if(q<=0) break; const b=251+tw[i]/2+8, e=b-(tw[i]+16)*q; fx.drawImage(tc[i],e*2,0,(b-e)*2,170,r[4]+e,r[5]+LY[i]-55,b-e,85); if(q<1) sp=[r[4]+e,r[5]+LY[i]-10]; } };
    const card=(x,y,s,a)=>{ const r=BR.CB; fx.save(); fx.translate(x,y); fx.rotate(a); fx.scale(s,s); fx.translate(-TOP[0],-TOP[1]); D(wr>=1?'CN':'CB'); if(wr>0){ const n=BR.CN; if(wr<1){ const e=lerp(414,86,wr); oxc.globalCompositeOperation='copy'; oxc.drawImage(im[2],n[0],n[1],n[2],n[3],0,0,502,306); oxc.globalCompositeOperation='destination-in'; const g=oxc.createLinearGradient(e-9,0,e+9,0); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'#000'); oxc.fillStyle=g; oxc.fillRect(0,0,502,306); fx.drawImage(oc,r[4],r[5]); }
      const b=heart>0?Math.max(0,Math.sin(Math.min(1,heart*2.2)*Math.PI))*.26+(heart>1&&!still?Math.pow(Math.max(0,Math.sin(heart*3.6)),8)*.07:0):0; if(b>.004){ const hx=r[4]+266, hy=r[5]+98; fx.save(); fx.translate(hx,hy); fx.scale(.8+b*.8,.8+b*.8); fx.beginPath(); fx.moveTo(0,35); fx.bezierCurveTo(-16,20,-36,8,-36,-12); fx.bezierCurveTo(-36,-36,-8,-38,0,-20); fx.bezierCurveTo(8,-38,36,-36,36,-12); fx.bezierCurveTo(36,8,16,20,0,35); fx.clip(); fx.drawImage(im[2],n[0]+234,n[1]+66,64,64,-40,-40,80,80); fx.restore(); } line(r); } fx.restore(); };
    const patch=(n,a)=>{ if(a>0){ fx.globalAlpha=a; D(n); fx.globalAlpha=1; } };
    const spark=(x,y,r,a)=>{ const g=fx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,'rgba(255,250,225,'+a+')'); g.addColorStop(.25,'rgba(255,205,110,'+a*.7+')'); g.addColorStop(1,'rgba(255,170,60,0)'); fx.fillStyle=g; fx.fillRect(x-r,y-r,r*2,r*2); };
    S.run((t,dt)=>{ if(!im[1]||!im[3]) return; const fast=still?6:1; st+=dt*fast; ph+=dt*(stage===4?6.6:7.6);
      if(stage===1){ const w=clamp(st/2.3); win=w<.5?4*w*w*w:1-Math.pow(2-2*w,3)/2; } else if(stage>1) win=1; L+=((stage?clamp(win*1.25):0)-L)*Math.min(1,dt*3.2*fast); tt+=dt*(stage?1:0); bl+=dt; if((bn-=dt)<0){ bn=1.8+Math.random()*3; bl=0; }
      sq*=Math.pow(.0009,dt); if((hn-=dt)<0){ hn=1.1+Math.random()*1.9; hw=still?0:stage===6?.13+Math.random()*.06:[-.17,-.09,0,.08,.16][Math.random()*5|0]; } ha+=(hw-ha)*Math.min(1,dt*9);
      if(gl){ if(!U||gl.isContextLost()) return; gl.viewport(0,0,cv.width,cv.height); [['A',0],['M',1],['F',3]].forEach(([n,i])=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,tex[i]||tex[0]); gl.uniform1i(U[n],i); }); gl.uniform1f(U.uW,win); gl.uniform2f(U.uR,cv.width,cv.height); gl.uniform2f(U.uO,ox*K,sy()*K); gl.uniform1f(U.uK,k*K); gl.uniform1f(U.uT,still?0:tt%900); gl.uniform1f(U.uL,L); gl.uniform1f(U.uQ,pa); gl.drawArrays(gl.TRIANGLES,0,3); }
      else { x2.setTransform(K,0,0,K,0,0); x2.fillStyle='#2a0f08'; x2.fillRect(0,0,W,H); x2.drawImage(im[0],ox,sy(),IW*k,IH*k); x2.fillStyle='rgba(16,10,50,'+(1-L)*.6+')'; x2.fillRect(0,0,W,H); }
      fx.setTransform(1,0,0,1,0,0); fx.clearRect(0,0,fcv.width,fcv.height); if(!im[2]) return; const img=()=>fx.setTransform(K*k,0,0,K*k,K*ox,K*sy()); img();
      // طيور بعيدة تعبر السما وذرات ضوه
      skyA+=((stage===2||stage>5?1:0)-skyA)*Math.min(1,dt*2); if(!still&&skyA>.02){ const u=(t*.022)%1, bx=lerp(120,860,u), by=690-u*130, a=clamp(Math.min(u,1-u)*9)*skyA*.75; fx.save(); fx.beginPath(); fx.rect(176,80,608,800); fx.clip(); fx.strokeStyle='rgba(70,28,52,'+a+')'; fx.lineWidth=2.1; fx.lineCap='round'; birds.forEach(([x,y],i)=>{ const f=Math.sin(t*5.2+i*1.3)*4.2, X=bx+x*1.25, Y=by+y+Math.sin(t*.8+i)*3; fx.beginPath(); fx.moveTo(X-9,Y-f); fx.quadraticCurveTo(X-3,Y-2,X,Y+1); fx.quadraticCurveTo(X+3,Y-2,X+9,Y-f); fx.stroke(); }); fx.restore(); }
      fx.globalCompositeOperation='lighter'; for(const q of motes){ q.y-=q.v*dt; q.x+=Math.sin(t*.5+q.p)*9*dt; if(q.y<90){ q.y=1290; q.x=Math.random()*IW; } fx.fillStyle='rgba(255,214,140,'+(.16+.34*Math.abs(Math.sin(t*.9+q.p)))*L+')'; fx.beginPath(); fx.arc(q.x,q.y,q.s*1.5,0,7); fx.fill(); } fx.globalCompositeOperation='source-over';
      if(stage===1&&st>1.75){ const T=2.5, u=clamp((st-1.75)/T), v=1-Math.pow(1-u,1.5), [x,y]=bez([[668,640],[300,430],[640,930],[440,1034]],v), s=Math.exp(lerp(Math.log(.05),0,v)); fold=0; fly(x,y+Math.sin(ph*6.283)*-9*s,s,Math.sin(v*5.2)*.24*(1-v),0); p1=0; if(u>=1){ sq=1; go(2); say('عندي أمانة إلج من أحمد…'); } }
      else if(stage===2){ const was=st-dt*fast; fold=Math.min(1,fold+dt*3.6*fast); p1=Math.min(1,p1+dt*9*fast); patch('P1',p1); perch(false,t); if(was<=.9&&st>.9) tell(); }
      else if(stage===3){ if(st<.17){ patch('P1',1); sq=st/.17*.8; perch(false,t); } else { const u=clamp((st-.17)/.8), v=u*u*(1.6-.6*u); fold=0; patch('P1',clamp(1-u*6)); if(!feather&&!still&&u>.7) feather={x:500,y:640,l:0}; const [x,y]=bez([[440,1050],[415,930],[520,560],[640,-330]],v); if(u<1) fly(x,y,lerp(1,1.8,v),lerp(0,.3,u),0); if(st>1.5) go(4); } }
      if(stage===4){ const u=clamp(st/2.7), v=1-Math.pow(1-u,1.9), [x,y]=bez([[800,-520],[250,-60],[720,520],[572,1003]],v), cs=lerp(.5,1,v), a=Math.sin(st*4.6)*.13*(1-v)+(1-v)*.06; fold=0; const bs=lerp(.95,1.16,v), up_=Math.sin(ph*6.283)*-7*(1-v*.5); pa=clamp((v-.965)/.035)*.9; patch('PA',pa); card(x,y+up_*(1-v),cs,a); fly(x+Math.sin(a)*-6,y+up_-70*bs,bs,a*.55,14); if(u>=1){ go(5); sq=.5; pa=1; const [X,Y]=at(572,1290); fire.burst(X,Y,26,.7); } }
      else if(stage>=5){ pa=1; if(stage>5){ fx.save(); fx.setTransform(K,0,0,K,0,0); petals.draw(fx,dt,H); fx.restore(); fx.globalAlpha=1; img(); } patch('PA',1); card(TOP[0],TOP[1],1,0);
        if(stage===5){ const u=clamp(st/1.05), v=ease(u), [x,y]=bez([[572,922],[520,770],[330,880],[C2[0],C2[1]-22]],v); fold=0; if(u<1) fly(x,y+Math.sin(ph*6.283)*-7*(1-v),1.16,-Math.sin(v*3.14)*.26,14*(1-v)); else { sq=1; go(6); hw=.14; hn=1.6; } }
        if(stage>=6){ fold=Math.min(1,fold+dt*3.6*fast); pb=Math.min(1,pb+dt*8*fast); patch('PB',pb); perch(true,t); } }
      if(stage===6&&st>.55){ const w0=wr; wr=Math.min(1,wr+dt*fast/4.4); const e=lerp(414,86,wr); if(!still&&wr<1){ const i=clamp(e/10,0,PEN.length-1.01), j=i|0, py=lerp(PEN[j],PEN[j+1],i-j)+Math.sin(t*17)*16; fx.globalCompositeOperation='lighter'; spark(BR.CB[4]+e,BR.CB[5]+py,30,.85); fx.globalCompositeOperation='source-over'; }
        const hp=(414-239)/328; if(w0<hp&&wr>=hp){ heart=.001; const [X,Y]=at(592,1092); fire.burst(X,Y,30,.62); } if(wr>=1){ if(!tc) mk(); w2=Math.min(1,(w2||-.09)+dt*fast/6); if(sp&&!still){ fx.globalCompositeOperation='lighter'; spark(sp[0],sp[1]+Math.sin(t*17)*12,28,.85); fx.globalCompositeOperation='source-over'; } } if(w2>=1){ const [X,Y]=at(572,1130); fire.burst(X,Y,90,1.05*Math.min(1,W/390),true); petals.add(W/2,-20,still?0:9,W*1.6,false); go(7); } }
      if(heart>0) heart+=dt; if(stage===7){ if(st>.5) up=Math.min(1,up+dt/1.4); if(st>.7&&!S.el.classList.contains('done')){ lift(); S.el.classList.add('done'); } if(!still&&t-lastP>1.3){ lastP=t; petals.add(Math.random()*W,-20,1,W*.6,false); } }
      if(feather){ const q=feather; q.l+=dt; q.y+=(62+22*Math.sin(q.l*3))*dt; const X=q.x+Math.sin(q.l*2.3)*46, a=clamp((4.2-q.l)*1.5); if(q.l>4.2) feather=null; else { fx.save(); fx.translate(X,q.y); fx.rotate(.9+Math.cos(q.l*2.3)*.75); fx.globalAlpha=a; const g=fx.createLinearGradient(0,-26,0,26); g.addColorStop(0,'#5c4330'); g.addColorStop(.7,'#a98863'); g.addColorStop(1,'#efe2cf'); fx.fillStyle=g; fx.beginPath(); fx.moveTo(0,-26); fx.bezierCurveTo(11,-14,9,12,0,24); fx.bezierCurveTo(-7,12,-8,-14,0,-26); fx.fill(); fx.strokeStyle='rgba(255,240,215,.7)'; fx.lineWidth=1.1; fx.beginPath(); fx.moveTo(0,-24); fx.lineTo(0,31); fx.stroke(); fx.restore(); } }
      fx.setTransform(K,0,0,K,0,0);
      if(wants()){ const [x,y]=stage?at(446,1090):at(471,668); hand.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'; const u=(t%1.5)/1.5; if(!still) for(const v of [u-.3,u-.48]) if(v>0&&v<.52){ const a=1-v/.52; fx.lineWidth=3; fx.strokeStyle='rgba(255,226,150,'+a+')'; fx.beginPath(); fx.arc(x,y,8+(1-a)*34,0,7); fx.stroke(); } }
      if(stage<6) petals.draw(fx,dt,H); fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); const e=gl&&gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== مربع 9: الخزنة. مسدودة ← لمسة القفل ← الرمز ← الباب يفتر وينفتح ← الرسالة تطلع من الظرف ========== */
  const SAFE_FS=`precision highp float; uniform sampler2D A,B,M; uniform vec2 uR,uO; uniform float uK,uW,uL,uN,uV,uC;
const vec2 I=vec2(941.,1672.),C=vec2(463.,799.),E=vec2(470.,800.); const float XH=789.,WD=642.,DS=2600.,Y0=304.,Y1=1288.;
vec3 leaf(vec2 q){ vec3 c=texture2D(A,q/I).rgb; vec2 r=q-C; float l=length(r); if(l<93.){ float s=sin(uN),k=cos(uN); vec3 g=texture2D(A,(C+mat2(k,-s,s,k)*r)/I).rgb; c=mix(c,g,smoothstep(93.,90.5,l)*smoothstep(40.,44.,l)); } return c; }
float U(float sx,float s,float c){ return (XH-E.x-sx)*DS/(c*DS-sx*s); }
void main(){ vec2 q=gl_FragCoord.xy; q.y=uR.y-q.y; vec2 p=(q-uO)/uK, uv=clamp(p/I,.001,.999); float px=1./uK;
 float inn=smoothstep(147.-px,147.+px,p.x)*smoothstep(789.+px,789.-px,p.x)*smoothstep(Y0-px,Y0+px,p.y)*smoothstep(Y1+px,Y1-px,p.y);
 vec3 a=texture2D(A,uv).rgb, b=texture2D(B,uv).rgb; vec2 mp=texture2D(M,uv).rg;
 float th=uW*1.92, s=sin(th), c=cos(th), sx=p.x-E.x, hx=XH-E.x, xe=E.x+(hx-WD*c)*DS/(DS-WD*s);
 vec3 fr=mix(a,b,uL), it=b*(.62+.38*uL); it*=1.-.55*exp(-max(xe-p.x,0.)/60.)*(1.-uL)*step(p.x,xe);
 vec3 col=mix(fr,it,inn);
 // سمك الباب: حافته الذهبية من ينفتح
 float qd=s*DS+sx*c, qq=((hx-WD*c)*DS-sx*(DS-WD*s))/qd; if(qd>0.&&qq>0.&&qq<44.&&uW<.8){ float v=E.y+(p.y-E.y)*(DS-WD*s+qq*c)/DS; if(v>Y0&&v<Y1){ vec3 g=texture2D(A,vec2(127.+qq*.5,v)/I).rgb; col=g*(.75+.9*uL)+vec3(.10,.045,.012); } }
 // وجه الباب
 float u=U(sx,s,c), dn=c*DS-sx*s, f=abs(U(sx+px,s,c)-u); float v=E.y+(p.y-E.y)*(DS-u*s)/DS;
 if(u>-f&&u<WD+f&&DS-u*s>0.&&v>Y0-px&&v<Y1+px){ float al=smoothstep(-f,f*.5,u)*smoothstep(WD+f,WD-f*.5,u)*smoothstep(Y0-px,Y0+px,v)*smoothstep(Y1+px,Y1-px,v); if(uW<.0005) al=inn; vec3 g=vec3(0.); float m=0.; bool bk=dn<0.;
  for(int i=0;i<4;i++){ float w=clamp(u+(float(i)-1.5)*.25*f,0.,WD); if(bk&&w>214.) w=428.-w; vec2 z=vec2(XH-w,v); g+=bk?texture2D(A,clamp(z/I,.001,.999)).rgb:leaf(z); m+=texture2D(M,z/I).g; } g*=.25; m*=.25;
  if(bk) g=g*vec3(1.25,.95,.75)*(.55+.55*uL); else { float sw=exp(-pow((u/WD-(1.2-1.75*uW))*5.,2.))*smoothstep(0.,.08,uW); g=g*mix(1.,.5,s*s)+vec3(1.,.72,.34)*m*sw*.6; }
  col=mix(col,g,al); }
 // المفصلات ثابتة بمكانها
 col=mix(col,a*(1.+.35*uL),smoothstep(.35,.75,mp.r)*smoothstep(.0,.02,uW));
 // الضوه يطلع من الشگ أول ما يتحرك الباب
 float dd=max(max(147.-p.x,p.x-xe),0.), gm=smoothstep(0.,.05,uW)*(1.-.62*smoothstep(.08,.26,uW))*(1.-smoothstep(.26,.62,uW)), vm=smoothstep(Y0-60.,Y0+90.,p.y)*smoothstep(Y1+60.,Y1-90.,p.y); col+=vec3(1.,.50,.17)*(exp(-dd/30.)*.5+exp(-dd/130.)*.16)*gm*vm;
 col*=mix(1.-.80*uC,1.,smoothstep(uR.y*.02,uR.y*.17,q.y)); col*=1.-uV*.80*smoothstep(uR.y*.70,uR.y*.90,q.y);
 gl_FragColor=vec4(col,1.); }`;
  function safePhoto(o={}){
    const D=o.d||{}, S=shell(o.name||'الخزنة','<canvas class="dw-fx" aria-hidden="true"></canvas><div class="dw-cap"><small>'+(o.day||'')+'</small><b>'+(o.name||'الخزنة')+'</b></div>'+HAND+'<p class="dw-hint" aria-live="polite">لحظة، نجهّز الخزنة</p><div class="dw-pad" inert><p aria-live="polite">'+(D.hint||'')+'</p><div class="dw-code"><span></span><span></span><span></span><span></span></div><div class="dw-keys">'+[1,2,3,4,5,6,7,8,9,'x',0,'ok'].map(k=>'<button type="button" data-k="'+k+'"'+(k==='x'?' class="d" aria-label="امسحي رقم"><svg viewBox="0 0 28 20" aria-hidden="true"><path d="M9 2h15a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9L2 10zM13 7l6 6M19 7l-6 6"/></svg>':k==='ok'?' class="d" aria-label="افتحي"><svg viewBox="0 0 28 20" aria-hidden="true"><path d="M5 10.500l6 6L23 4"/></svg>':'>'+k)+'</button>').join('')+'</div></div><div class="dw-letter">'+(D.letter||'')+'<b>أحمد ♥ عذراء</b></div>'+END(D.line||''),o.onClose);
    S.el.classList.add('dw-photo','dw-safe');
    const cv=S.cv, gl=cv.getContext('webgl',{antialias:false}), x2=gl?null:cv.getContext('2d'), Q=q=>S.el.querySelector(q), fcv=Q('.dw-fx'), fx=fcv.getContext('2d'), hint=Q('.dw-hint'), hand=Q('.dw-hand'), end=Q('.dw-end'), pad=Q('.dw-pad'), say=pad.querySelector('p'), box=[...pad.querySelectorAll('.dw-code span')], let_=Q('.dw-letter'), fire=Fire();
    const IMG=['d09-safe-a.jpg','d09-safe-b.jpg','d09-safe-m.jpg'], NAME=['A','B','M'], IW=941, IH=1672, KX=463, KY=799, dust=Array.from({length:still?0:34},()=>({x:260+Math.random()*420,y:390+Math.random()*430,p:Math.random()*6.3,s:.4+Math.random()*.9,r:.7+Math.random()*1.3}));
    let W,H,K,U,tex=[],im=[],cam,cA,c0,c1,c2,stage=0,v='',rot=0,rotT=0,z=0,ok=0,win=0,shown=false,lock=0;
    const safe=()=>parseFloat(getComputedStyle(Q('.dw-x')).top)||14;
    const at=(k,y)=>({k,x:(W-IW*k)/2,y:clamp(y,H-IH*k,0)});
    const aim=()=>{ const cv0=Math.max(W/IW,H/IH), t=safe(), r=end.getBoundingClientRect(), e=H-end.offsetHeight-(H-r.bottom), pt=H-pad.offsetHeight-(parseFloat(getComputedStyle(pad).bottom)||18);
      cA=at(cv0,0); const k0=Math.max(cv0,Math.min(cv0*1.13,W/690)); c0=at(k0,(t+62+pt)/2-KY*k0); c1=at(cv0,0); const k2=Math.max(cv0,Math.min(W/700,(e-t-26)/955)); c2=at(k2,Math.min(t+12-290*k2,e-14-1240*k2));
      const lw=Math.min(W*.86,600*k2*1.02); let_.style.setProperty('--lw',lw.toFixed(1)+'px'); let_.style.left=(c2.x+470*k2)+'px'; let_.style.top=(c2.y+566*k2)+'px'; let_.style.setProperty('--dx',(86*k2).toFixed(1)+'px'); let_.style.setProperty('--dy',(470*k2).toFixed(1)+'px'); };
    const size=()=>{ K=Math.min(devicePixelRatio||1,2.5); W=cv.clientWidth; H=cv.clientHeight; for(const q of [cv,fcv]){ q.width=Math.round(W*K); q.height=Math.round(H*K); } aim(); }; size();
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، الخزنة بالطريق'; });
    const addTex=i=>{ if(!gl||!im[i]) return; const t=gl.createTexture(); gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,i===2?gl.NONE:gl.BROWSER_DEFAULT_WEBGL); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im[i]); for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); tex[i]=t; };
    const setup=()=>{ if(!gl) return; const g=gl.createProgram(); for(const [t,c] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,SAFE_FS]]){ const q=gl.createShader(t); gl.shaderSource(q,c); gl.compileShader(q); if(!gl.getShaderParameter(q,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(g,q); } gl.linkProgram(g); gl.useProgram(g); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(g,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0); U={}; for(const n of [...NAME,'uR','uO','uK','uW','uL','uN','uV','uC']) U[n]=gl.getUniformLocation(g,n); };
    cv.addEventListener('webglcontextlost',e=>e.preventDefault()); cv.addEventListener('webglcontextrestored',()=>{ tex=[]; setup(); im.forEach((_,i)=>addTex(i)); });
    /* الأصوات: ضغطة الزر، والغلط، والصح. تتحمل وية الصور وتشتغل بس باللمس */
    const SND={key1:0,key2:0,key3:0,wrong:0,right:0}, raw={}; let ac, kn=0;
    for(const n in SND) fetch(SRC('d09-'+n+'.mp3')).then(r=>r.ok?r.arrayBuffer():null).then(b=>{ raw[n]=b; dec(n); }).catch(()=>{});
    const dec=n=>{ if(!ac||!raw[n]||SND[n]) return; const b=raw[n]; raw[n]=null; try{ const p=ac.decodeAudioData(b,q=>{ SND[n]=q; },()=>{}); p&&p.catch&&p.catch(()=>{}); }catch(_){} };
    const wake=()=>{ try{ if(!ac){ if(navigator.audioSession) try{ navigator.audioSession.type='playback'; }catch(_){} ac=new (window.AudioContext||window.webkitAudioContext)(); for(const n in SND) dec(n); } if(ac.state!=='running') ac.resume(); }catch(_){} };
    S.el.addEventListener('pointerdown',wake,true); S.el.addEventListener('pointerup',wake,true); S.el.addEventListener('keydown',wake,true);
    const snd=(n,g)=>{ if(ac&&SND[n]) try{ const s=ac.createBufferSource(), q=ac.createGain(); s.buffer=SND[n]; q.gain.value=g; s.connect(q).connect(ac.destination); s.start(); (S.log=S.log||[]).push(n); return; }catch(_){} const f={wrong:220,right:880}[n]||620; S.ch.note(f,0,.1,n==='right'?1.4:.25); };
    const ready=()=>im.length>2;
    const tell=()=>{ const on=ready()&&!stage; if(on) hint.textContent='المسي القفل'; hint.classList.toggle('off',!on); hand.classList.toggle('on',on); };
    const padOn=on=>{ pad.classList.toggle('on',on); pad.inert=!on; };
    const show=()=>box.forEach((s,i)=>{ s.textContent=v[i]||''; s.classList.toggle('f',!!v[i]); });
    (async()=>{ for(let i=0;i<3;i++){ const m=await load(IMG[i]); if(!S.el.isConnected) return; if(i===0) setup(); im[i]=m; addTex(i); if(i===0) S.el.classList.add('ok'); if(i===2) tell(); } })();
    const begin=()=>{ stage=1; rotT+=.7; snd('key1',.8); try{ navigator.vibrate&&navigator.vibrate(20); }catch(_){} tell(); padOn(true); };
    const press=k=>{ if(stage!==1||lock) return; pad.classList.remove('bad');
      if(k==='x'){ v=v.slice(0,-1); show(); snd('key2',.55); rotT-=.35; return; }
      if(k==='ok'){ if(v===String(D.code)) return open(); snd('wrong',.95); void pad.offsetWidth; pad.classList.add('bad'); rotT-=.7; say.textContent=v.length<4?'كملي الأربع أرقام':'غلط… فكري بيه شوية 😉'; try{ navigator.vibrate&&navigator.vibrate([40,60,70]); }catch(_){} if(v.length>=4){ lock=1; setTimeout(()=>{ lock=0; v=''; show(); },650); } return; }
      if(v.length<4){ if(!v) say.textContent=D.hint||''; v+=k; show(); rotT+=.63; snd('key'+(1+kn++%3),.75); } };
    const open=()=>{ stage=2; ok=performance.now()/1000; rotT+=Math.PI*4; say.textContent='انفتحت… 💛'; pad.classList.add('good'); snd('right',.9); try{ navigator.vibrate&&navigator.vibrate([25,60,25]); }catch(_){} o.onTouch&&o.onTouch(); };
    pad.querySelectorAll('button').forEach(b=>{ b.onpointerdown=e=>{ e.preventDefault(); wake(); b.classList.add('p'); press(b.dataset.k); }; b.onpointerup=b.onpointerleave=b.onpointercancel=()=>b.classList.remove('p'); b.onclick=e=>{ if(e.detail===0) press(b.dataset.k); }; });
    cv.onpointerdown=e=>{ if(!ready()||stage) return; const r=cv.getBoundingClientRect(), x=(e.clientX-r.left-cam.x)/cam.k-KX, y=(e.clientY-r.top-cam.y)/cam.k-KY; if(Math.hypot(x,y)<93+34/cam.k) begin(); else { hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); } };
    S.el.addEventListener('keydown',e=>{ if(e.target!==S.el) return; if(!stage&&ready()&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); begin(); } else if(stage===1){ if(/^[0-9]$/.test(e.key)) press(e.key); else if(e.key==='Backspace') press('x'); else if(e.key==='Enter') press('ok'); } });
    Q('.dw-close').onclick=S.close;
    Q('.dw-again').onclick=()=>{ stage=0; v=''; ok=win=z=0; rot=rotT=0; shown=false; lock=0; show(); say.textContent=D.hint||''; pad.classList.remove('good','bad'); padOn(false); let_.classList.remove('on'); S.el.classList.remove('done','lit'); tell(); };
    const mix=(a,b,e)=>({k:a.k+(b.k-a.k)*e,x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e}), sm=(a,b,x)=>ease(clamp((x-a)/(b-a)));
    S.run((t,dt)=>{ if(!im[0]) return; const q=stage>1?t-ok:0;
      z+=((stage?1:0)-z)*Math.min(1,dt*3.6); const spin=stage>1?Math.PI*4:0; rot+=(rotT-spin-rot)*Math.min(1,dt*11); const N=rot+spin*sm(.05,1.32,q);
      if(stage>1&&q>.35) padOn(false);
      win=stage>1?(still?sm(1.3,1.7,q):Math.pow(clamp((q-1.4)/2.9),1.25)):0; const we=still?win:ease(win), lt=sm(.10,.80,we);
      cam=mix(cA,c0,ease(clamp(z))); if(q>.3) cam=mix(cam,c1,sm(.3,1.7,q)); if(q>2.5) cam=mix(cam,c2,sm(2.5,5.2,q));
      if(q>1.3) S.el.classList.add('lit');
      if(q>4.4&&!shown){ shown=true; aim(); let_.classList.add('on'); fire.burst(c2.x+556*c2.k,c2.y+1010*c2.k,70,.85*Math.min(1,W/390),true); }
      if(q>5.2) S.el.classList.add('done');
      const V=sm(4.4,5.8,q);
      if(gl){ if(!U||gl.isContextLost()) return; gl.viewport(0,0,cv.width,cv.height); NAME.forEach((n,i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,tex[i]||tex[0]); gl.uniform1i(U[n],i); }); gl.uniform2f(U.uR,cv.width,cv.height); gl.uniform2f(U.uO,cam.x*K,cam.y*K); gl.uniform1f(U.uK,cam.k*K); gl.uniform1f(U.uW,we); gl.uniform1f(U.uL,lt); gl.uniform1f(U.uN,N); gl.uniform1f(U.uV,V); gl.uniform1f(U.uC,1-sm(1.3,2.2,q)); gl.drawArrays(gl.TRIANGLES,0,3); }
      else { x2.setTransform(K,0,0,K,0,0); const d=[cam.x,cam.y,IW*cam.k,IH*cam.k]; x2.drawImage(im[0],...d); if(we&&im[1]){ x2.globalAlpha=we; x2.drawImage(im[1],...d); x2.globalAlpha=1; } }
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      if(ready()&&!stage){ const x=cam.x+KX*cam.k, y=cam.y+(KY+6)*cam.k; hand.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'; const u=(t%1.5)/1.5; if(!still) for(const w of [u-.3,u-.48]) if(w>0&&w<.52){ const a=1-w/.52; fx.lineWidth=3; fx.strokeStyle='rgba(255,226,150,'+a+')'; fx.beginPath(); fx.arc(x,y,8+(1-a)*40,0,7); fx.stroke(); } }
      // ذرات ذهبية ناعمة بضوه الخزنة
      if(lt>.3){ fx.save(); fx.globalCompositeOperation='lighter'; for(const m of dust){ const x=cam.x+(m.x+Math.sin(t*.35*m.s+m.p)*46)*cam.k, y=cam.y+(390+((m.y-390-t*13*m.s)%430+430)%430)*cam.k, a=(lt-.3)*.75*(.35+.65*Math.max(0,Math.sin(t*1.1*m.s+m.p*2))); fx.fillStyle='rgba(255,205,120,'+a.toFixed(3)+')'; fx.beginPath(); fx.arc(x,y,m.r,0,7); fx.fill(); } fx.restore(); }
      fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); try{ ac&&ac.close(); if(navigator.audioSession) navigator.audioSession.type='auto'; }catch(_){} const e=gl&&gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== فجر 28: فنجان القهوة. قهوة سادة ← كل لمسة تنصب خيط حليب يكتب اسم ← البخار يصعد ويصير قلب ========== */
  const CUP_FS=`precision highp float; uniform sampler2D A,M; uniform vec2 uR,uO; uniform float uK,uT,uP,uS,uG; uniform vec3 uQ[4];
const vec2 I=vec2(941.,1672.),C=vec2(446.,630.8),Z=vec2(864.,692.);
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y); }
float fb(vec2 p){ return n(p)*.55+n(p*2.03+7.1)*.29+n(p*4.1+3.7)*.16; }
void main(){ vec2 p=gl_FragCoord.xy; p.y=uR.y-p.y; p=(p-uO)/uK; float inn=1.-smoothstep(.90,.985,length((p-C)/vec2(266.,228.6)));
 // تموّج سطح القهوة
 vec2 d=vec2(0.); float hl=0.; for(int i=0;i<4;i++){ float g=uQ[i].z; if(g>=0.&&g<3.){ vec2 v=(p-uQ[i].xy)*vec2(1.,1.165); float l=length(v)+.01, f=l-g*120.-4., e=exp(-f*f/700.)*exp(-g*1.7)*smoothstep(0.,.12,g); d+=v/l*sin(f*.2)*e*4.2; hl+=cos(f*.2)*e*dot(v/l,vec2(-.5,-.86)); } }
 vec2 q=p-d*inn; vec3 c=texture2D(A,clamp(q/I,.001,.999)).rgb; c*=1.+hl*.30*inn; c+=vec3(1.,.72,.42)*max(hl,0.)*.05*inn;
 // الحليب: ينكتب ويسمن شوية شوية
 vec2 m=q-vec2(232.,504.); if(m.x>0.&&m.y>0.&&m.x<468.&&m.y<340.){ float a=texture2D(M,m/Z).r, o=texture2D(M,(m+vec2(0.,348.))/Z).r, k=clamp((uP*1.045-o)/.045,0.,1.); a*=smoothstep(0.,1.,k*1.7-(1.-a)*.7); vec3 w=vec3(.955,.845,.735)*(.94+.16*dot(c,vec3(.3,.59,.11)))*(1.+hl*.22); c=mix(c,w,a); }
 // البخار
 float t=clamp((530.-p.y)/430.,0.,1.1), st=0.;
 if(uS>0.){ vec2 s=p-vec2(312.,40.)+(vec2(fb(vec2(p.x*.008,p.y*.010+uT*.26)),fb(vec2(p.x*.009+9.,p.y*.008+uT*.21)))-.5)*vec2(30.,20.)*t*(1.+3.2*(1.-uS)*(1.-uS)); if(s.x>1.&&s.y>1.&&s.x<383.&&s.y<499.){ float v=texture2D(M,(s+vec2(476.,0.))/Z).r; st=v*v*.62*smoothstep(0.,.32,uS*1.5-t-.18*n(p*.03))*(.76+.48*fb(vec2(p.x*.02,p.y*.014+uT*.5))); } }
 if(uG>0.){ float x=456.+(fb(vec2(p.y*.007+uT*.32,uT*.07))-.5)*230.*t, w=exp(-pow((p.x-x)/(26.+92.*t),2.)); vec2 z=vec2(p.x*.020,p.y*.0085+uT*.46); float g=fb(z+fb(z*1.7+uT*.1)*1.1); st+=w*smoothstep(.40,.86,g)*smoothstep(0.,.16,t)*(1.-smoothstep(.55,1.05,t))*uG*.42; }
 c+=st*vec3(1.13,.98,.85)*(1.-c*.35);
 gl_FragColor=vec4(c,1.); }`;
  const CUP_PEN=[[668,548],[669,558],[672,571],[676,586],[678,600],[675,613],[657,595],[653,595],[642,594],[635,594],[628,595],[621,599],[616,610],[609,615],[601,613],[594,612],[587,610],[580,612],[570,615],[563,612],[557,605],[553,603],[549,603],[543,609],[530,629],[521,629],[515,624],[664,523],[659,526],[661,535],[667,536],[667,536],[667,536],[408,572],[403,571],[394,572],[387,582],[389,593],[395,601],[388,604],[366,602],[358,596],[353,597],[343,612],[329,622],[320,614],[315,612],[313,609],[303,619],[283,637],[275,634],[298,541],[297,557],[300,579],[297,598],[291,609],[291,609],[266,577],[260,596],[339,562],[362,552],[463,562],[463,556],[463,550],[463,545],[463,544],[463,548],[463,557],[463,570],[463,582],[463,590],[463,596],[463,602],[463,608],[463,615],[463,622],[463,622],[463,622],[463,622],[463,622],[463,803],[463,796],[463,789],[463,782],[463,775],[463,768],[463,761],[463,754],[463,747],[463,739],[463,732],[463,725],[463,718],[463,711],[463,704],[463,697],[463,690],[463,683],[463,676],[463,676],[463,662]];
  function cupPhoto(o={}){
    const S=shell('فنجان القهوة','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، القهوة جاية</p><div class="dw-top"><p class="dw-hi">صباح الخير يا حبيبتي</p><p class="dw-sr">فنجان قهوة، والحليب يكتب عليه: أحمد وعذراء، وبيناتهن قلب</p></div>'+END('كل صبح يبدي بيج،<br>وما يحلى إلا وياج<b class="dw-hb">أحبج عذراء</b>'),o.onClose);
    S.el.classList.add('dw-photo','dw-cof');
    const cv=S.cv, gl=cv.getContext('webgl',{antialias:false}), x2=gl?null:cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), fire=Fire(), petals=Petals(), IW=941, IH=1672;
    const IMG=['d10-cup.jpg','d10-cup-map.png'], HINTS=['المسي القهوة','المسيها مرة ثانية','آخر لمسة…'], WORDS=['قهوتي سادة…','وإنتِ سكرها…','صباحج سكر'], AT=[[600,592],[345,590],[463,585]], TO=[.30,.60,1], TM=[3.4,3.6,4.6];
    let W,H,K,k,ox,oy,U,tex=[],im=[],stage=0,st=0,P=0,P0=0,sm=0,wg=0,Q=[],lastQ=0,px=600,py=590,fall=0,tail=1,lay=null,lastP=0;
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; k=Math.max(W/IW,H/IH); ox=(W-IW*k)/2; oy=(H-IH*k)/2; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } }; size();
    const at=(x,y)=>[ox+x*k,oy+y*k];
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، القهوة بالطريق'; });
    const addTex=i=>{ if(!gl||!im[i]) return; const t=gl.createTexture(); gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im[i]); for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); tex[i]=t; };
    const setup=()=>{ if(!gl) return; const g=gl.createProgram(); for(const [t,c] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,CUP_FS]]){ const q=gl.createShader(t); gl.shaderSource(q,c); gl.compileShader(q); if(!gl.getShaderParameter(q,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(g,q); } gl.linkProgram(g); gl.useProgram(g); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(g,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0); U={}; for(const n of ['A','M','uR','uO','uK','uT','uP','uS','uG','uQ']) U[n]=gl.getUniformLocation(g,n); };
    cv.addEventListener('webglcontextlost',e=>e.preventDefault()); cv.addEventListener('webglcontextrestored',()=>{ tex=[]; setup(); im.forEach((_,i)=>addTex(i)); });
    // stage: 0 و2 و4 ينتظر لمسة، 1 و3 و5 الحليب ينصب ويكتب، 6 البخار يصير قلب، 7 الختام
    const wants=()=>!!im[1]&&stage<5&&stage%2===0&&(stage===0||st>.5);
    const tell=()=>{ const on=wants(); if(on) hint.textContent=HINTS[stage/2]; if(im[1]) hint.classList.toggle('off',!on); hand.classList.toggle('on',on); };
    (async()=>{ for(let i=0;i<2;i++){ const m=await load(IMG[i]); if(!S.el.isConnected) return; if(i===0) setup(); im[i]=m; addTex(i); if(i===1){ S.el.classList.add('ok'); tell(); } } })();
    const go=n=>{ stage=n; st=0; tell(); }, say=s=>{ word.classList.remove('on'); void word.offsetWidth; word.textContent=s; word.classList.add('on'); };
    const drop=(x,y)=>{ Q.push([x,y,0]); if(Q.length>4) Q.shift(); };
    const act=(x,y)=>{ if(!wants()) return; const i=stage/2; try{ navigator.vibrate&&navigator.vibrate(25); }catch(_){} o.onTouch&&o.onTouch(); drop(x||AT[i][0],y||AT[i][1]); P0=P; fall=0; tail=0; const p=CUP_PEN[Math.round(P*100)+(i?1:0)]; px=p[0]; py=p[1]; say(WORDS[i]); S.el.classList.add('up'); go(stage+1); };
    cv.onpointerdown=e=>{ if(!wants()) return; const r=cv.getBoundingClientRect(), x=(e.clientX-r.left-ox)/k, y=(e.clientY-r.top-oy)/k, R=Math.hypot((x-446)/266,(y-631)/229); if(R>1.35){ hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); return; } R<.85?act(x,y):act(); };
    cv.onpointerup=()=>{ if(stage>0&&o.onTouch) o.onTouch(); };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); act(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ P=sm=wg=fall=0; tail=1; Q=[]; word.classList.remove('on'); S.el.classList.remove('done','up'); go(0); };
    // خيط الحليب: من فوگ الشاشة لحد رأس الكتابة
    const pour=t=>{ if(tail>=1) return; const top=-oy/k-40, L=py-top, a=top+L*tail, b=top+L*fall; if(b-a<4) return; const X=y=>{ const u=(y-top)/L; return px+(1-u)*(1-u)*46+Math.sin(u*7-t*9)*1.5*(1-u)*(1+u); }, w=y=>12.5-5.7*(y-top)/L;
      const lane=(f,o,c)=>{ fx.beginPath(); const n=26; for(let i=0;i<=n;i++){ const y=a+(b-a)*i/n; fx.lineTo(X(y)-w(y)*f+w(y)*o,y); } for(let i=n;i>=0;i--){ const y=a+(b-a)*i/n; fx.lineTo(X(y)+w(y)*f+w(y)*o,y); } fx.closePath(); fx.fillStyle=c; fx.fill(); };
      fx.save(); if(fall<1){ fx.fillStyle='#ecd2b4'; fx.beginPath(); fx.ellipse(X(b),b,w(b)*.62,w(b)*.95,0,0,7); fx.fill(); } lane(.56,0,'#a8744b'); lane(.50,-.02,'#dcb792'); lane(.36,-.07,'#f4dfc6'); lane(.13,-.17,'#fffaf0');
      if(fall>=1&&tail<=0){ const s=1+Math.sin(t*23)*.07; fx.fillStyle='rgba(120,58,20,.35)'; fx.beginPath(); fx.ellipse(px,py+1.5,16*s,10*s,0,0,7); fx.fill(); fx.fillStyle='#f1d8bb'; fx.beginPath(); fx.ellipse(px,py,11.5*s,7*s,0,0,7); fx.fill(); fx.fillStyle='#fff6e8'; fx.beginPath(); fx.ellipse(px-1.5,py-1.2,6*s,3.2*s,0,0,7); fx.fill(); } fx.restore(); };
    // بدون WebGL: نفس الطبقات بالرسم العادي
    const flat=()=>{ if(!lay&&im[1]){ const c=document.createElement('canvas'); c.width=864; c.height=692; const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(im[1],0,0); const cut=(x,y,w,h,r,G,b,sq)=>{ const d=g.getImageData(x,y,w,h), p=d.data; for(let i=0;i<p.length;i+=4){ const v=p[i]; p[i]=r; p[i+1]=G; p[i+2]=b; p[i+3]=sq?v*v/255*.55:v; } const q=document.createElement('canvas'); q.width=w; q.height=h; q.getContext('2d').putImageData(d,0,0); return q; }; lay=[cut(0,0,468,340,240,212,184),cut(476,0,384,500,255,226,200,1)]; }
      x2.setTransform(K,0,0,K,0,0); x2.drawImage(im[0],ox,oy,IW*k,IH*k); if(!lay) return; const B=(x,y,w,h)=>{ if(w>0&&h>0){ const [X,Y]=at(232+x,504+y); x2.drawImage(lay[0],x,y,w,h,X,Y,w*k,h*k); } }; const a=clamp(P/.3), b=clamp((P-.3)/.3), c=clamp((P-.6)/.16), d=clamp((P-.76)/.24); B(468-192*a,0,192*a,148); B(188-188*b,0,188*b,148); B(188,0,88,132*c); B(0,336-188*d,468,188*d); if(sm>0){ const [X,Y]=at(312,40); x2.globalAlpha=sm; x2.drawImage(lay[1],X,Y,384*k,500*k); x2.globalAlpha=1; } };
    S.run((t,dt)=>{ if(!im[0]) return; const fast=still?5:1; const was=st; st+=dt*fast;
      if(stage<5&&stage%2===0&&was<=.5&&st>.5) tell();
      for(const q of Q) q[2]+=dt; wg+=((stage===0?0:stage<6?1:stage===6?.35:.22)-wg)*Math.min(1,dt*.9*fast);
      if(stage<6&&stage%2){ const i=(stage-1)/2; if(fall<1){ fall=Math.min(1,fall+dt*fast/.34); if(fall>=1) drop(px,py); } else if(P<TO[i]){ let v=(TO[i]-P0)/TM[i]; if(i===2) v=P<.76?.16/1.9:.24/2.9; P=Math.min(TO[i],P+v*dt*fast); const n=CUP_PEN[Math.min(100,Math.max(0,Math.round(P*100-1.2)))], f=Math.min(1,dt*16*fast); px+=(n[0]-px)*f; py+=(n[1]-py)*f; if(t-lastQ>.42){ lastQ=t; drop(px,py); } } else { tail=Math.min(1,tail+dt*fast/.26); if(tail>=1) go(stage===5?6:stage+1); } }
      if(stage===6){ sm=Math.min(1,sm+dt*fast/4.2); if(sm>=1){ const [x,y]=at(500,250); fire.burst(x,y,90,1.05*Math.min(1,W/390),true); petals.add(W/2,-20,still?0:6,W*1.6,false); go(7); } }
      if(stage===7&&st>.6&&!S.el.classList.contains('done')) S.el.classList.add('done');
      if(gl){ if(!U||gl.isContextLost()) return; gl.viewport(0,0,cv.width,cv.height); ['A','M'].forEach((n,i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,tex[i]||tex[0]); gl.uniform1i(U[n],i); }); gl.uniform2f(U.uR,cv.width,cv.height); gl.uniform2f(U.uO,ox*K,oy*K); gl.uniform1f(U.uK,k*K); gl.uniform1f(U.uT,still?0:t%900); gl.uniform1f(U.uP,im[1]?P:0); gl.uniform1f(U.uS,im[1]?sm:0); gl.uniform1f(U.uG,still?0:wg); const q=new Float32Array(12).fill(-1); Q.forEach((v,i)=>q.set(still?[0,0,-1]:v,i*3)); gl.uniform3fv(U.uQ,q); gl.drawArrays(gl.TRIANGLES,0,3); }
      else flat();
      fx.setTransform(1,0,0,1,0,0); fx.clearRect(0,0,fcv.width,fcv.height); fx.setTransform(K*k,0,0,K*k,K*ox,K*oy); if(!still) pour(t);
      fx.setTransform(K,0,0,K,0,0);
      if(wants()){ const [x,y]=at(...AT[stage/2]); hand.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'; const u=(t%1.5)/1.5; if(!still) for(const v of [u-.3,u-.48]) if(v>0&&v<.52){ const a=1-v/.52; fx.lineWidth=3; fx.strokeStyle='rgba(255,236,190,'+a+')'; fx.beginPath(); fx.arc(x,y,8+(1-a)*34,0,7); fx.stroke(); } }
      if(stage===7&&!still&&t-lastP>1.5){ lastP=t; petals.add(Math.random()*W,-20,1,W*.6,false); }
      petals.draw(fx,dt,H); fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); const e=gl&&gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== مربع 10: سما النجوم. تلمس النجوم وحدة وحدة (أو تسحب إصبعها) ← خيط ذهب يكتب أحمد، القلب، عذراء ========== */
  const STAR_FS=`precision highp float; uniform sampler2D A,G,M; uniform vec2 uR,uO; uniform float uK,uT,uP,uW,uE,uB,uS;
const vec2 I=vec2(941.,1671.);
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y); }
void main(){ vec2 p=gl_FragCoord.xy; p.y=uR.y-p.y; p=(p-uO)/uK; vec3 c=texture2D(A,clamp(p/I,.001,.999)).rgb;
 // النجوم ترمش، ودرب التبانة يتنفس
 if(uW>0.&&p.y<1240.){ vec3 b=(texture2D(A,(p+vec2(6.,2.))/I).rgb+texture2D(A,(p+vec2(-6.,-2.))/I).rgb+texture2D(A,(p+vec2(-2.,6.))/I).rgb+texture2D(A,(p+vec2(2.,-6.))/I).rgb)*.25, e=max(c-b,0.); vec2 q=floor(p/11.); float r=h(q), w=sin(uT*(1.2+3.6*r)+h(q+7.)*6.283); c+=e*(.55+1.05*w)*uW*(1.+uE);
  float s=1.-smoothstep(700.,1150.,p.y), f=n(p*.0065+vec2(uT*.05,-uT*.03))*.6+n(p*.017-vec2(uT*.04,0.))*.4; c+=c*vec3(.85,.62,1.05)*f*s*uW*(.45+.5*uE); }
 // خيط الذهب
 vec2 m=(p-vec2(479.,745.))/uS+vec2(403.,155.); if(uP>0.&&m.x>0.&&m.y>0.&&m.x<800.&&m.y<300.){ m/=vec2(800.,300.); vec3 g=texture2D(G,m).rgb; float o=texture2D(M,m).r, k=smoothstep(0.,1.,clamp((uP*1.03-o)/.026,0.,1.)), d=(uP-o)/.03, a=exp(-d*d)*step(uP,.999)*uB;
  c+=g*k*(1.+.16*sin(uT*2.6+p.x*.045+p.y*.07)*uW+a*1.1+uE*(.22+.2*sin(uT*2.1))); c+=vec3(1.,.62,.22)*g.r*g.r*uE*k*.25; }
 // لمعة الذهب بمي دجلة
 if(uE>0.&&p.y>1555.){ float r=pow(n(vec2(p.x*.035,p.y*.22-uT*1.3)),3.)*exp(-pow((p.x-470.)/330.,2.)); c+=vec3(1.,.66,.26)*r*uE*smoothstep(1555.,1590.,p.y)*.75; }
 gl_FragColor=vec4(c,1.); }`;
  const STAR_PEN=[[823,698],[823,702],[823,710],[824,716],[823,725],[823,735],[823,742],[824,752],[824,760],[825,768],[825,777],[824,785],[822,796],[822,801],[822,805],[822,693],[820,656],[816,661],[816,672],[816,676],[799,694],[729,751],[730,750],[733,747],[738,746],[745,746],[751,746],[755,747],[761,749],[769,754],[772,759],[774,764],[775,766],[778,767],[780,768],[779,770],[768,774],[745,782],[732,786],[728,787],[722,789],[718,791],[714,792],[709,792],[704,789],[698,788],[695,789],[692,790],[689,789],[685,784],[680,781],[675,782],[670,783],[666,784],[661,787],[655,792],[651,795],[647,795],[643,795],[638,793],[634,788],[628,780],[625,779],[622,779],[619,778],[617,775],[617,770],[616,765],[614,762],[608,767],[597,784],[584,802],[577,806],[572,805],[569,803],[564,794],[506,750],[485,735],[486,729],[491,722],[495,719],[498,717],[505,715],[511,714],[517,715],[522,716],[526,716],[531,717],[535,721],[539,729],[541,737],[540,745],[539,752],[537,757],[533,763],[530,767],[527,771],[522,776],[519,780],[516,783],[513,787],[508,792],[503,796],[501,799],[497,803],[492,807],[488,811],[486,816],[485,820],[485,824],[484,828],[484,832],[401,775],[378,757],[369,750],[365,748],[362,747],[358,746],[354,747],[348,750],[344,754],[340,759],[338,765],[338,769],[337,772],[338,777],[341,780],[345,785],[349,788],[349,791],[350,793],[347,794],[343,793],[344,791],[348,788],[345,784],[326,783],[303,784],[297,784],[295,782],[293,780],[291,776],[287,777],[280,786],[270,800],[261,808],[258,808],[255,804],[277,744],[291,717],[291,719],[269,737],[241,760],[241,765],[242,773],[240,786],[236,794],[231,799],[223,807],[216,812],[209,817],[201,822],[193,826],[184,829],[176,832],[173,828],[185,768],[204,704],[205,707],[205,713],[205,721],[204,731],[204,739],[204,748],[205,757],[204,765],[204,773],[203,780],[202,788],[199,795],[187,783],[167,757],[164,756],[161,755],[157,754],[153,755],[148,758],[144,763],[142,768],[140,771],[140,775],[141,779],[145,783],[150,787],[153,790],[154,791],[154,791],[150,792],[144,796],[133,801],[122,807]];
  function starPhoto(o={}){
    const S=shell('سما النجوم','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، النجوم جاية</p><div class="dw-top"><p class="dw-hi">مساء الخير يا حبيبتي</p><p class="dw-sr">سما بغداد بالليل، والنجوم ترسم: أحمد وعذراء، وبيناتهن قلب</p></div>'+END('السما بيها ألف نجمة،<br>وعيوني ما تشوف غيرج<b class="dw-hb">أحبج عذراء</b>'),o.onClose);
    S.el.classList.add('dw-photo','dw-star');
    const cv=S.cv, gl=cv.getContext('webgl',{antialias:false}), x2=gl?null:cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), fire=Fire(), IW=941, IH=1671;
    const IMG=['d10-stars.jpg','d10-stars-glow.jpg','d10-stars-map.png'];
    // النجوم اللي تنلمس (بداية كل حرف) وحد الرسم بعد كل وحدة
    const AT=[[823,700],[752,744],[684,764],[622,744],[480,735],[363,747],[299,746],[241,760],[206,706],[163,754]], TO=[.10,.21,.29,.38,.56,.66,.755,.83,.90,1];
    const SAY={3:'كل ليلة أسولف للنجوم عنج…',4:'وكل نجمة تغار منج…',9:'لأن إنتِ أحلى منهن'};
    let W,H,K,k,ox,oy,L=0,z=1,U,tex=[],im=[],g=0,P=0,pr=[0,0],E=0,B=0,wake=0,st=0,fin=0,down=false,D=[],T=[],nextT=0,rain=0,lay=null,layP=-1;
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; L=cv.offsetLeft; k=Math.max(W/IW,H/IH); z=Math.min(1,W/k*.85/752); ox=clamp(W/2-479*k,W-IW*k,0); oy=(H-IH*k)/2; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } S.el.style.setProperty('--ny',(oy+(745+139*z)*k).toFixed(1)+'px'); }; size();
    const at=(x,y)=>[ox+(479+(x-479)*z)*k,oy+(745+(y-745)*z)*k];
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، النجوم بالطريق'; });
    const addTex=i=>{ if(!gl||!im[i]) return; const t=gl.createTexture(), f=i===2?gl.NEAREST:gl.LINEAR; gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im[i]); for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); tex[i]=t; };
    const NM=['A','G','M'];
    const setup=()=>{ if(!gl) return; const q=gl.createProgram(); for(const [t,c] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,STAR_FS]]){ const s=gl.createShader(t); gl.shaderSource(s,c); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(q,s); } gl.linkProgram(q); gl.useProgram(q); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(q,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0); U={}; for(const n of [...NM,'uR','uO','uK','uT','uP','uW','uE','uB','uS']) U[n]=gl.getUniformLocation(q,n); };
    cv.addEventListener('webglcontextlost',e=>e.preventDefault()); cv.addEventListener('webglcontextrestored',()=>{ tex=[]; setup(); im.forEach((_,i)=>addTex(i)); });
    // النجمة الجاية تنلمس من يقرب الخيط يوصلها
    const wants=()=>!!im[2]&&g<AT.length&&(g===0||P>TO[g-1]-.035);
    const tell=()=>{ if(!im[2]) return; const on=wants(); hand.classList.toggle('on',on); hint.textContent=g?'كملي النجوم':'المسي النجمة'; hint.classList.toggle('off',g>=AT.length); };
    (async()=>{ for(let i=0;i<3;i++){ const m=await load(IMG[i]); if(!S.el.isConnected) return; if(i===0) setup(); im[i]=m; addTex(i); if(i===2){ S.el.classList.add('ok'); tell(); } } })();
    const say=s=>{ word.classList.remove('on'); void word.offsetWidth; word.textContent=s; word.classList.add('on'); };
    const dust=(x,y,n,v)=>{ if(!still) for(let i=0;i<n;i++){ const a=Math.random()*6.283, s=v*(.25+Math.random()); D.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:0,m:.5+Math.random()*.9,r:.6+Math.random()*1.5}); } };
    const meteor=(x,y,s=1)=>{ if(still||T.length>14) return; const a=2.45+Math.random()*.35; T.push({x,y,vx:Math.cos(a)*W*1.25*s,vy:Math.sin(a)*W*1.25*s,l:0,m:.75+Math.random()*.45}); };
    const act=()=>{ if(!wants()) return; try{ navigator.vibrate&&navigator.vibrate(18); }catch(_){} o.onTouch&&o.onTouch(); const [x,y]=at(...AT[g]); dust(x,y,22,90); if(!g) S.el.classList.add('up'); g++; st=0; tell(); };
    const near=e=>{ const r=cv.getBoundingClientRect(), [x,y]=at(...AT[g]); return Math.hypot(e.clientX-r.left-x,e.clientY-r.top-y); };
    cv.onpointerdown=e=>{ down=true; try{ cv.setPointerCapture(e.pointerId); }catch(_){} if(S.el.classList.contains('done')){ const r=cv.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top; if(y<H*.72){ dust(x,y,16,80); meteor(x,y,.8); } return; } if(!wants()) return; if(near(e)<Math.max(46,74*k)) act(); else { hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); } };
    cv.onpointermove=e=>{ if(down&&g>0&&wants()&&near(e)<Math.max(30,46*k)) act(); };
    cv.onpointerup=cv.onpointercancel=()=>{ down=false; if(g>0&&o.onTouch) o.onTouch(); };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); act(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ g=P=E=B=wake=fin=rain=0; D=[]; T=[]; nextT=0; pr=[0,0]; word.classList.remove('on'); S.el.classList.remove('done','up'); tell(); };
    // نجمة رباعية الشعاع
    const star=(x,y,r,a)=>{ fx.save(); fx.globalCompositeOperation='lighter'; fx.globalAlpha=a; let q=fx.createRadialGradient(x,y,0,x,y,r*1.5); q.addColorStop(0,'rgba(255,250,230,1)'); q.addColorStop(.18,'rgba(255,214,120,.8)'); q.addColorStop(.5,'rgba(255,150,40,.22)'); q.addColorStop(1,'rgba(255,130,20,0)'); fx.fillStyle=q; fx.beginPath(); fx.arc(x,y,r*1.5,0,7); fx.fill(); fx.fillStyle='rgba(255,236,180,.95)'; for(const [w,h] of [[r*2.5,r*.13],[r*.13,r*2.5]]){ fx.beginPath(); fx.moveTo(x-w,y); fx.quadraticCurveTo(x,y,x,y-h); fx.quadraticCurveTo(x,y,x+w,y); fx.quadraticCurveTo(x,y,x,y+h); fx.quadraticCurveTo(x,y,x-w,y); fx.fill(); } fx.restore(); };
    // بدون WebGL: نفس الطبقات بالرسم العادي
    const flat=()=>{ x2.setTransform(K,0,0,K,0,0); x2.globalCompositeOperation='source-over'; x2.drawImage(im[0],ox,oy,IW*k,IH*k); if(!im[2]||P<=0) return; if(!lay){ const rd=m=>{ const c=document.createElement('canvas'); c.width=800; c.height=300; const q=c.getContext('2d',{willReadFrequently:true}); q.drawImage(m,0,0); return q.getImageData(0,0,800,300).data; }; const c=document.createElement('canvas'); c.width=800; c.height=300; lay={c,q:c.getContext('2d'),g:rd(im[1]),o:rd(im[2]),d:new ImageData(800,300)}; } if(layP!==P){ layP=P; const d=lay.d.data; for(let i=0;i<d.length;i+=4){ const v=clamp((P*1.03-lay.o[i]/255)/.026); d[i]=lay.g[i]; d[i+1]=lay.g[i+1]; d[i+2]=lay.g[i+2]; d[i+3]=v*255; } lay.q.putImageData(lay.d,0,0); } const [X,Y]=at(76,590); x2.globalCompositeOperation='lighter'; x2.drawImage(lay.c,X,Y,800*k*z,300*k*z); };
    S.run((t,dt)=>{ if(!im[0]) return; const fast=still?5:1; st+=dt*fast; wake+=((g?1:0)-wake)*Math.min(1,dt*1.1*fast);
      const goal=g?TO[g-1]:0, was=P, w0=wants(); if(P<goal){ P=Math.min(goal,P+dt*fast*(g===5?.135:.118)); B=1; } else B=Math.max(0,B-dt*3);
      if(!w0&&wants()) tell();
      for(const i in SAY) if(was<TO[i]&&P>=TO[i]) say(SAY[i]);
      if(g===AT.length&&P>=1){ fin+=dt*fast; E=Math.min(1,E+dt*fast/1.6); if(!rain){ rain=1; const [x,y]=at(480,745); fire.burst(x,y,110,1.15*Math.min(1,W/390),true); for(let i=0;i<9&&!still;i++) setTimeout(()=>{ if(S.el.isConnected&&rain) meteor(W*(.3+Math.random()*.9),H*(Math.random()*.22-.03),.8+Math.random()*.5); },250+i*260); } if(fin>3.4&&!S.el.classList.contains('done')) S.el.classList.add('done'); }
      if(gl){ if(!U||gl.isContextLost()) return; gl.viewport(0,0,cv.width,cv.height); NM.forEach((n,i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,tex[i]||tex[0]); gl.uniform1i(U[n],i); }); gl.uniform2f(U.uR,cv.width,cv.height); gl.uniform2f(U.uO,ox*K,oy*K); gl.uniform1f(U.uK,k*K); gl.uniform1f(U.uT,still?0:t%900); gl.uniform1f(U.uP,im[2]?P:0); gl.uniform1f(U.uW,still?0:wake); gl.uniform1f(U.uE,E); gl.uniform1f(U.uB,B); gl.uniform1f(U.uS,z); gl.drawArrays(gl.TRIANGLES,0,3); }
      else flat();
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      if(im[2]) for(let i=g;i<AT.length;i++){ const [x,y]=at(...AT[i]), on=i===g&&wants(); star(x,y,on?11+(still?0:Math.sin(t*4.2)*1.6):5.2,on?1:.62); }
      // رأس الخيط: مذنّب صغير ينثر ذهب
      if(P>0&&B>0&&P<goal){ const q=STAR_PEN[Math.min(200,Math.round(P*200))], [x,y]=at(q[0],q[1]); star(x,y,9,B); if(!still){ dust(x,y,2,30); if(g===5) { const [x3]=at(960-q[0],0); star(x3,y,9,B); dust(x3,y,2,30); } } }
      if(wants()){ const [x,y]=at(...AT[g]); hand.style.transform='translate('+(L+x).toFixed(1)+'px,'+(y+3).toFixed(1)+'px)'; const u=(t%1.5)/1.5; if(!still) for(const v of [u-.3,u-.48]) if(v>0&&v<.52){ const a=1-v/.52; fx.lineWidth=2.6; fx.strokeStyle='rgba(255,236,190,'+a+')'; fx.beginPath(); fx.arc(x,y,8+(1-a)*32,0,7); fx.stroke(); } }
      if(g&&!still){ nextT-=dt; if(nextT<=0){ meteor(W*(.35+Math.random()*.8),H*(Math.random()*.2),.75+Math.random()*.4); nextT=rain?1.5+Math.random()*1.6:2.8+Math.random()*2.4; } }
      fx.save(); fx.globalCompositeOperation='lighter'; fx.lineCap='round';
      for(let i=T.length;i--;){ const q=T[i]; q.l+=dt; if(q.l>q.m){ T.splice(i,1); continue; } q.x+=q.vx*dt; q.y+=q.vy*dt; const u=q.l/q.m, a=Math.sin(Math.min(1,u*1.05)*3.1416), n=.17, X=q.x-q.vx*n*Math.min(1,q.l/.2), Y=q.y-q.vy*n*Math.min(1,q.l/.2), G=fx.createLinearGradient(q.x,q.y,X,Y); G.addColorStop(0,'rgba(255,250,232,'+a+')'); G.addColorStop(.25,'rgba(255,222,150,'+a*.6+')'); G.addColorStop(1,'rgba(190,150,255,0)'); fx.strokeStyle=G; fx.lineWidth=2.3; fx.beginPath(); fx.moveTo(X,Y); fx.lineTo(q.x,q.y); fx.stroke(); star(q.x,q.y,4,a); }
      for(let i=D.length;i--;){ const q=D[i]; q.l+=dt; if(q.l>q.m){ D.splice(i,1); continue; } const f=Math.pow(.12,dt); q.vx*=f; q.vy=q.vy*f+26*dt; q.x+=q.vx*dt; q.y+=q.vy*dt; const a=1-q.l/q.m; fx.fillStyle='rgba(255,'+(196+a*50|0)+','+(90+a*120|0)+','+a+')'; fx.beginPath(); fx.arc(q.x,q.y,q.r*(.5+a*.6),0,7); fx.fill(); }
      fx.restore(); fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); const e=gl&&gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== فجر 29: صندوق الموسيقى. المفتاح يفتح القفل ← الغطا ينفتح ويبدي الغنا ← الوردة تركص والاسمين ينكتبون ========== */
  const BOX_FS=`precision highp float; varying vec2 q,t; varying float s; uniform sampler2D A,B,M; uniform int m; uniform float uA,uL,uG,uE,uP,uB,uT,uY,uS,uC;
const vec2 I=vec2(942.,1910.),Q=vec2(1760.,1170.);
vec4 at(vec2 p,vec4 r,vec2 o){ if(p.x<r.x+1.||p.y<r.y+1.||p.x>r.x+r.z-1.||p.y>r.y+r.w-1.) return vec4(0.); return texture2D(B,(p-r.xy+o)/Q); }
float rb(vec2 p,vec2 b,float r){ vec2 d=abs(p)-b+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
void main(){ vec4 c;
 if(m==0){ vec3 k=texture2D(A,clamp(q/I,.0005,.9995)).rgb; float w=mix(368.,391.,clamp((q.y-655.)/400.,0.,1.)), i=1.-smoothstep(-10.,3.,rb(q-vec2(471.,857.),vec2(w,204.),64.)); k*=mix(1.,mix(.13,1.,uL),i); vec2 r=(q-vec2(470.,890.))/vec2(330.,200.); k+=vec3(1.,.5,.16)*exp(-dot(r,r))*i*uG*.5; r=(q-vec2(470.,860.))/vec2(640.,620.); k+=k*vec3(1.,.62,.25)*exp(-dot(r,r))*uG*.32; k=mix(k,k*vec3(.46,.24,.3)+vec3(.075,.008,.022),uE*smoothstep(1255.,1600.,q.y)); c=vec4(k,1.); }
 else if(m==6){ vec2 d=q-vec2(470.,1120.); float a=atan(d.x,-d.y), r=length(d), v=.5+.5*sin(a*17.+uT*.35)*sin(a*9.7-uT*.22+1.3); v=mix(v,1.,.35)*smoothstep(1.15,.25,abs(a))*smoothstep(120.,330.,r)*smoothstep(1080.,300.,r)*smoothstep(1062.,980.,q.y); c=vec4(vec3(1.,.72,.36)*v*uA,0.); }
 else if(m==1){ c=texture2D(B,t/Q)*uA; c.rgb*=s; if(uC>0.) c*=smoothstep(uC-2.,uC+2.,q.y); }
 else if(m==5){ c=texture2D(B,t/Q); float o=texture2D(M,(q-vec2(176.,286.))/vec2(608.,158.)).r, k=smoothstep(0.,1.,clamp((uP*1.03-o)/.024,0.,1.)), d=(uP-o)/.03, a=exp(-d*d)*step(uP,.999)*uB, l=smoothstep(.35,.7,c.r); d=(q.x-q.y*.35-1000.+mod(uT*260.,2100.))/46.; c.rgb+=vec3(1.,.72,.3)*(a*l*.8+l*uE*(.10+.55*exp(-d*d))); c*=k; }
 else { vec2 p=q-vec2(0.,uY); float S=sin(uS), C=cos(uS);
  if(m==4){ vec2 e=(p-vec2(465.,1047.))/vec2(163.,91.); float r=length(e); e=vec2(e.x*C-e.y*S,e.x*S+e.y*C); c=texture2D(B,(vec2(1354.,800.)+e*146.)/Q)*smoothstep(1.,.985,r); }
  else if(m==3){ float x=p.x-468., g=smoothstep(34.,96.,abs(x))*(1.-smoothstep(985.,1015.,p.y)); vec2 z=vec2(468.+mix(x,x/C,g),p.y+x/C*S*.545*g); c=at(z,vec4(236.,612.,460.,452.),vec2(736.,650.)); }
  else { float x=p.x-477., y=752.-p.y, R=1./(196.*196.), N=1./(95.*95.), a=.7034*R+.2966*N, h=y*.4568*(N-R), k=(x*x+y*y*.2966)*R+y*y*.7034*N-1., D=max(h*h-a*k,0.); { float w=(sqrt(D)-h)/a, Y=y*.8387+w*.5446, Z=w*.8387-y*.5446, X=x*C-Z*S; Z=x*S+Z*C; c=at(vec2(477.+X,752.-Y*.8387+Z*.5446),vec4(280.,608.,392.,304.),vec2(330.,860.)); } }
  c.rgb*=s*mix(.3,1.,uL); c.rgb+=c.rgb*vec3(1.,.6,.3)*uG*.22; c*=1.-smoothstep(1060.,1062.,q.y); }
 gl_FragColor=c; }`;
  const BOX_PEN=[[758,326],[757,329],[756,333],[755,337],[756,342],[755,348],[755,353],[755,358],[756,364],[756,369],[756,374],[757,380],[756,385],[755,390],[754,394],[753,399],[753,362],[752,309],[750,302],[748,307],[748,313],[750,316],[750,324],[742,352],[735,370],[732,371],[729,372],[726,372],[722,372],[717,371],[714,371],[710,371],[707,370],[703,370],[700,371],[697,371],[694,371],[690,373],[687,375],[684,380],[682,386],[679,390],[676,393],[673,394],[669,394],[664,393],[661,392],[657,390],[653,387],[650,386],[647,386],[644,386],[641,386],[637,386],[633,386],[629,386],[624,387],[619,391],[615,394],[611,395],[608,395],[604,394],[600,390],[598,386],[595,381],[592,379],[590,379],[588,379],[585,379],[583,379],[580,379],[577,381],[573,384],[566,389],[559,392],[551,390],[518,369],[489,348],[486,337],[489,333],[492,330],[497,328],[501,325],[506,324],[511,323],[516,324],[521,326],[525,328],[529,331],[533,335],[536,340],[538,345],[538,350],[538,356],[536,362],[534,366],[532,370],[528,375],[525,379],[521,382],[518,386],[514,389],[510,392],[506,395],[503,399],[499,402],[495,405],[491,409],[488,412],[486,415],[484,418],[476,420],[459,410],[413,378],[389,360],[386,359],[382,357],[379,358],[375,359],[372,360],[369,363],[366,366],[363,369],[362,373],[362,377],[363,380],[365,384],[368,387],[370,390],[370,393],[370,394],[370,395],[367,394],[363,393],[360,391],[357,389],[351,386],[338,383],[330,383],[327,382],[325,382],[322,382],[320,383],[317,385],[313,387],[307,392],[301,395],[297,397],[299,386],[316,343],[321,335],[320,338],[309,350],[287,372],[285,378],[286,383],[287,391],[284,399],[280,404],[275,410],[270,414],[265,418],[259,422],[253,424],[247,426],[241,427],[233,428],[231,416],[241,373],[251,339],[254,334],[253,340],[253,346],[253,352],[254,358],[254,365],[254,371],[254,377],[254,383],[253,389],[252,394],[249,397],[237,386],[222,371],[217,368],[215,368],[211,368],[206,370],[203,372],[199,376],[197,380],[198,384],[199,388],[203,391],[206,394],[209,396],[211,396],[214,396],[216,396],[218,395],[221,393]];
  function boxPhoto(o={}){
    const S=shell('صندوق الموسيقى','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، الصندوق جاي</p><div class="dw-top"><p class="dw-hi">صباح الخير يا حبيبتي</p><p class="dw-sr">صندوق موسيقى بيه وردة حمرا، وجوه الغطا مكتوب: أحمد وعذراء، وبيناتهن قلب</p></div>'+END('ما أريد من الدنيا كلها<br>غير صوتج وضحكتج<b class="dw-hb">أحبج عذراء</b>'),o.onClose);
    S.el.classList.add('dw-photo','dw-box');
    const cv=S.cv, gl=cv.getContext('webgl',{antialias:true}), x2=gl?null:cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), fire=Fire(), IW=942, IH=1910;
    const IMG=['d11-box.jpg','d11-atlas.webp','d11-map.png'];
    // مكان كل قطعة: س، ص، عرض، ارتفاع بالصورة، وبعدها مكانها بصورة القطع
    const R={top:[15,418,905,642,0,0],in:[48,58,840,582,912,0],nm:[176,286,608,158,0,650],kr:[636,1200,306,256,0,816],bl:[280,608,392,304,330,860],gr:[236,612,460,452,736,650],ky:[664,1224,278,206,1204,960],dc:[0,0,300,300,1204,650]};
    const TIP=['المسي المفتاح','افتحي الصندوق','المسي الوردة'], SPOT=[[850,1326],[474,1062],[477,790]];
    let W,H,K,k,ox,oy,L=0,U,V,tex=[],im=[],g=0,st=0,kt=0,ot=0,rt=0,P=0,B=0,E=0,G=0,sw=0,ph=0,drag=0,dragT=0,px0=null,fin=0,rain=0,ticks=0,D=[],N=[],nn=0,heat=0;
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; L=cv.offsetLeft; k=Math.max(W/IW,H/IH); ox=(W-IW*k)/2; oy=(H-IH*k)*.24; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } S.el.style.setProperty('--ny',(oy+1322*k).toFixed(1)+'px'); S.el.style.setProperty('--hy',(oy+1506*k).toFixed(1)+'px'); S.el.style.setProperty('--ty',(oy+296*k).toFixed(1)+'px'); }; size();
    const at=(x,y)=>[ox+x*k,oy+y*k];
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، الصندوق بالطريق'; });
    const addTex=i=>{ if(!gl||!im[i]) return; const n=gl.createTexture(), f=i===2?gl.NEAREST:gl.LINEAR; gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,n); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i===1); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im[i]); for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); tex[i]=n; };
    const setup=()=>{ if(!gl) return; const q=gl.createProgram(); for(const [t,c] of [[gl.VERTEX_SHADER,'attribute vec4 a; attribute float b; uniform vec2 uR,uO; uniform float uK; varying vec2 q,t; varying float s; void main(){ q=a.xy; t=a.zw; s=b; vec2 p=(q*uK+uO)/uR*2.-1.; gl_Position=vec4(p.x,-p.y,0.,1.); }'],[gl.FRAGMENT_SHADER,BOX_FS]]){ const s=gl.createShader(t); gl.shaderSource(s,c); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(q,s); } gl.linkProgram(q); gl.useProgram(q); V=[gl.createBuffer(),gl.createBuffer()]; gl.bindBuffer(gl.ARRAY_BUFFER,V[0]); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,V[1]); const a=gl.getAttribLocation(q,'a'), b=gl.getAttribLocation(q,'b'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,4,gl.FLOAT,false,20,0); gl.enableVertexAttribArray(b); gl.vertexAttribPointer(b,1,gl.FLOAT,false,20,16); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.frontFace(gl.CW); U={}; for(const n of ['A','B','M','m','uR','uO','uK','uA','uL','uG','uE','uP','uB','uT','uY','uS','uC']) U[n]=gl.getUniformLocation(q,n); };
    cv.addEventListener('webglcontextlost',e=>e.preventDefault()); cv.addEventListener('webglcontextrestored',()=>{ tex=[]; setup(); im.forEach((_,i)=>addTex(i)); });

    /* الغطا مجسم حقيقي: وجهه من صورة الصندوق المسدود، وبطنه من صورة المفتوح، ويدور على المفصل */
    const F=3000, CX=471, CY=835, AL=.906, TH=2.19, T0=.33, C1={y:543,z:7.35}, C2={y:632,z:7.57};
    const back=(px,py,c,th,u,v)=>{ const e=th-AL, su=Math.sin(e), cu=Math.cos(e), Yh=(CY-c.y)*c.z/F, r=(CY-py)/F; if(u===null) u=(r*(c.z+v*su)-Yh-v*cu)/(su+r*cu); else v=(r*(c.z-u*cu)-Yh-u*su)/(cu-r*su); return [(px-CX)*(c.z-u*cu+v*su)/F,u,v]; };
    const grid=(nx,ny,f)=>{ const p=[],ix=[]; for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++){ p.push(f(i/nx,j)); if(i<nx&&j<ny){ const a=j*(nx+1)+i, b=a+nx+1; ix.push(a,a+1,b,a+1,b+1,b); } } return {p,ix:new Uint16Array(ix),v:new Float32Array(p.length*5)}; };
    const edge=x=>x<125?888+(x-22)*.485:x>815?938-(x-815)*.69:938;
    const OUT=grid(48,18,(a,j)=>{ const [x0,y0,w,h,X,Y]=R.top, x=x0+a*w, e=edge(x), y=j<=14?y0+(e-y0)*j/14:e+(y0+h-e)*(j-14)/4, top=back(x,Math.min(y,e)+38,C1,0,null,T0), q=j<=14?top:back(x,y+38,C1,0,top[1],null); return [...q,x-x0+X,y-y0+Y,j>14?1:0]; });
    const INN=grid(24,16,(a,j)=>{ const [x0,y0,w,h,X,Y]=R.in, x=x0+a*w, y=y0+h*j/16; return [...back(x,y,C2,TH,null,0),x-x0+X,y-y0+Y,0]; });
    const D1=back(470,976,C1,0,null,T0)[1], D2=back(470,107,C2,TH,null,0)[1];
    const pose=(m,th,inn)=>{ const e=th-AL, su=Math.sin(e), cu=Math.cos(e), h=ease(clamp(th/.75)), y=C1.y+(C2.y-C1.y)*h, z=C1.z+(C2.z-C1.z)*h, Yh=(CY-y)*z/F, a=clamp(th/AL), us=inn?1:1+(D2/D1-1)*ease(a), vs=1-ease(clamp((th-AL)/(TH-AL))), sh=inn?.42+.58*ease(clamp((th-AL)/(TH-AL))):1-.42*a, sw_=1+.18*Math.sin(a*3.1416)-.35*clamp((th-AL)/.8); m.p.forEach((p,i)=>{ const u=p[1]*us, v=p[2]*vs, Z=z-u*cu+v*su, j=i*5; m.v[j]=CX+F*p[0]/Z; m.v[j+1]=CY-F*(Yh+u*su+v*cu)/Z; m.v[j+2]=p[3]; m.v[j+3]=p[4]; m.v[j+4]=p[5]?sw_:sh; }); return m; };
    const QI=new Uint16Array([0,1,2,1,3,2]);
    const quad=(n,dx=0,dy=0,s=1)=>{ const [x,y,w,h,X,Y]=R[n]; return new Float32Array([x+dx,y+dy,X,Y,s, x+w+dx,y+dy,X+w,Y,s, x+dx,y+h+dy,X,Y+h,s, x+w+dx,y+h+dy,X+w,Y+h,s]); };
    const box=(x0,y0,x1,y1,s=1)=>new Float32Array([x0,y0,0,0,s, x1,y0,0,0,s, x0,y1,0,0,s, x1,y1,0,0,s]);
    const put=(m,v,ix=QI,u={})=>{ gl.uniform1i(U.m,m); for(const n in u) gl.uniform1f(U[n],u[n]); gl.bufferData(gl.ARRAY_BUFFER,v,gl.STREAM_DRAW); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STREAM_DRAW); gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0); };
    /* المفتاح: يرتفع، يطير للقفل، يدخل، ويلف */
    const KA=-.49, KP=[685,1395], KR=[-30,36];
    const keyAt=()=>{ const f=ease(clamp((kt-.12)/1.25)), i=ease(clamp((kt-1.4)/.4)), w=ease(clamp((kt-1.95)/.95)), lift=Math.sin(clamp(kt/1.4)*3.1416), a=KA+(1.5708-KA)*ease(clamp((kt-.2)/1.05)), x=KP[0]+KR[0]+(468-KP[0]-KR[0])*f, y=KP[1]+KR[1]+(1158-KP[1]-KR[1])*f-46*lift-58*i, c=Math.cos(w*3.1416), sb=(c<0?-1:1)*Math.max(Math.abs(c),.17); return {x,y,a,sa:(1+.1*lift)*(1-.2*f),sb:(1+.1*lift)*(1-.08*f)*sb,i,w}; };
    const keyQuad=q=>{ const [x,y,w,h,X,Y]=R.ky, ca=Math.cos(KA), sa=Math.sin(KA), da=Math.cos(q.a), db=Math.sin(q.a), v=[]; for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]]){ const lx=x+i*w-KP[0], ly=y+j*h-KP[1], A=(lx*ca+ly*sa)*q.sa, B_=(-lx*sa+ly*ca)*q.sb; v.push(q.x+da*A-db*B_,q.y+db*A+da*B_,X+i*w,Y+j*h,1+.16*q.w*(1-q.w)*4); } return new Float32Array(v); };

    const theta=()=>{ const u=clamp(ot/2.7), e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2; return TH*e+(u>=1?.022*Math.exp(-(ot-2.7)*3.2)*Math.sin((ot-2.7)*11):0); };
    const wants=()=>!!im[2]&&!!im[1]&&(g===0||(g===1&&kt>3)||(g===2&&rt>1.9));
    const tell=()=>{ if(!im[2]) return; const on=wants(); hand.classList.toggle('on',on); if(on) hint.textContent=TIP[g]; hint.classList.toggle('off',!on); };
    (async()=>{ for(let i=0;i<3;i++){ const m=await load(IMG[i]); if(!S.el.isConnected) return; if(i===0) setup(); im[i]=m; addTex(i); if(i===2){ S.el.classList.add('ok'); tell(); } } })();
    const say=s=>{ word.classList.remove('on'); void word.offsetWidth; word.textContent=s; word.classList.toggle('on',!!s); };
    const dust=(x,y,n,v,up=0)=>{ if(!still) for(let i=0;i<n;i++){ const a=Math.random()*6.283, s=v*(.2+Math.random()); D.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-up,l:0,m:.7+Math.random()*1.3,r:.6+Math.random()*1.5}); } };
    const act=()=>{ if(!wants()) return; try{ navigator.vibrate&&navigator.vibrate(18); }catch(_){} const [x,y]=at(...SPOT[g]); dust(x,y,18,80); S.ch.note(g===0?784:g===1?523.3:1046.5,0,.07,.9); if(g===1){ o.onTouch&&o.onTouch(); S.el.classList.add('up'); } g++; tell(); };
    const near=e=>{ const r=cv.getBoundingClientRect(), x=(e.clientX-r.left-ox)/k, y=(e.clientY-r.top-oy)/k, m=34/k; return g===0?Math.hypot(x-800,y-1355)<Math.max(170,m*2):g===1?x>10&&x<930&&y>450&&y<1290:Math.hypot((x-477)/(215+m),(y-800)/(230+m))<1; };
    cv.onpointerdown=e=>{ px0=e.clientX; try{ cv.setPointerCapture(e.pointerId); }catch(_){} if(!wants()) return; if(near(e)) act(); else { hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); } };
    cv.onpointermove=e=>{ if(px0!==null&&g>2){ dragT=clamp(dragT+(e.clientX-px0)*.0045,-.3,.3); px0=e.clientX; } };
    cv.onpointerup=cv.onpointercancel=()=>{ px0=null; dragT=0; if(g>1&&o.onTouch) o.onTouch(); };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); act(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ g=kt=ot=rt=P=B=E=G=sw=ph=drag=dragT=fin=rain=ticks=0; D=[]; N=[]; word.classList.remove('on'); S.el.classList.remove('done','up'); tell(); };
    const star=(x,y,r,a)=>{ fx.save(); fx.globalCompositeOperation='lighter'; fx.globalAlpha=a; const q=fx.createRadialGradient(x,y,0,x,y,r*1.5); q.addColorStop(0,'rgba(255,250,230,1)'); q.addColorStop(.18,'rgba(255,214,120,.8)'); q.addColorStop(.5,'rgba(255,150,40,.22)'); q.addColorStop(1,'rgba(255,130,20,0)'); fx.fillStyle=q; fx.beginPath(); fx.arc(x,y,r*1.5,0,7); fx.fill(); fx.fillStyle='rgba(255,236,180,.95)'; for(const [w,h] of [[r*2.5,r*.13],[r*.13,r*2.5]]){ fx.beginPath(); fx.moveTo(x-w,y); fx.quadraticCurveTo(x,y,x,y-h); fx.quadraticCurveTo(x,y,x+w,y); fx.quadraticCurveTo(x,y,x,y+h); fx.quadraticCurveTo(x,y,x-w,y); fx.fill(); } fx.restore(); };
    // نوتة ذهبية تطلع من الصندوق
    const tune=q=>{ const u=q.l/q.m, yy=(q.y-oy)/k, a=Math.min(1,u*5)*(1-Math.pow(u,3))*(1-.85*ease(clamp((560-yy)/90))), r=q.r; fx.save(); fx.translate(q.x+Math.sin(q.l*1.7+q.p)*14,q.y); fx.rotate(Math.sin(q.l*1.3+q.p)*.28); fx.globalAlpha=a; fx.shadowColor='rgba(70,10,20,.75)'; fx.shadowBlur=5; fx.fillStyle=fx.strokeStyle='#ffdf8e'; fx.lineWidth=r*.24; fx.lineCap='round'; const h=(x,y)=>{ fx.beginPath(); fx.ellipse(x,y,r*.62,r*.44,-.4,0,7); fx.fill(); }; if(q.d){ h(-r*.8,0); h(r*.8,-r*.2); fx.beginPath(); fx.moveTo(-r*.26,-r*.1); fx.lineTo(-r*.26,-r*2); fx.lineTo(r*1.34,-r*2.25); fx.lineTo(r*1.34,-r*.3); fx.stroke(); fx.lineWidth=r*.5; fx.beginPath(); fx.moveTo(-r*.2,-r*1.9); fx.lineTo(r*1.28,-r*2.13); fx.stroke(); } else { h(0,0); fx.beginPath(); fx.moveTo(r*.54,-r*.1); fx.lineTo(r*.54,-r*2.3); fx.quadraticCurveTo(r*.7,-r*1.6,r*1.4,-r*1.3); fx.stroke(); } fx.restore(); };
    // بدون WebGL: نفس القطع بالرسم العادي
    const flat=th=>{ x2.setTransform(K,0,0,K,0,0); x2.drawImage(im[0],ox,oy,IW*k,IH*k); if(!im[1]) return; const d=(n,dx=0,dy=0,a=1)=>{ const [x,y,w,h,X,Y]=R[n], [p,q]=at(x+dx,y+dy); x2.globalAlpha=a; x2.drawImage(im[1],X,Y,w,h,p,q,w*k,h*k); x2.globalAlpha=1; }, u=th/TH; if(u>0){ d('in',0,0,u); d('nm',0,0,P); d('gr',0,0,u); d('bl',0,0,u); } if(u<1) d('top',0,38,1-u); if(kt<=0){ d('kr',...KR); d('ky',...KR); } };
    S.run((t,dt)=>{ if(!im[0]) return; const f=still?4:1, d=dt*f; st+=d; const w0=wants();
      if(g>0) kt+=d; if(g>1) ot+=d; if(g>1&&ot>1.25) rt+=d;
      const th=g>1?theta():0, Lt=ease(clamp((th-.35)/1.5)), rise=1-Math.pow(1-clamp(rt/2.1),3), riseY=230*(1-rise), q=keyAt();
      if(kt>1.95&&kt<3.1){ const n=Math.floor((kt-1.95)/.12); if(n>ticks&&ticks<7){ ticks=n; S.ch.note(1750+(n%2)*260,0,.035,.05); S.ch.note(620,0,.05,.07); } }
      if(kt-d<2.95&&kt>=2.95&&g===1){ const [x,y]=at(468,1124); S.ch.note(392,0,.1,.5); S.ch.note(1174.7,.07,.08,1.4); fire.burst(x,y,34,.5); dust(x,y,26,70); say('قلبي مقفول، وإنتِ مفتاحه'); }
      if(ot-d<1.2&&ot>=1.2){ say('وكل ما ينفتح، يغني اسمج'); }
      G+=((g>1?(ot<2.4?ease(clamp((th-.2)/1.1)):.42):0)-G)*Math.min(1,d*2.4);
      if(g>2){ sw=Math.min(1,sw+d/2.4); ph+=d; if(ph>.7&&P<1){ const was=P; P=Math.min(1,P+d*.135); B=1; if(was<.38&&P>=.38) say('وأحلى وردة بيه… إنتِ'); } else if(P>=1) B=Math.max(0,B-d*3); if(P>=1){ fin+=d; E=Math.min(1,E+d/1.4); if(!rain){ rain=1; const [x,y]=at(481,378); fire.burst(x,y,120,1.05*Math.min(1.2,W/390),true); S.ch.chord(); } if(fin>1.9&&!S.el.classList.contains('done')){ S.el.classList.add('done'); word.classList.remove('on'); } } }
      drag+=(dragT-drag)*Math.min(1,dt*7); const A=still?0:clamp(.27*Math.sin(ph*.95)*ease(sw)+drag,-.42,.42);
      if(!w0&&wants()) tell();
      if(gl){ if(!U||gl.isContextLost()) return; gl.viewport(0,0,cv.width,cv.height); ['A','B','M'].forEach((n,i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,tex[i]||tex[0]); gl.uniform1i(U[n],i); }); gl.uniform2f(U.uR,cv.width,cv.height); gl.uniform2f(U.uO,ox*K,oy*K); gl.uniform1f(U.uK,k*K); gl.uniform1f(U.uT,still?0:t%900); gl.disable(gl.CULL_FACE);
        const hot=im[2]&&heat<4; if(hot){ const w={uA:1,uC:0,uP:.5,uB:1,uL:1,uG:1,uE:1,uY:0,uS:.1}; for(const m of [2,3,4,6]) put(m,box(240,590,714,1064),QI,w); put(5,quad('nm'),QI,w); gl.enable(gl.CULL_FACE); put(1,pose(INN,2,true).v,INN.ix,w); gl.disable(gl.CULL_FACE); }
        put(0,box(-2,-2,IW+2,IH+2),QI,{uL:Lt,uG:G,uE:E,uA:1,uC:0,uP:P,uB:B,uY:riseY,uS:A});
        if(im[2]){ const lid=()=>{ gl.enable(gl.CULL_FACE); if(th>.6) put(1,pose(INN,th,true).v,INN.ix); if(P>0) put(5,quad('nm')); put(1,pose(OUT,th,false).v,OUT.ix); gl.disable(gl.CULL_FACE); }, rose=()=>{ if(g<2) return; put(4,box(290,940,640,1064,1)); put(3,box(226,600,706,1064)); put(2,box(240,590,714,1064)); };
          if(th>AL){ lid(); rose(); } else { rose(); lid(); }
          const ry=ease(clamp((ot-.55)/1.2))*(ot<2.6?1:Math.max(.26,1-(ot-2.6)*.45)); if(g>1&&ry>0&&!still) put(6,box(-2,-2,IW+2,1064),QI,{uA:ry*.34});
          const lf=clamp(1-kt/.55); if(lf>0) put(1,quad('kr',KR[0]+(1-lf)*26,KR[1]+(1-lf)*34),QI,{uA:lf}); put(1,keyQuad(q),QI,{uA:1,uC:q.i>0?1116:0}); } }
      else flat(th);
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      // شريط ذهب يدور حوالي الوردة
      if(g>2&&!still){ const n=54; for(let i=0;i<n;i++){ const u=i/n, a=u*9.4+ph*.85, R_=292-70*u, X=470+Math.cos(a)*R_, Y=985-u*330+Math.sin(a)*(74-20*u), b=Math.sin(a)<0; if(b&&Math.hypot((X-477)/205,(Y-755)/150)<1) continue; const [x,y]=at(X,Y), v=ease(sw)*(b?.4:1)*(.45+.55*Math.sin(t*3.1+i*2.4)**2); fx.globalAlpha=v; fx.fillStyle=i%7===0?'#fff3cf':'#ffc861'; fx.beginPath(); fx.arc(x,y,i%7===0?2:1.15,0,7); fx.fill(); if(i%7===0) star(x,y,4.2,v*.8); } fx.globalAlpha=1; }
      if(im[2]&&heat<4){ heat++; for(const r of [9,4.2]) star(W*.5,H*.4,r,.006); star(-12.5,H*.4,9,1); star(.5,.5,.8,1); tune({x:W*.5,y:H*.4,l:.01,m:9,r:7,p:0,d:1}); tune({x:W*.5,y:H*.4,l:.01,m:9,r:7,p:0}); }
      if(P>0&&P<1&&B>0){ const p=BOX_PEN[Math.min(200,Math.round(P*200))], [x,y]=at(p[0],p[1]); star(x,y,9,B); dust(x,y,2,26); }
      if(wants()){ const [x,y]=at(...SPOT[g]); hand.style.transform='translate('+(L+x).toFixed(1)+'px,'+(y+3).toFixed(1)+'px)'; const u=(t%1.5)/1.5; if(!still) for(const v of [u-.3,u-.48]) if(v>0&&v<.52){ const a=1-v/.52; fx.lineWidth=2.6; fx.strokeStyle='rgba(255,240,200,'+a+')'; fx.beginPath(); fx.arc(x,y,8+(1-a)*32,0,7); fx.stroke(); } }
      if(g>1&&ot>1.6&&!still){ nn-=dt; if(nn<=0){ nn=.75+Math.random()*.7; const [x,y]=at(300+Math.random()*340,900); N.push({x,y,vy:-(34+Math.random()*22),l:0,m:4.6+Math.random()*1.6,r:6.5+Math.random()*3.5,p:Math.random()*6,d:Math.random()<.45}); dust(x,y,3,14,26); } }
      for(let i=N.length;i--;){ const n=N[i]; n.l+=dt; if(n.l>n.m){ N.splice(i,1); continue; } n.y+=n.vy*dt; tune(n); }
      fx.save(); fx.globalCompositeOperation='lighter';
      for(let i=D.length;i--;){ const p=D[i]; p.l+=dt; if(p.l>p.m){ D.splice(i,1); continue; } const v=Math.pow(.16,dt); p.vx*=v; p.vy=p.vy*v+16*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; const a=1-p.l/p.m; fx.fillStyle='rgba(255,'+(196+a*50|0)+','+(90+a*120|0)+','+a+')'; fx.beginPath(); fx.arc(p.x,p.y,p.r*(.5+a*.6),0,7); fx.fill(); }
      fx.restore(); fire.draw(fx,dt);
    },size);
    new MutationObserver((m,ob)=>{ if(!S.el.isConnected){ ob.disconnect(); const e=gl&&gl.getExtension('WEBGL_lose_context'); e&&e.loseContext(); } }).observe(document.body,{childList:true});
    return S;
  }
  /* ========== مربع الكرة الزجاجية: تحرك إصبعها على الكرة ← الثلج والذهب يدورون ويا إيدها، الفانوس يضوي، والاسمين ينحفرون على اللوحة ========== */
  // الاسمين محفورين بالمعدن: حرف غامق وتحته حافة فاتحة
  function Engrave(w,h,fs,max){ const c=document.createElement('canvas'), z=fs/86; c.width=w*2; c.height=h*2; const q=c.getContext('2d'); q.scale(2,2); q.direction='rtl'; q.textAlign='center'; q.textBaseline='middle'; q.font='700 '+fs+'px "Aref Ruqaa",Amiri,serif';
    const heart=(x,y,s)=>{ q.beginPath(); q.moveTo(x,y+s*.95); q.bezierCurveTo(x-s*1.55,y-s*.05,x-s*.8,y-s*1.2,x,y-s*.38); q.bezierCurveTo(x+s*.8,y-s*1.2,x+s*1.55,y-s*.05,x,y+s*.95); q.fill(); };
    const a='أحمد', b='عذراء', wa=q.measureText(a).width, wb=q.measureText(b).width, hw=40*z, gap=16*z, tot=wa+wb+hw+gap*2, sc=Math.min(1,max/tot);
    const put=(dx,dy,c1,c2)=>{ q.save(); q.translate(w/2+dx*z,h/2+dy*z); q.scale(sc,sc); let x=tot/2; q.fillStyle=c1; q.fillText(a,x-wa/2,-6*z); x-=wa+gap; q.fillStyle=c2; heart(x-hw/2,4*z,hw*.5); x-=hw+gap; q.fillStyle=c1; q.fillText(b,x-wb/2,-6*z); q.restore(); };
    put(1.2,1.9,'rgba(255,240,188,.85)','rgba(255,240,188,.85)'); put(-.7,-1,'rgba(30,16,2,.45)','rgba(30,16,2,.45)'); put(0,0,'rgba(64,36,8,.96)','rgba(128,18,28,.96)'); return c; }
  function globePhoto(o={}){
    const S=shell('الكرة الزجاجية','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، الكرة جاية</p><div class="dw-top"><p class="dw-hi">مساء الخير يا حبيبتي</p><p class="dw-sr">كرة زجاجية بيها أحمد وعذراء يرگصون على جسر. حرّكي إصبعج عليها حتى يدور الثلج</p></div>'+END(''),o.onClose);
    S.el.classList.add('dw-photo','dw-globe');
    const cv=S.cv, x2=cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), fire=Fire();
    const IW=960, IH=1696, CX=480, CY=855, R=425, RI=396, BG='1,1,18', LINES=['هذا آني وإنتِ…','نرگص، والدنيا كلها تدور حوالينا','وإيدي ما تعوف إيدج العمر كله'];
    let W,H,K,k,ox,oy,L=0,im=null,txt=null,on=0,total=0,eng=0,fin=0,E=0,om=0,nrg=0,down=false,lx=0,ly=0,lt=0,said=0,age=0,D=[];
    const Q=[]; for(let i=0;i<(still?0:340);i++) Q.push({x:0,y:0,vx:0,vy:0,a:0,on:0,r:.75+Math.random()*1.45,g:Math.random()<.34,ph:Math.random()*6.283,f:150+Math.random()*100,tw:3+Math.random()*6,w:.6+Math.random()*.8});
    const dot=c=>{ const s=document.createElement('canvas'); s.width=s.height=32; const q=s.getContext('2d'), g=q.createRadialGradient(16,16,0,16,16,16); g.addColorStop(0,'rgba('+c+',1)'); g.addColorStop(.3,'rgba('+c+',.6)'); g.addColorStop(1,'rgba('+c+',0)'); q.fillStyle=g; q.fillRect(0,0,32,32); return s; };
    const SW=dot('255,255,255'), SG=dot('255,208,110');
    const at=(x,y)=>[ox+x*k,oy+y*k];
    const paint=()=>{ if(!im) return; x2.setTransform(K,0,0,K,0,0); x2.fillStyle='rgb('+BG+')'; x2.fillRect(0,0,W,H); x2.drawImage(im,ox,oy,IW*k,IH*k); if(oy>0){ const g=x2.createLinearGradient(0,oy,0,oy+130*k); g.addColorStop(0,'rgba('+BG+',1)'); g.addColorStop(1,'rgba('+BG+',0)'); x2.fillStyle=g; x2.fillRect(0,oy-1,W,130*k+1); } };
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; L=cv.offsetLeft; k=W/890; ox=(W-IW*k)/2; oy=H-IH*k; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } paint(); }; size();
    (document.fonts&&document.fonts.load?document.fonts.load('700 86px "Aref Ruqaa"','أحمد عذراء').catch(()=>{}):Promise.resolve()).then(()=>{ txt=Engrave(420,150,86,372); });
    const load=loader(S,()=>{ if(!im) hint.textContent='النت ضعيف، الكرة بالطريق'; });
    const tell=()=>{ hand.classList.toggle('on',!!im&&!on); hint.textContent=on?'':'حرّكي إصبعج على الكرة'; hint.classList.toggle('off',!!on); };
    (async()=>{ const m=await load('d12-globe.jpg'); if(!S.el.isConnected) return; im=m; paint(); S.el.classList.add('ok'); tell(); })();
    const say=s=>{ word.classList.remove('on'); void word.offsetWidth; word.textContent=s; word.classList.add('on'); };
    const lift=(p,vx,vy,all)=>{ if(all){ const a=Math.random()*6.283, d=Math.sqrt(Math.random())*RI; p.x=Math.cos(a)*d; p.y=Math.min(250,Math.sin(a)*d); } p.on=1; p.vx=(Math.random()-.5)*300+vx*.2; p.vy=-(40+Math.random()*300)*(all?.5:1)+vy*.2; };
    // هزة: إحداثيات الشاشة، والحركة بالبكسل
    const kick=(x,y,dx,dy,dt)=>{ const px=(x-ox)/k-CX, py=(y-oy)/k-CY, vx=clamp(dx/k/dt,-2600,2600), vy=clamp(dy/k/dt,-2600,2600), sp=Math.hypot(dx,dy)/k, first=!on;
      if(first){ on=1; S.el.classList.add('up'); tell(); try{ navigator.vibrate&&navigator.vibrate(18); }catch(_){} }
      o.onTouch&&o.onTouch(); total+=sp; nrg=Math.min(1.5,nrg+sp*.0045); om+=(clamp((px*vy-py*vx)/(R*R)*.9,-3,3)-om)*.1;
      for(const p of Q){ if(!p.on){ if(first||Math.random()<sp*.01+.015) lift(p,vx,vy,first||p.a<.02&&Math.random()<.5); continue; } const ex=p.x-px, ey=p.y-py, d=Math.hypot(ex,ey)||1; if(d<230){ const f=1-d/230, j=sp*7*f; p.vx=clamp(p.vx+vx*.06*f+(Math.random()-.5)*j+ex/d*sp*4*f,-900,900); p.vy=clamp(p.vy+vy*.06*f+(Math.random()-.5)*j+ey/d*sp*4*f,-900,900); } } };
    const pos=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
    const inG=(x,y)=>Math.hypot(x-(ox+CX*k),y-(oy+CY*k))<R*k*1.04;
    const tap=(x,y)=>{ const a=Math.random()*6.283; kick(x,y,Math.cos(a)*60*k,-Math.abs(Math.sin(a))*60*k-20*k,.03); total+=150; nrg=Math.min(1.5,nrg+.45); om+=(Math.random()<.5?-1:1)*.7; };
    cv.onpointerdown=e=>{ if(!im) return; const [x,y]=pos(e); if(!inG(x,y)){ if(!on){ hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); } return; } down=true; lx=x; ly=y; lt=e.timeStamp; try{ cv.setPointerCapture(e.pointerId); }catch(_){} tap(x,y); };
    cv.onpointermove=e=>{ if(!down) return; const [x,y]=pos(e), dt=clamp((e.timeStamp-lt)/1000,.008,.05); if(Math.hypot(x-lx,y-ly)<1) return; kick(clamp(x,0,W),clamp(y,0,H),x-lx,y-ly,dt); lx=x; ly=y; lt=e.timeStamp; };
    cv.onpointerup=cv.onpointercancel=()=>{ down=false; };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el&&im){ e.preventDefault(); const [x,y]=at(CX,CY); tap(x,y); total+=400; } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ on=total=eng=fin=om=nrg=said=age=0; D=[]; for(const p of Q) p.on=0; word.classList.remove('on'); S.el.classList.remove('done','up'); tell(); };
    S.run((t,dt)=>{ if(!im) return; const gx=ox+CX*k, gy=oy+CY*k;
      if(on) age+=dt; om*=Math.pow(.7,dt); nrg=Math.max(0,nrg-dt*.45); E+=((on?.5+.5*Math.min(1,nrg*1.4):0)-E)*Math.min(1,dt*2.2);
      if(on&&said<1){ said=1; say(LINES[0]); }
      if(on&&total>1100&&age>2.8&&eng<1){ if(said<2){ said=2; say(LINES[1]); } eng=Math.min(1,eng+dt/(still?1.2:5.2)); if(eng>=1){ said=3; say(LINES[2]); const [x,y]=at(480,700); fire.burst(x,y,90,.85*Math.min(1,W/390),true); } }
      if(eng>=1){ fin+=dt; if(fin>3.4&&!S.el.classList.contains('done')) S.el.classList.add('done'); }
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      if(!on){ hand.style.transform='translate('+(L+gx+(still?0:Math.sin(t*2.3)*150*k)).toFixed(1)+'px,'+(gy+50*k).toFixed(1)+'px)'; return; }
      // ضوه الفانوس ودفا حوالين الراگصين
      fx.save(); fx.beginPath(); fx.arc(gx,gy,(R-8)*k,0,7); fx.clip(); fx.beginPath(); fx.rect(0,0,W,oy+1128*k); fx.clip(); fx.globalCompositeOperation='lighter';
      if(E>.01){ const fl=still?1:.92+.08*Math.sin(t*9)+.05*Math.sin(t*23), [ax,ay]=at(300,708), [bx,by]=at(505,800); let g=fx.createRadialGradient(ax,ay,0,ax,ay,190*k); g.addColorStop(0,'rgba(255,222,150,'+(.6*E*fl).toFixed(3)+')'); g.addColorStop(.22,'rgba(255,176,84,'+(.26*E*fl).toFixed(3)+')'); g.addColorStop(1,'rgba(255,150,60,0)'); fx.fillStyle=g; fx.fillRect(ax-190*k,ay-190*k,380*k,380*k);
        g=fx.createRadialGradient(bx,by,0,bx,by,340*k); g.addColorStop(0,'rgba(255,190,120,'+(.17*E).toFixed(3)+')'); g.addColorStop(1,'rgba(255,170,90,0)'); fx.fillStyle=g; fx.fillRect(bx-340*k,by-340*k,680*k,680*k); }
      const c=Math.min(1,dt*2.4);
      for(const p of Q){ if(!p.on){ if(p.a>0) p.a=Math.max(0,p.a-dt*.8); } else { const a=om*p.w*dt, cs=Math.cos(a), sn=Math.sin(a), X=p.x*cs-p.y*sn; p.y=p.x*sn+p.y*cs; p.x=X; p.vx+=(Math.sin(t*1.3+p.ph+p.y*.011)*17-p.vx)*c; p.vy+=(Math.cos(t*1.1+p.ph*1.7+p.x*.012)*10+(p.g?44:34)-p.vy)*c; p.x+=p.vx*dt; p.y+=p.vy*dt; const d=Math.hypot(p.x,p.y); if(d>RI){ const nx=p.x/d, ny=p.y/d, vn=p.vx*nx+p.vy*ny; p.x=nx*RI*.985; p.y=ny*RI*.985; if(vn>0){ p.vx-=vn*nx*1.6; p.vy-=vn*ny*1.6; } p.vx-=nx*(20+Math.random()*50); p.vy-=ny*(20+Math.random()*50); } if(p.y>p.f&&Math.abs(om)<.3&&nrg<.2) p.on=0; p.a=Math.min(1,p.a+dt*1.8); }
        if(p.a<.02) continue; const tw=p.g?.4+.6*Math.abs(Math.sin(t*p.tw+p.ph)):.78+.22*Math.sin(t*2+p.ph), s=p.r*(p.g?10.5:12)*k; fx.globalAlpha=p.a*tw*(p.g?1:.88); fx.drawImage(p.g?SG:SW,gx+p.x*k-s/2,gy+p.y*k-s/2,s,s); }
      fx.restore();
      // الحفر على اللوحة من اليمين لليسار، وشرارة ذهب براس القلم
      if(eng>0){ if(!txt) txt=Engrave(420,150,86,372); const [X,Y]=at(270,1287), w=420*k, h=150*k, p=ease(eng); fx.drawImage(txt,txt.width*(1-p),0,txt.width*p,txt.height,X+w*(1-p),Y,w*p,h);
        if(eng<1){ const sx=X+w*(1-p), sy=Y+h*(.5+.22*Math.sin(eng*46)); fx.save(); fx.globalCompositeOperation='lighter'; const g=fx.createRadialGradient(sx,sy,0,sx,sy,15); g.addColorStop(0,'rgba(255,252,236,1)'); g.addColorStop(.3,'rgba(255,214,120,.75)'); g.addColorStop(1,'rgba(255,150,40,0)'); fx.fillStyle=g; fx.fillRect(sx-15,sy-15,30,30); fx.restore(); if(!still&&Math.random()<.7){ const a=Math.random()*6.283, v=20+Math.random()*70; D.push({x:sx,y:sy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-25,l:0,m:.35+Math.random()*.5,r:.6+Math.random()*1.1}); } } }
      fx.save(); fx.globalCompositeOperation='lighter'; for(let i=D.length;i--;){ const q=D[i]; q.l+=dt; if(q.l>q.m){ D.splice(i,1); continue; } q.vy+=120*dt; q.x+=q.vx*dt; q.y+=q.vy*dt; const a=1-q.l/q.m; fx.fillStyle='rgba(255,'+(200+a*50|0)+','+(100+a*110|0)+','+a.toFixed(3)+')'; fx.beginPath(); fx.arc(q.x,q.y,q.r,0,7); fx.fill(); } fx.restore();
      fire.draw(fx,dt);
    },size);
    return S;
  }
  /* ========== مربع قفل الحب: تلمس المفتاح فيلف ← تلمس القلب فينحفر أحمد وعذراء ← تذب المفتاح بدجلة فتطلع الفوانيس ========== */
  const LOCK_HEART=[702,745,552,745,551,749,518,764,513,770,505,771,489,783,443,783,420,768,405,768,404,757,387,749,386,745,281,745,267,748,254,755,239,757,238,765,215,775,165,823,140,864,121,911,117,949,114,952,114,982,119,1015,134,1064,138,1091,142,1092,157,1126,185,1173,248,1258,280,1293,280,1304,289,1315,378,1398,429,1436,464,1457,469,1457,548,1407,548,1398,591,1363,646,1308,669,1279,735,1176,779,1117,806,1063,819,1021,825,982,825,945,814,894,799,859,775,823,742,784,707,761,707,753,702,750];
  function lockPhoto(o={}){
    const S=shell('قفل الحب','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، القفل جاي</p><div class="dw-top"><p class="dw-hi">مساء الخير يا حبيبتي</p><p class="dw-sr">قفل ذهب على شكل قلب فوگ دجلة، وبيه مفتاح. المسي المفتاح حتى ينقفل</p></div>'+END(''),o.onClose);
    S.el.classList.add('dw-photo','dw-lock');
    const cv=S.cv, x2=cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), fire=Fire();
    const IW=960, IH=1696, BG='19,33,76', KX=372, KY=1270, PX=486, PY=1292, AN=Math.atan2(-28,50), KEYAT=[412,1332], HEARTAT=[472,985];
    const HINT=['المسي المفتاح','المسي القلب','ذبّي المفتاح بدجلة'], SAY=['قفلت قلبي عليج…','وحفرت اسمج ويا اسمي','والمفتاح بگاع دجلة، ما ينفتح بعد'];
    let W,H,K,k,ox,oy,L=0,im=[],txt=null,g=0,p=0,E=0,fin=0,sweep=-1,nextS=0,nextL=0,D=[],R=[],N=[],heartP=null,goldP=null,busy=false,splash=false;
    const at=(x,y)=>[ox+x*k,oy+y*k];
    const paint=()=>{ if(!im[0]) return; x2.setTransform(K,0,0,K,0,0); x2.fillStyle='rgb('+BG+')'; x2.fillRect(0,0,W,H); x2.drawImage(im[0],ox,oy,IW*k,IH*k); if(oy>0){ const q=x2.createLinearGradient(0,oy,0,oy+70); q.addColorStop(0,'rgba('+BG+',1)'); q.addColorStop(1,'rgba('+BG+',0)'); x2.fillStyle=q; x2.fillRect(0,oy-1,W,71); } };
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; L=cv.offsetLeft; k=Math.max(W/IW,H/IH); ox=clamp(W/2-478*k,W-IW*k,0); const cs=getComputedStyle(word); oy=Math.max(0,Math.min(H*.085,word.offsetTop+parseFloat(cs.fontSize)*1.5+4-212*k)); if(IH*k+oy<H) oy=H-IH*k; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } heartP=new Path2D(); for(let i=0;i<LOCK_HEART.length;i+=2) heartP[i?'lineTo':'moveTo'](ox+LOCK_HEART[i]*k,oy+LOCK_HEART[i+1]*k); heartP.closePath(); goldP=new Path2D(heartP); const [hx,hy]=at(471,1228); goldP.moveTo(ox+441*k,oy+1266*k); goldP.arc(hx,hy,47*k,2.2,.94,false); goldP.lineTo(ox+498*k,oy+1360*k); goldP.quadraticCurveTo(ox+470*k,oy+1386*k,ox+441*k,oy+1360*k); goldP.closePath(); paint(); }; size();
    // حلقة القفل: الفوانيس والمفتاح يمرون وراها
    const ring=()=>{ const X=v=>ox+v*k, Y=v=>oy+v*k; fx.save(); fx.globalCompositeOperation='destination-out'; fx.beginPath(); fx.moveTo(X(241),Y(760)); fx.lineTo(X(241),Y(452)); fx.ellipse(X(479),Y(452),238*k,240*k,0,Math.PI,Math.PI*2); fx.lineTo(X(717),Y(760)); fx.lineTo(X(640),Y(760)); fx.lineTo(X(640),Y(452)); fx.ellipse(X(476),Y(452),164*k,166*k,0,0,Math.PI,true); fx.lineTo(X(312),Y(760)); fx.closePath(); fx.fill(); fx.fill(heartP); fx.restore(); };
    (document.fonts&&document.fonts.load?document.fonts.load('700 86px "Aref Ruqaa"','أحمد عذراء').catch(()=>{}):Promise.resolve()).then(()=>{ txt=Engrave(620,230,138,596); });
    const LAN=(()=>{ const c=document.createElement('canvas'); c.width=120; c.height=160; const q=c.getContext('2d'); let r=q.createRadialGradient(60,84,6,60,84,60); r.addColorStop(0,'rgba(255,170,70,.55)'); r.addColorStop(1,'rgba(255,130,30,0)'); q.fillStyle=r; q.fillRect(0,20,120,130); r=q.createLinearGradient(0,40,0,122); r.addColorStop(0,'#e2601c'); r.addColorStop(.45,'#ff9a35'); r.addColorStop(.85,'#ffe09a'); r.addColorStop(1,'#fff4cf'); q.fillStyle=r; q.beginPath(); q.moveTo(42,120); q.bezierCurveTo(36,96,26,78,30,60); q.bezierCurveTo(34,40,86,40,90,60); q.bezierCurveTo(94,78,84,96,78,120); q.closePath(); q.fill(); q.strokeStyle='rgba(150,50,10,.35)'; q.lineWidth=1.2; for(const a of [48,60,72]){ q.beginPath(); q.moveTo(a,119); q.quadraticCurveTo(a+(a-60)*.9,76,a+(a-60)*.35,46); q.stroke(); } q.fillStyle='rgba(120,40,8,.8)'; q.fillRect(42,118,36,3); return c; })();
    const load=loader(S,()=>{ if(!im[0]) hint.textContent='النت ضعيف، القفل بالطريق'; });
    const wants=()=>!!im[1]&&!busy&&g<3;
    const tell=()=>{ hand.classList.toggle('on',wants()); if(wants()) hint.textContent=HINT[g]; hint.classList.toggle('off',!wants()&&!!im[1]); };
    (async()=>{ for(const [i,n] of ['d13-lock.jpg','d13-key.png'].entries()){ const m=await load(n); if(!S.el.isConnected) return; im[i]=m; if(!i) paint(); } S.el.classList.add('ok'); tell(); })();
    const say=s=>{ word.classList.remove('on'); void word.offsetWidth; word.textContent=s; word.classList.add('on'); };
    const dust=(x,y,n,v,up=0)=>{ if(!still) for(let i=0;i<n;i++){ const a=Math.random()*6.283, s=v*(.25+Math.random()); D.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-up,l:0,m:.4+Math.random()*.7,r:.6+Math.random()*1.4}); } };
    const lantern=(x,y,big)=>{ if(N.length<30) N.push({x,y,s:.1,m:big||.3+Math.random()*.5,v:.75+Math.random()*.5,ph:Math.random()*6.283,l:0}); };
    const act=()=>{ if(!wants()) return; try{ navigator.vibrate&&navigator.vibrate(18); }catch(_){} o.onTouch&&o.onTouch(); busy=true; p=0; if(!g) S.el.classList.add('up'); if(g===1) say(SAY[1]); if(g===2){ word.classList.remove('on'); splash=false; } tell(); };
    cv.onpointerdown=e=>{ const r=cv.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top; if(S.el.classList.contains('done')){ o.onTouch&&o.onTouch(); if(y<oy+700*k){ lantern((x-ox)/k,(y-oy)/k,.35+Math.random()*.4); dust(x,y,10,50); } else sweep=0; return; } if(!wants()) return; const [tx,ty]=at(...(g===1?HEARTAT:KEYAT)); if(Math.hypot(x-tx,y-ty)<(g===1?Math.max(90,250*k):Math.max(52,95*k))) act(); else { hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); } };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); act(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ g=p=E=fin=0; sweep=-1; nextL=0; busy=splash=false; D=[]; R=[]; N=[]; word.classList.remove('on'); S.el.classList.remove('done','up'); tell(); };
    const glow=(x,y,r,a)=>{ const q=fx.createRadialGradient(x,y,0,x,y,r); q.addColorStop(0,'rgba(255,252,236,'+a+')'); q.addColorStop(.3,'rgba(255,214,120,'+a*.7+')'); q.addColorStop(1,'rgba(255,150,40,0)'); fx.fillStyle=q; fx.fillRect(x-r,y-r,r*2,r*2); };
    // المفتاح بمكانه: يلف حوالين ساقه
    const keyIn=c=>{ const [x,y]=at(PX,PY); fx.save(); fx.translate(x,y); fx.rotate(AN); fx.scale(1,Math.abs(c)<.1?(c<0?-.1:.1):c); fx.rotate(-AN); fx.drawImage(im[1],(KX-PX)*k,(KY-PY)*k,138*k,122*k); fx.restore(); };
    // المفتاح طاير: يصعد گدام القفل وينزل وراه بالنهر
    const fly=u=>{ const q=ease(u)*.35+u*.65, a=1-q, x=a*a*430+2*a*q*660+q*q*478, y=a*a*1330+2*a*q*-640+q*q*575, s=u<.45?1+u*2.6:2.17*Math.pow(1-(u-.45)/.55,1.15)+.16; const [X,Y]=at(x,y); fx.save(); fx.translate(X,Y); fx.rotate(u*11); fx.scale(s,s*(.55+.45*Math.abs(Math.cos(u*14)))); fx.drawImage(im[1],-52*k,-62*k,138*k,122*k); fx.restore(); if(!still&&Math.random()<.8) dust(X,Y,1,18); };
    S.run((t,dt)=>{ if(!im[1]) return; const fast=still?4:1;
      if(busy){ p=Math.min(1,p+dt*fast/[1.25,4.6,2][g]); if(p>=1&&g<3){ busy=false; g++;
        if(g===1){ sweep=0; say(SAY[0]); try{ S.ch.note(1900,0,.05,.09); S.ch.note(1250,.07,.06,.12); }catch(_){} const [x,y]=at(PX,PY); dust(x,y,26,95); }
        if(g===2) sweep=0;
        if(g===3){ say(SAY[2]); const [x,y]=at(478,430); fire.burst(x,y,100,.8*Math.min(1,W/390),true); sweep=0; nextL=.2; }
        p=0; tell(); } }
      E+=((g>0?.35+.3*(g>1)+.35*(g>2):0)-E)*Math.min(1,dt*1.5);
      if(g===3){ fin+=dt*fast; if(fin>3.4&&!S.el.classList.contains('done')) S.el.classList.add('done'); if(!still){ nextL-=dt; if(nextL<=0){ const z=Math.random(); lantern(z<.45?340+Math.random()*280:z<.72?20+Math.random()*190:740+Math.random()*200,470+Math.random()*60); nextL=fin<6?.32:.9+Math.random()*.9; } nextS-=dt; if(nextS<=0&&fin>5){ sweep=0; nextS=6; } } else if(!N.length) for(let i=0;i<9;i++){ lantern(60+i*105,120+((i*97)%300),.5); } }
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      if(!g&&!busy){ keyIn(1); const [x,y]=at(...KEYAT); hand.style.transform='translate('+(L+x).toFixed(1)+'px,'+(y+4).toFixed(1)+'px)'; return; }
      // ورا القفل: الفوانيس وانعكاسها، ورشّة المي، والمفتاح نازل
      fx.save(); fx.globalCompositeOperation='lighter'; for(const n of N){ const a=clamp(n.l*1.4)*clamp((n.y+60)/120), [x]=at(n.x,0), y=oy+(560+n.s*90)*k; if(a<=0) continue; fx.globalAlpha=a*(.2+.1*Math.sin(t*5+n.ph)); fx.save(); fx.translate(x,y); fx.scale(.35,1.6); glow(0,0,46*k*(.5+n.s),1); fx.restore(); } fx.restore();
      for(let i=N.length;i--;){ const n=N[i]; n.l+=dt; n.s+=(n.m-n.s)*dt*.35; n.y-=dt*(18+62*n.s)*n.v; n.x+=Math.sin(t*.7+n.ph)*dt*9; if(n.y<-90){ N.splice(i,1); continue; } const [x,y]=at(n.x,n.y), w=120*n.s*k*1.25, h=160*n.s*k*1.25; fx.globalAlpha=clamp(n.l*1.4)*(.88+.12*Math.sin(t*7+n.ph)); fx.save(); fx.translate(x,y); fx.rotate(Math.sin(t*.8+n.ph)*.07); fx.drawImage(LAN,-w/2,-h/2,w,h); fx.restore(); } fx.globalAlpha=1;
      for(let i=R.length;i--;){ const r=R[i]; r.l+=dt; if(r.l>r.m){ R.splice(i,1); continue; } if(r.l<0) continue; const u=r.l/r.m, [x,y]=at(r.x,r.y); fx.strokeStyle='rgba(255,226,160,'+(.75*(1-u)).toFixed(3)+')'; fx.lineWidth=1.6; fx.beginPath(); fx.ellipse(x,y,(6+130*u)*k,(2+30*u)*k,0,0,7); fx.stroke(); }
      if(busy&&g===2){ if(p>=.5) fly(p); if(p>.97&&!splash){ splash=true; for(let i=0;i<4;i++) R.push({x:478,y:590,l:-i*.22,m:1.7}); const [x,y]=at(478,585); dust(x,y,30,60,60); } }
      ring();
      // وهج الذهب ولمعته
      fx.save(); fx.clip(goldP,'evenodd'); fx.globalCompositeOperation='lighter'; if(E>.01){ const [x,y]=at(472,960), r=430*k, q=fx.createRadialGradient(x,y,0,x,y,r), a=.13*E*(still?1:.85+.15*Math.sin(t*2)); q.addColorStop(0,'rgba(255,214,120,'+a.toFixed(3)+')'); q.addColorStop(1,'rgba(255,170,60,0)'); fx.fillStyle=q; fx.fillRect(x-r,y-r,r*2,r*2); }
      if(sweep>=0){ sweep+=dt*fast/1.5; if(sweep>1) sweep=-1; else { const x=ox+(60+sweep*860)*k, y=oy+1100*k, b=95*k, q=fx.createLinearGradient(x-b,y-b*.5,x+b,y+b*.5); q.addColorStop(0,'rgba(255,255,230,0)'); q.addColorStop(.5,'rgba(255,255,226,.55)'); q.addColorStop(1,'rgba(255,255,230,0)'); fx.fillStyle=q; fx.fillRect(0,0,W,H); } } fx.restore();
      // الحفر على القلب من اليمين لليسار
      const eng=g>1?1:g===1&&busy?p:0;
      if(eng>0){ if(!txt) txt=Engrave(620,230,138,596); const [X,Y]=at(HEARTAT[0]-310,HEARTAT[1]-115), w=620*k, h=230*k, q=ease(eng); fx.drawImage(txt,txt.width*(1-q),0,txt.width*q,txt.height,X+w*(1-q),Y,w*q,h); if(eng<1){ const sx=X+w*(1-q), sy=Y+h*(.5+.24*Math.sin(eng*52)); fx.save(); fx.globalCompositeOperation='lighter'; glow(sx,sy,19,1); fx.restore(); if(Math.random()<.8) dust(sx,sy,1,70,20); } }
      // المفتاح
      if(g<2||(g===2&&!busy)) keyIn(g===0?Math.cos(ease(p)*Math.PI):-1); if(busy&&g===2&&p<.5) fly(p);
      if(wants()){ const [x,y]=at(...(g===1?HEARTAT:KEYAT)); hand.style.transform='translate('+(L+x).toFixed(1)+'px,'+(y+4).toFixed(1)+'px)'; const u=(t%1.5)/1.5; if(!still) for(const v of [u-.3,u-.48]) if(v>0&&v<.52){ const a=1-v/.52; fx.lineWidth=2.6; fx.strokeStyle='rgba(255,255,255,'+a+')'; fx.beginPath(); fx.arc(x,y,8+(1-a)*34,0,7); fx.stroke(); } }
      fx.save(); fx.globalCompositeOperation='lighter'; for(let i=D.length;i--;){ const q=D[i]; q.l+=dt; if(q.l>q.m){ D.splice(i,1); continue; } q.vy+=130*dt; q.x+=q.vx*dt; q.y+=q.vy*dt; const a=1-q.l/q.m; fx.fillStyle='rgba(255,'+(204+a*46|0)+','+(110+a*110|0)+','+a.toFixed(3)+')'; fx.beginPath(); fx.arc(q.x,q.y,q.r,0,7); fx.fill(); } fx.restore();
      fire.draw(fx,dt);
    },size);
    return S;
  }
  /* ========== فجر 30: الطيارة الورقية: تلمسها وتسحبها فتطير ويا إصبعها، وذيلها يترك أثر ذهب يصير أساميهم بالسما ========== */
  function kitePhoto(o={}){
    const S=shell('الطيارة الورقية','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، الطيارة جاية</p><div class="dw-top"><p class="dw-hi">صباح الخير يا حبيبتي</p><p class="dw-sr">طيارة ورقية على شكل قلب فوگ بغداد وقت الفجر. المسيها واسحبيها بإصبعج حتى تطير</p></div>'+END(''),o.onClose);
    S.el.classList.add('dw-photo','dw-kite');
    const cv=S.cv, x2=cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), fire=Fire();
    // مقاسات الصورة: السما 960×1696، وقلب الطيارة 511×497 ومركزه (284,243) ورأسه السفلي (442,492)
    const IW=960, IH=1696, KC=[284,243], KT=[442,492], A0=Math.atan2(KT[1]-KC[1],KT[0]-KC[0]), HOME=[423,515], END_AT=[590,520], NAME_AT=[480,1185];
    const SAY=['هاي طيارتنا… طيريها بإيدج','وين ما تروحين، گلبي وياج','حتى السما كتبت اسمج ويا اسمي'];
    const N=24, SEG=23, ROPE=[];
    let W,H,K,k,ox,oy,L=0,wb=0,sky=null,kite=null,st=0,age=0,flown=0,idle=0,down=false,mid=false,nameT=-1,fin=false;
    let P=[...HOME], V=[0,0], T=[...HOME], ang=A0, sc=1, D=[], names=null, parts=[];
    const at=(x,y)=>[ox+x*k,oy+y*k];
    const load=loader(S,()=>{ if(!sky) hint.textContent='النت ضعيف، الطيارة بالطريق'; });
    const tipOf=()=>{ const r=Math.hypot(KT[0]-KC[0],KT[1]-KC[1])*sc*.985; return [P[0]+Math.cos(ang)*r,P[1]+Math.sin(ang)*r]; };
    const rope=(t,dt,wind)=>{ const [hx,hy]=tipOf(); ROPE[0].x=hx; ROPE[0].y=hy;
      for(let i=1;i<N;i++){ const p=ROPE[i], vx=(p.x-p.px)*.9, vy=(p.y-p.py)*.9; p.px=p.x; p.py=p.y; const u=i/N;
        p.x+=vx+wind*(Math.sin(t*3.1-i*.42)*330*u+170)*dt*dt; p.y+=vy+(430+wind*Math.cos(t*2.3-i*.5)*260*u)*dt*dt; }
      for(let n=0;n<14;n++){ ROPE[0].x=hx; ROPE[0].y=hy; for(let i=1;i<N;i++){ const a=ROPE[i-1], b=ROPE[i], dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy)||1, m=(d-SEG)/d; if(i===1){ b.x-=dx*m; b.y-=dy*m; } else { a.x+=dx*m*.35; a.y+=dy*m*.35; b.x-=dx*m*.65; b.y-=dy*m*.65; } } } };
    const hang=()=>{ const [hx,hy]=tipOf(); ROPE.length=0; let x=hx, y=hy; for(let i=0;i<N;i++){ ROPE.push({x,y,px:x,py:y}); const a=.55+i*.075+Math.sin(i*.33)*.25; x+=Math.cos(a)*SEG; y+=Math.sin(a)*SEG; } };
    hang();
    const paint=()=>{ if(!sky) return; x2.setTransform(K,0,0,K,0,0); x2.drawImage(sky,ox,oy,IW*k,IH*k); };
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; L=cv.offsetLeft; k=Math.max(W/IW,H/IH); ox=(W-IW*k)/2; oy=H-IH*k; wb=word.offsetTop+parseFloat(getComputedStyle(word).fontSize)*1.5; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } paint(); };
    size();
    const GLOW=(()=>{ const c=document.createElement('canvas'); c.width=c.height=48; const q=c.getContext('2d'), g=q.createRadialGradient(24,24,0,24,24,24); g.addColorStop(0,'rgba(255,255,240,1)'); g.addColorStop(.22,'rgba(255,226,140,.95)'); g.addColorStop(1,'rgba(255,170,40,0)'); q.fillStyle=g; q.fillRect(0,0,48,48); return c; })();
    const heartPath=(q,s)=>{ q.beginPath(); q.moveTo(0,s*.95); q.bezierCurveTo(-s*1.55,-s*.05,-s*.8,-s*1.2,0,-s*.38); q.bezierCurveTo(s*.8,-s*1.2,s*1.55,-s*.05,0,s*.95); q.closePath(); };
    // الأسامي: ذهب على حافة غامگة حتى تنقرا فوگ السما، ونقطها هدف ذرات الأثر
    const makeNames=()=>{ const w=760, h=230, c=document.createElement('canvas'); c.width=w*2; c.height=h*2; const q=c.getContext('2d'); q.scale(2,2); q.direction='rtl'; q.textAlign='center'; q.textBaseline='middle'; q.font='700 148px "Aref Ruqaa",Amiri,serif';
      const a='أحمد', b='عذراء', wa=q.measureText(a).width, wb=q.measureText(b).width, hw=92, gap=22, tot=wa+wb+hw+gap*2, z=Math.min(1,(w-30)/tot);
      const lay=draw=>{ q.save(); q.translate(w/2,h/2); q.scale(z,z); let x=tot/2; draw(a,x-wa/2,false); x-=wa+gap; draw(null,x-hw/2,true); x-=hw+gap; draw(b,x-wb/2,false); q.restore(); };
      const gold=()=>{ const g=q.createLinearGradient(0,-70,0,80); g.addColorStop(0,'#fff6c8'); g.addColorStop(.45,'#ffd76a'); g.addColorStop(.75,'#d99a24'); g.addColorStop(1,'#ffe39a'); return g; };
      lay((s,x,isH)=>{ q.lineJoin='round'; q.shadowColor='rgba(60,8,30,.65)'; q.shadowBlur=26; q.strokeStyle='rgba(78,14,30,.96)'; q.lineWidth=11; if(isH){ q.save(); q.translate(x,6); heartPath(q,44); q.stroke(); q.shadowBlur=0; q.fillStyle='#e0132f'; q.fill(); q.lineWidth=3.5; q.strokeStyle='#ffd76a'; q.stroke(); q.restore(); } else { q.strokeText(s,x,-6); q.shadowBlur=0; q.fillStyle=gold(); q.fillText(s,x,-6); } });
      const m=document.createElement('canvas'); m.width=w; m.height=h; const mq=m.getContext('2d'); mq.drawImage(c,0,0,w,h); const d=mq.getImageData(0,0,w,h).data, pts=[];
      for(let y=2;y<h;y+=5) for(let x=2;x<w;x+=5){ const i=(y*w+x)*4; if(d[i+3]>200&&d[i]>170&&d[i+1]>110) pts.push([x-w/2,y-h/2]); }
      return {c,w,h,pts}; };
    (document.fonts&&document.fonts.load?document.fonts.load('700 148px "Aref Ruqaa"','أحمد عذراء').catch(()=>{}):Promise.resolve()).then(()=>{ names=makeNames(); });
    const say=s=>{ word.classList.remove('on'); void word.offsetWidth; word.textContent=s; word.classList.add('on'); };
    const tell=()=>{ hand.classList.toggle('on',!!kite&&st===0); if(kite) hint.textContent=st===0?'المسي الطيارة':'اسحبيها ويا إصبعج'; hint.classList.toggle('off',st>1); };
    (async()=>{ for(const [i,n] of ['d14-sky.jpg','d14-kite.png'].entries()){ const m=await load(n); if(!S.el.isConnected) return; if(i) kite=m; else { sky=m; paint(); } } S.el.classList.add('ok'); tell(); })();
    const start=()=>{ if(st||!kite) return; st=1; age=0; try{ navigator.vibrate&&navigator.vibrate(18); }catch(_){} o.onTouch&&o.onTouch(); S.el.classList.add('up'); say(SAY[0]); V=[-60,-170]; tell(); };
    const local=e=>{ const r=cv.getBoundingClientRect(); return [(e.clientX-r.left-ox)/k,(e.clientY-r.top-oy)/k]; };
    // هدف الطيارة: فوگ الإصبع حتى ما تغطيها
    const aim=(x,y)=>{ const xa=(0-ox)/k+262*sc, xb=(W-ox)/k-262*sc, ya=(wb+24-oy)/k+250*sc, yb=(H-oy)/k-560; T=[clamp(x,Math.min(xa,480),Math.max(xb,480)),clamp(y-220,ya,Math.max(ya,yb))]; };
    cv.onpointerdown=e=>{ const [x,y]=local(e); if(st===0){ if(!kite) return; if(Math.hypot(x-P[0],y-P[1])<330){ start(); down=true; aim(x,y+90); } else { hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); } return; } o.onTouch&&o.onTouch(); down=true; idle=0; aim(x,y); try{ cv.setPointerCapture(e.pointerId); }catch(_){} if(fin) for(let i=0;i<14;i++) D.push({x:x+(Math.random()-.5)*60,y:y+(Math.random()-.5)*60,l:0,m:.7+Math.random()*.6,r:10+Math.random()*16,vx:(Math.random()-.5)*90,vy:(Math.random()-.5)*90}); };
    cv.onpointermove=e=>{ if(st&&down){ const [x,y]=local(e); idle=0; aim(x,y); } };
    cv.onpointerup=cv.onpointercancel=cv.onpointerleave=()=>{ down=false; };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); start(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ st=age=flown=idle=0; down=mid=fin=false; nameT=-1; P=[...HOME]; V=[0,0]; T=[...HOME]; ang=A0; sc=1; D=[]; parts=[]; hang(); word.classList.remove('on'); S.el.classList.remove('done','up'); tell(); };
    const drawString=()=>{ const ax=IW*.66, ay=(H-oy)/k+40, cx=P[0]+Math.cos(ang)*40, cy=P[1]+Math.sin(ang)*40, [x0,y0]=at(cx,cy), [x1,y1]=at(ax,ay), [mx,my]=at((cx+ax)/2+90+(st?V[0]*.12:0),(cy+ay)/2+110);
      fx.strokeStyle='rgba(255,250,240,.82)'; fx.lineWidth=Math.max(1,2.6*k); fx.beginPath(); fx.moveTo(x0,y0); fx.quadraticCurveTo(mx,my,x1,y1); fx.stroke(); };
    const drawTail=t=>{ const q=ROPE.map(p=>at(p.x,p.y)); fx.lineCap=fx.lineJoin='round';
      for(const [w,c] of [[9,'#a20c22'],[4.5,'#f0243f']]){ fx.strokeStyle=c; fx.lineWidth=w*k*sc; fx.beginPath(); fx.moveTo(q[0][0],q[0][1]); for(let i=1;i<N-1;i++) fx.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2); fx.lineTo(q[N-1][0],q[N-1][1]); fx.stroke(); }
      const u=k*sc;
      for(let i=4;i<N;i+=4){ const [x,y]=q[i], a=Math.atan2(y-q[i-1][1],x-q[i-1][0]), w=st?Math.sin(t*9+i)*.3:0;
        fx.save(); fx.translate(x,y); fx.rotate(a-1.5708+w);
        // فيونكة: طرفين متدلين ثم جناحين مليانين ثم قلب ذهب
        fx.strokeStyle='#c90f28'; fx.lineWidth=6.5*u; for(const z of [-1,1]){ fx.beginPath(); fx.moveTo(0,4*u); fx.quadraticCurveTo(z*4*u,24*u,z*(17+w*18)*u,40*u); fx.stroke(); }
        for(const z of [-1,1]){ fx.beginPath(); fx.moveTo(0,0); fx.bezierCurveTo(z*14*u,-7*u,z*28*u,-27*u,z*40*u,-18*u); fx.quadraticCurveTo(z*33*u,-1*u,z*42*u,16*u); fx.bezierCurveTo(z*28*u,24*u,z*14*u,8*u,0,0); fx.closePath(); fx.fillStyle=z<0?'#ee1a34':'#d5102b'; fx.fill(); fx.strokeStyle='rgba(120,6,20,.7)'; fx.lineWidth=1.4*u; fx.stroke(); }
        const g=fx.createLinearGradient(-14*u,-14*u,14*u,14*u); g.addColorStop(0,'#fff1b8'); g.addColorStop(.5,'#e8ae34'); g.addColorStop(1,'#9c6a10'); fx.fillStyle=g; heartPath(fx,13*u); fx.fill(); fx.restore(); }
      // شريطين طايرين بآخر الذيل
      const [ex,ey]=q[N-1], a=Math.atan2(ey-q[N-4][1],ex-q[N-4][0]);
      for(const z of [-1,1]){ const v=a+z*.42, r=84*u, w=(st?Math.sin(t*7+z*2)*15:z*9)*u, nx=-Math.sin(v), ny=Math.cos(v); fx.strokeStyle=z<0?'#ee1a34':'#c90f28'; fx.lineWidth=6.5*u; fx.beginPath(); fx.moveTo(ex,ey); fx.bezierCurveTo(ex+Math.cos(v)*r*.34+nx*w,ey+Math.sin(v)*r*.34+ny*w,ex+Math.cos(v)*r*.68-nx*w,ey+Math.sin(v)*r*.68-ny*w,ex+Math.cos(v)*r,ey+Math.sin(v)*r); fx.stroke(); } };
    const drawKite=()=>{ const [x,y]=at(P[0],P[1]); fx.save(); fx.translate(x,y); fx.rotate(ang-A0); fx.scale(sc*k,sc*k); fx.drawImage(kite,-KC[0],-KC[1]); fx.restore(); };
    const gather=()=>{ if(!names) return false; const src=D.filter(d=>d.trail), [nx,ny]=NAME_AT, pts=names.pts, step=Math.max(1,Math.ceil(pts.length/760));
      parts=[]; for(let i=0;i<pts.length;i+=step){ const [px,py]=pts[i], s=src.length?src[(i*7)%src.length]:ROPE[i%N];
        parts.push({x0:s.x+(Math.random()-.5)*90,y0:s.y+(Math.random()-.5)*90,tx:nx+px,ty:ny+py,d:(1-(px+names.w/2)/names.w)*1.3+Math.random()*.25,r:7+Math.random()*7,c:(Math.random()-.5)*260}); }
      D=D.filter(d=>!d.trail); return true; };
    S.run((t,dt)=>{ if(!kite) return; const fast=still?5:1;
      if(st){ age+=dt*fast; if(down) idle=0; else idle+=dt;
        // إذا تركتها، تحوم وحدها
        const home=st>=2&&!down, sway=!down&&st===1;
        const gx=home?END_AT[0]+Math.sin(t*.9)*40:T[0]+(sway?Math.sin(t*1.15)*55:0), gy=home?END_AT[1]+Math.sin(t*1.7)*26:T[1]+(sway?Math.sin(t*2.1)*36:0);
        const G=home?7:26, C=home?4.6:7.2;
        V[0]+=((gx-P[0])*G-V[0]*C)*dt; V[1]+=((gy-P[1])*G-V[1]*C)*dt; P[0]+=V[0]*dt; P[1]+=V[1]*dt;
        sc+=((st>=2?.66:.78)-sc)*Math.min(1,dt*1.4);
        const want=A0+clamp(-V[0]/1300,-.5,.5)+Math.sin(t*2.6)*.07; ang+=(want-ang)*Math.min(1,dt*5);
        rope(t,dt,1);
        const sp=Math.hypot(V[0],V[1]);
        if(st===1){ flown+=Math.min(sp,900)*dt*(down?1:.45)*fast; if(idle>6) T=[480+Math.sin(t*1.3)*220,620+Math.cos(t*1.9)*150]; }
        // أثر الذهب من آخر الذيل
        if(!still&&st===1&&Math.random()<Math.min(1,dt*(14+sp*.08))){ const e=ROPE[N-1-(Math.random()*9|0)]; D.push({x:e.x+(Math.random()-.5)*36,y:e.y+(Math.random()-.5)*36,l:0,m:5.5,r:8+Math.random()*13,vx:(Math.random()-.5)*14,vy:(Math.random()-.5)*14,trail:true}); }
        if(st===1&&!mid&&(flown>1100||age>8)){ mid=true; say(SAY[1]); hint.classList.add('off'); }
        if(st===1&&((flown>2600&&age>9)||age>17)&&gather()){ st=2; nameT=0; word.classList.remove('on'); tell(); try{ S.ch.chord(); }catch(_){} }
        if(st===2){ nameT+=dt*fast; if(nameT>3.3){ st=3; fin=true; say(SAY[2]); const [x,y]=at(NAME_AT[0],NAME_AT[1]-10); fire.burst(x,y,90,.85*Math.min(1,W/390),true); } }
        else if(st===3){ nameT+=dt*fast; if(nameT>5.2&&!S.el.classList.contains('done')) S.el.classList.add('done'); if(!still&&Math.random()<dt*9) D.push({x:NAME_AT[0]+(Math.random()-.5)*720,y:NAME_AT[1]+(Math.random()-.5)*170,l:0,m:.9+Math.random()*.6,r:9+Math.random()*12,vx:0,vy:-18}); }
      }
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      // أثر الذهب
      fx.save(); fx.globalCompositeOperation='lighter'; for(let i=D.length;i--;){ const d=D[i]; d.l+=dt; if(d.l>d.m){ D.splice(i,1); continue; } d.x+=d.vx*dt; d.y+=d.vy*dt; const a=clamp(d.l*5)*(1-d.l/d.m), [x,y]=at(d.x,d.y), r=d.r*k*(.75+.25*Math.sin(t*8+i)); fx.globalAlpha=a; fx.drawImage(GLOW,x-r,y-r,r*2,r*2); } fx.restore();
      drawString(); drawTail(t); drawKite();
      // الأسامي: الذرات تتجمع ثم تظهر الحروف ذهب
      if(st>=2&&names){ const solid=clamp((nameT-2.3)/1);
        if(solid>0){ const [x,y]=at(NAME_AT[0]-names.w/2,NAME_AT[1]-names.h/2); fx.globalAlpha=solid; fx.drawImage(names.c,x,y,names.w*k,names.h*k); fx.globalAlpha=1; }
        if(solid<1){ fx.save(); fx.globalCompositeOperation='lighter'; fx.globalAlpha=1-solid; for(const p of parts){ const u=ease(clamp((nameT-p.d)/1.1)), x=p.x0+(p.tx-p.x0)*u+Math.sin(u*3.1416)*p.c, y=p.y0+(p.ty-p.y0)*u-Math.sin(u*3.1416)*120, [X,Y]=at(x,y), r=p.r*k*(1.5-.5*u); fx.drawImage(GLOW,X-r,Y-r,r*2,r*2); } fx.restore(); } }
      if(st===0){ const [x,y]=at(P[0]+20,P[1]+40); hand.style.transform='translate('+(L+x).toFixed(1)+'px,'+y.toFixed(1)+'px)'; if(!still){ const u=(t%1.5)/1.5; for(const v of [u-.3,u-.48]) if(v>0&&v<.52){ const a=1-v/.52; fx.lineWidth=2.6; fx.strokeStyle='rgba(255,255,255,'+a+')'; fx.beginPath(); fx.arc(x,y-4,8+(1-a)*34,0,7); fx.stroke(); } } }
      fire.draw(fx,dt);
    },size);
    return S;
  }
  /* ========== فجر 31: الساعة الرملية: تلمسها فتنقلب، والرمل ينزل ويكتب «أحبج» جوّاها ========== */
  function glassPhoto(o={}){
    const S=shell('الساعة الرملية','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، الساعة جاية</p><div class="dw-top"><p class="dw-hi">صباح الخير يا حبيبتي</p><p class="dw-sub">آخر فجر بالسنة</p><p class="dw-sr">ساعة رملية. المسيها حتى تنقلب، وينزل الرمل ويكتب جواها أحبج</p></div>'+END(''),o.onClose);
    S.el.classList.add('dw-photo','dw-hg');
    const cv=S.cv, bx=cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), fire=Fire();
    // صورة الساعة 534×1216: مركز الدوران (264,605)، وحدود الزجاج من جوه [الارتفاع، نص العرض]
    const CX=264, CY=605, FY=1210, D=21, WC=[264,922];
    const TOP=[[140,128],[200,140],[250,166],[300,172],[350,156],[400,128],[450,100],[500,72],[540,46],[570,17],[595,6]];
    const BOT=[[595,6],[630,23],[680,55],[730,80],[780,105],[830,135],[880,166],[930,176],[980,150],[1020,134],[1042,133]];
    const flip=p=>p.map(([y,r])=>[FY-y,r]).reverse(), UP=flip(BOT), LOW=flip(TOP); // البصلتين بعد القلب
    const rad=(p,y)=>{ if(y<=p[0][0]) return p[0][1]; for(let i=1;i<p.length;i++) if(y<=p[i][0]){ const [a,b]=p[i-1],[c,d]=p[i]; return b+(d-b)*(y-a)/(c-a); } return p[p.length-1][1]; };
    const shape=p=>{ const q=new Path2D(); p.forEach(([y,r],i)=>i?q.lineTo(CX-r,y):q.moveTo(CX-r,y)); for(let i=p.length;i--;) q.lineTo(CX+p[i][1],p[i][0]); q.closePath(); return q; };
    const P_BOT=shape(BOT), P_UP=shape(UP), P_LOW=shape(LOW);
    const volFrom=(p,ya)=>{ const y1=p[p.length-1][0]; let v=0; for(let y=ya;y<y1;y+=2){ const r=rad(p,y+1); v+=r*r*2; } return v; };
    const levelFor=(p,v)=>{ let y=p[p.length-1][0], s=0; while(y>p[0][0]&&s<v){ const r=rad(p,y-1); s+=r*r*2; y-=2; } return y; };
    const V0=volFrom(BOT,872), Y_SET=levelFor(UP,V0);
    const GRAIN=(()=>{ const c=document.createElement('canvas'); c.width=c.height=160; const q=c.getContext('2d'), R=rng(31); const col=['#fff2c4','#f6d27a','#dfa23c','#a96e18','#ffe7a0']; for(let i=0;i<5200;i++){ q.fillStyle=col[R()*col.length|0]; q.fillRect(R()*160,R()*160,1.7,1.7); } return c; })();
    const GLOW=(()=>{ const c=document.createElement('canvas'); c.width=c.height=48; const q=c.getContext('2d'), g=q.createRadialGradient(24,24,0,24,24,24); g.addColorStop(0,'rgba(255,252,230,1)'); g.addColorStop(.25,'rgba(255,214,110,.9)'); g.addColorStop(1,'rgba(255,170,40,0)'); q.fillStyle=g; q.fillRect(0,0,48,48); return c; })();
    let W,H,K,k,ox,oy,L=0, bg=null, hg=null, pat=null, st=0, T=0, th=0, pts=null, text=null, layer=null, lq=null, next=0, fly=[], z=0, said=0;
    const load=loader(S,()=>{ if(!hg) hint.textContent='النت ضعيف، الساعة بالطريق'; });
    const paintBg=()=>{ bx.setTransform(K,0,0,K,0,0); const g=bx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#0b0f2b'); g.addColorStop(1,'#170b1c'); bx.fillStyle=g; bx.fillRect(0,0,W,H);
      if(bg){ const s=Math.max(W/bg.width,H/bg.height); bx.drawImage(bg,(W-bg.width*s)/2,(H-bg.height*s)/2,bg.width*s,bg.height*s); const d=bx.createRadialGradient(W/2,H*.53,H*.08,W/2,H*.53,H*.62); d.addColorStop(0,'rgba(6,7,20,.74)'); d.addColorStop(.55,'rgba(6,7,20,.55)'); d.addColorStop(1,'rgba(6,7,20,.3)'); bx.fillStyle=d; bx.fillRect(0,0,W,H); } };
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; L=cv.offsetLeft; k=Math.min(W*.76/534,H*.62/1216); ox=W/2-CX*k; oy=H*.545-CY*k; for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } paintBg(); };
    size();
    // الكلمة: نقاطها هدف حبات الرمل من جوه لفوگ
    const makeWord=()=>{ const w=340,h=200,c=document.createElement('canvas'); c.width=w*3; c.height=h*3; const q=c.getContext('2d'); q.scale(3,3); q.direction='rtl'; q.textAlign='center'; q.textBaseline='middle'; const font='700 150px "Aref Ruqaa",Amiri,serif'; q.font=font;
      const fit=Math.min(1,292/q.measureText('أحبج').width); q.translate(w/2,h/2); q.scale(fit,fit);
      q.lineJoin='round'; q.shadowColor='rgba(255,190,60,.95)'; q.shadowBlur=30; q.strokeStyle='rgba(70,32,4,.95)'; q.lineWidth=9; q.strokeText('أحبج',0,0); q.shadowBlur=0;
      const g=q.createLinearGradient(0,-60,0,70); g.addColorStop(0,'#fffbe0'); g.addColorStop(.5,'#ffd66b'); g.addColorStop(1,'#d99522'); q.fillStyle=g; q.fillText('أحبج',0,0);
      const m=document.createElement('canvas'); m.width=w; m.height=h; const mq=m.getContext('2d'); mq.direction='rtl'; mq.textAlign='center'; mq.textBaseline='middle'; mq.font=font; mq.translate(w/2,h/2); mq.scale(fit,fit); mq.fillStyle='#000'; mq.fillText('أحبج',0,0);
      const d=mq.getImageData(0,0,w,h).data, list=[]; for(let y=1;y<h;y+=4) for(let x=1;x<w;x+=4) if(d[(y*w+x)*4+3]>140) list.push([WC[0]-w/2+x+Math.random()*1.6-.8, WC[1]-h/2+y+Math.random()*1.6-.8]);
      list.sort((a,b)=>(b[1]+Math.random()*26)-(a[1]+Math.random()*26)); text={c,w,h}; pts=list; };
    (document.fonts&&document.fonts.load?document.fonts.load('700 150px "Aref Ruqaa"','أحبج').catch(()=>{}):Promise.resolve()).then(()=>{ makeWord(); tell(); });
    const newLayer=()=>{ layer=document.createElement('canvas'); layer.width=680; layer.height=400; lq=layer.getContext('2d'); lq.scale(2,2); lq.translate(170-WC[0],100-WC[1]); };
    const say=s=>{ word.classList.remove('on'); void word.offsetWidth; word.textContent=s; word.classList.add('on'); };
    const tell=()=>{ const ready=!!(hg&&pts); hand.classList.toggle('on',ready&&st===0); if(ready) hint.textContent='المسي الساعة واقلبيها'; hint.classList.toggle('off',st>0); };
    (async()=>{ const h=await load('d16-hour.webp'); if(!S.el.isConnected) return; hg=h; S.el.classList.add('ok'); tell(); const b=await load('d16-bg.jpg'); if(!S.el.isConnected) return; bg=b; paintBg(); })();
    const start=()=>{ if(st||!hg||!pts) return; st=1; T=0; try{ navigator.vibrate&&navigator.vibrate(18); }catch(_){} o.onTouch&&o.onTouch(); S.el.classList.add('up'); newLayer(); next=0; fly=[]; tell(); try{ S.ch.note(523.3,0,.09,1.6); S.ch.note(783.9,.16,.08,1.8); }catch(_){} };
    cv.onpointerdown=e=>{ const r=cv.getBoundingClientRect(), x=(e.clientX-r.left-ox)/k, y=(e.clientY-r.top-oy)/k;
      if(st===0){ if(x>-40&&x<574&&y>-40&&y<1256) start(); else { hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); } return; }
      o.onTouch&&o.onTouch(); fire.burst(e.clientX-r.left,e.clientY-r.top,18,.5,st>=4); };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); start(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ st=0; T=0; th=0; z=0; said=0; next=0; fly=[]; word.classList.remove('on'); S.el.classList.remove('done','up'); tell(); };
    const sand=(path,top,bot,dip)=>{ if(bot-top<1) return; fx.save(); fx.clip(path);
      const area=()=>{ fx.beginPath(); fx.moveTo(40,top); fx.lineTo(CX-90,top); fx.quadraticCurveTo(CX-40,top+dip*.35,CX,top+dip); fx.quadraticCurveTo(CX+40,top+dip*.35,CX+90,top); fx.lineTo(490,top); fx.lineTo(490,bot); fx.lineTo(40,bot); fx.closePath(); };
      const g=fx.createLinearGradient(0,top,0,bot); g.addColorStop(0,'#f8d478'); g.addColorStop(.5,'#e0a63f'); g.addColorStop(1,'#a86c17'); fx.fillStyle=g; area(); fx.fill();
      fx.globalAlpha=.62; fx.fillStyle=pat; area(); fx.fill(); fx.globalAlpha=1;
      const e=fx.createLinearGradient(80,0,450,0); e.addColorStop(0,'rgba(45,20,0,.6)'); e.addColorStop(.3,'rgba(45,20,0,0)'); e.addColorStop(.68,'rgba(45,20,0,0)'); e.addColorStop(1,'rgba(45,20,0,.6)'); fx.fillStyle=e; area(); fx.fill(); fx.restore(); };
    const mound=h=>{ if(h<1) return; const floor=1070, peak=floor-h; fx.save(); fx.clip(P_LOW); fx.beginPath(); fx.moveTo(60,floor+8); fx.lineTo(60,floor-h*.22); fx.quadraticCurveTo(CX-70,floor-h*.5,CX-12,peak+3); fx.quadraticCurveTo(CX,peak-4,CX+12,peak+3); fx.quadraticCurveTo(CX+70,floor-h*.5,470,floor-h*.22); fx.lineTo(470,floor+8); fx.closePath();
      const g=fx.createLinearGradient(0,peak,0,floor); g.addColorStop(0,'#f8d478'); g.addColorStop(1,'#a86c17'); fx.fillStyle=g; fx.fill(); fx.globalAlpha=.62; fx.fillStyle=pat; fx.fill(); fx.globalAlpha=1; fx.restore(); };
    const dot=(x,y,r,c)=>{ fx.fillStyle=c; fx.beginPath(); fx.arc(x,y,r,0,7); fx.fill(); };
    const COL=['#fff2c4','#ffd76e','#eab04a','#ffe9ac'];
    S.run((t,dt)=>{ if(!hg) return; if(!pat) pat=fx.createPattern(GRAIN,'repeat'); const fast=still?6:1;
      let flow=0; if(st){ T+=dt*fast;
        if(st===1){ th=Math.PI*ease(clamp(T/1.35)); if(T>=1.35){ st=2; T=0; th=Math.PI; try{ navigator.vibrate&&navigator.vibrate(12); }catch(_){} } }
        else if(st===2&&T>=.55){ st=3; T=0; say('كل حبة رمل بهالسنة… جانت إلج'); }
        else if(st===3){ flow=clamp(T/D); if(said===0&&flow>.52){ said=1; say('خلصت سنة، وحبج بعده يزيد'); } if(T>=D&&!fly.length&&next>=pts.length){ st=4; T=0; say('أحبج… هالسنة وكل السنين'); try{ S.ch.chord(); }catch(_){} } }
        else if(st===4){ z=ease(clamp((T-.3)/2.2)); if(said<2&&T>1.6){ said=2; fire.burst(W/2,H*.62,90,.9*Math.min(1,W/390),true); } if(T>5&&!S.el.classList.contains('done')) S.el.classList.add('done'); }
      }
      const zk=k*(1+.12*z), zx=W/2-CX*zk, zy=(H*.545-CY*k)*(1-z)+(H*.67-WC[1]*zk)*z;
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      // ظل الساعة
      fx.fillStyle='rgba(0,0,0,.35)'; fx.beginPath(); fx.ellipse(W/2,zy+1210*zk,250*zk,26*zk,0,0,7); fx.fill();
      fx.save(); fx.translate(zx,zy); fx.scale(zk,zk);
      const turn=st===1?1-.31*Math.sin(th):1; fx.translate(CX,CY); fx.scale(turn,turn); fx.translate(-CX,-CY);
      // الرمل (ورا الزجاج)
      if(st<2){ fx.save(); fx.translate(CX,CY); fx.rotate(th); fx.translate(-CX,-CY); sand(P_BOT,872,1045,-14); fx.restore(); }
      else if(st===2){ const u=ease(clamp(T/.55)); sand(P_UP,lerp(168,Y_SET,u),lerp(338,616,u),18*u); }
      else {
        if(st===3&&flow<1){ const y=levelFor(UP,V0*(1-flow)); sand(P_UP,y,616,Math.min(34,(616-y)*.4)); }
        const mh=64*ease(st===3?flow:1); mound(mh);
        if(st===3){ // خيط الرمل النازل
          if(flow<.985){ const end=1070-mh; const g=fx.createLinearGradient(0,612,0,end); g.addColorStop(0,'#ffe39a'); g.addColorStop(1,'rgba(255,214,110,.75)'); fx.fillStyle=g; fx.fillRect(CX-2,610,4,end-610);
            for(let i=0;i<46;i++){ const u=(Math.random()+t*1.7)%1, y=610+u*(end-610); dot(CX+(Math.random()-.5)*(4+u*9),y,1+Math.random()*1.5,COL[i&3]); }
            for(let i=0;i<10;i++) dot(CX+(Math.random()-.5)*46,end-Math.random()*16,1.3,COL[i&3]); }
          // حبات رايحة لمكانها بالكلمة
          const due=Math.ceil(pts.length*clamp(T/(D-2.4))); while(next<due&&next<pts.length){ const [x,y]=pts[next++]; fly.push({x,y,l:0,m:.42+(y-600)/1500+Math.random()*.12,c:COL[next&3]}); }
        }
        for(let i=fly.length;i--;){ const g=fly[i]; g.l+=dt*fast; const u=clamp(g.l/g.m); if(u>=1){ lq.fillStyle=g.c; lq.beginPath(); lq.arc(g.x,g.y,2.5,0,7); lq.fill(); fly.splice(i,1); continue; } dot(CX+(g.x-CX)*ease(u)+Math.sin(u*6+i)*4*(1-u),616+(g.y-616)*u*u,2.3,g.c); }
        const solid=st===4?ease(clamp(T/1.6)):0;
        fx.globalAlpha=1-solid*.75; fx.drawImage(layer,WC[0]-170,WC[1]-100,340,200); fx.globalAlpha=1;
      }
      // الزجاج والإطار فوگ الرمل
      fx.save(); fx.translate(CX,CY); fx.rotate(th); fx.translate(-CX,-CY); fx.drawImage(hg,0,0,534,1216); fx.restore();
      // الكلمة الذهبية فوگ الزجاج بالآخر
      if(st===4){ const a=ease(clamp(T/1.6)), b=still?1:1+.025*Math.sin(t*2.4); fx.save(); fx.globalAlpha=a; fx.translate(WC[0],WC[1]); fx.scale(b,b); fx.drawImage(text.c,-text.w/2,-text.h/2,text.w,text.h); fx.restore(); }
      fx.restore();
      if(st===4&&!still){ fx.save(); fx.globalCompositeOperation='lighter'; for(let i=0;i<16;i++){ const u=(t*1.4+i*.37)%1, p=pts[(i*53+Math.floor(t*1.4+i*.37)*97)%pts.length], a=Math.sin(u*Math.PI), r=(5+a*9)*zk*1.7; fx.globalAlpha=a*clamp(T-1); fx.drawImage(GLOW,zx+p[0]*zk-r,zy+p[1]*zk-r,r*2,r*2); } fx.restore(); }
      if(st===0){ const x=W/2+40*k, y=oy+700*k; hand.style.transform='translate('+(L+x).toFixed(1)+'px,'+y.toFixed(1)+'px)'; if(!still){ const u=(t%1.5)/1.5; for(const v of [u-.3,u-.48]) if(v>0&&v<.52){ const a=1-v/.52; fx.lineWidth=2.6; fx.strokeStyle='rgba(255,255,255,'+a+')'; fx.beginPath(); fx.arc(x,y-4,8+(1-a)*34,0,7); fx.stroke(); } } }
      fire.draw(fx,dt);
    },size);
    return S;
  }
  /* ========== مربع 13: آخر ورقة بالسنة: تسحب ورقة «31» فتنقطع وتطير، وتحتها أول صفحة بالسنة الجاية ========== */
  function calPhoto(o={}){
    const S=shell('آخر ورقة بالسنة','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، الورقة جاية</p><div class="dw-top"><p class="dw-hi">آخر ليلة بالسنة</p><p class="dw-sub">باقي ورقة وحدة بالتقويم</p><p class="dw-sr">تقويم على ورقة 31 كانون الأول. اسحبي الورقة لتحت حتى تنقطع، وتحتها رسالة: وأول صفحة بسنتي الجاية إنتِ</p></div>'+END(''),o.onClose);
    S.el.classList.add('dw-photo','dw-cal');
    const cv=S.cv, bx=cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), fire=Fire();
    const MSG=[['وأول صفحة',.125,.56,'#3a1c12'],['بسنتي الجاية',.125,.685,'#3a1c12'],['إنتِ',.235,.835,'#a3122a']];
    let W,H,K,L=0, cw,ch,x0,y0, bg=null, pg=null, pg1=null, ready=false, st=0, T=0, p=0, goal=0, grab=null, from=null, shots=0, done=false;
    const load=loader(S,()=>{ if(!ready) hint.textContent='النت ضعيف، الورقة بالطريق'; });
    const rr=(g,x,y,w,h,r)=>{ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); };
    const txt=(g,s,x,y,font,color)=>{ g.direction='rtl'; g.textAlign='center'; g.textBaseline='middle'; g.font=font; g.fillStyle=color; g.fillText(s,x,y); };
    const heart=(g,x,y,s,c)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(x,y+s*.9); g.bezierCurveTo(x-s*1.5,y-s*.1,x-s*.8,y-s*1.2,x,y-s*.35); g.bezierCurveTo(x+s*.8,y-s*1.2,x+s*1.5,y-s*.1,x,y+s*.9); g.fill(); };
    const paper=(w,h,top,title,band)=>{ const c=document.createElement('canvas'); c.width=Math.round(w*K); c.height=Math.round(h*K); const g=c.getContext('2d'); g.scale(K,K);
      const bgd=g.createLinearGradient(0,0,0,h); bgd.addColorStop(0,'#fbf5e6'); bgd.addColorStop(1,top); g.fillStyle=bgd; g.fillRect(0,0,w,h);
      const R=rng(7+title.length); for(let i=0;i<w*h/26;i++){ g.fillStyle=R()<.5?'rgba(140,108,60,.07)':'rgba(255,255,255,.35)'; g.fillRect(R()*w,R()*h,1.2,1.2); }
      g.fillStyle=band; g.fillRect(0,0,w,h*.19); g.fillStyle='#d9ac52'; g.fillRect(0,h*.19,w,3);
      txt(g,title,w/2,h*.108,'700 '+w*.088+'px Tajawal,Tahoma,sans-serif','#fff6e2');
      g.fillStyle='rgba(60,30,10,.35)'; for(let x=8;x<w-6;x+=11){ g.beginPath(); g.arc(x,7,1.7,0,7); g.fill(); }
      return {c,g}; };
    const makePages=()=>{
      const a=paper(cw,ch,'#efe0c0','كانون الأول 2026','#8b1d24'), g=a.g;
      txt(g,'31',cw/2,ch*.475,'800 '+cw*.56+'px Tajawal,Tahoma,sans-serif','#6e121b');
      txt(g,'الخميس',cw/2,ch*.705,'700 '+cw*.13+'px "Aref Ruqaa",Amiri,serif','#2c1a12');
      g.strokeStyle='rgba(110,18,27,.45)'; g.lineWidth=1.5; g.beginPath(); g.moveTo(cw*.18,ch*.795); g.lineTo(cw*.42,ch*.795); g.moveTo(cw*.58,ch*.795); g.lineTo(cw*.82,ch*.795); g.stroke(); heart(g,cw/2,ch*.793,cw*.022,'#9b1b2c');
      txt(g,'آخر يوم بالسنة',cw/2,ch*.875,'500 '+cw*.066+'px Tajawal,Tahoma,sans-serif','#5a4130');
      // طيّة بزاوية الورقة حتى تبين إنها تنسحب
      const f=cw*.13; g.fillStyle='rgba(70,40,10,.2)'; g.beginPath(); g.moveTo(0,ch-f); g.quadraticCurveTo(f*.95,ch-f*.75,f,ch); g.lineTo(0,ch); g.fill();
      const fg=g.createLinearGradient(0,ch,f,ch-f); fg.addColorStop(0,'#d9c49a'); fg.addColorStop(1,'#fffaf0'); g.fillStyle=fg; g.beginPath(); g.moveTo(0,ch-f); g.quadraticCurveTo(f*.6,ch-f*.55,f,ch); g.quadraticCurveTo(f*.45,ch-f*.2,0,ch-f); g.fill();
      pg=a.c;
      const b=paper(cw,ch,'#f3e2bd','كانون الثاني 2027','#1d4b3a'), h=b.g;
      txt(h,'1',cw/2,ch*.318,'800 '+cw*.2+'px Tajawal,Tahoma,sans-serif','#1d4b3a');
      txt(h,'الجمعة',cw/2,ch*.435,'700 '+cw*.075+'px "Aref Ruqaa",Amiri,serif','#5a4130');
      h.strokeStyle='rgba(29,75,58,.35)'; h.lineWidth=1.5; h.beginPath(); h.moveTo(cw*.22,ch*.485); h.lineTo(cw*.78,ch*.485); h.stroke();
      pg1=b.c; };
    const paintBg=()=>{ bx.setTransform(K,0,0,K,0,0); const g=bx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#130d22'); g.addColorStop(1,'#1c0c10'); bx.fillStyle=g; bx.fillRect(0,0,W,H);
      if(bg){ const s=Math.max(W/bg.width,H/bg.height); bx.drawImage(bg,(W-bg.width*s)/2,(H-bg.height*s)/2,bg.width*s,bg.height*s); const d=bx.createRadialGradient(W/2,H*.55,H*.1,W/2,H*.55,H*.66); d.addColorStop(0,'rgba(20,10,8,.35)'); d.addColorStop(1,'rgba(8,5,12,.55)'); bx.fillStyle=d; bx.fillRect(0,0,W,H); } };
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; L=cv.offsetLeft; cw=Math.round(Math.min(W*.76,H*.48/1.34,400)); ch=Math.round(cw*1.34); x0=(W-cw)/2; y0=Math.round(H*.555-ch/2); for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } paintBg(); if(ready) makePages(); };
    size();
    const tell=()=>{ hand.classList.toggle('on',ready&&st===0&&!grab); if(ready) hint.textContent='اسحبي الورقة لجوّه بإصبعج'; hint.classList.toggle('off',st>0); };
    const fonts=document.fonts&&document.fonts.load?Promise.all([document.fonts.load('700 40px "Aref Ruqaa"','الخميس وأول'),document.fonts.load('800 40px Tajawal','31 كانون'),document.fonts.load('700 40px Tajawal','كانون'),document.fonts.load('500 20px Tajawal','آخر')]).catch(()=>{}):Promise.resolve();
    (async()=>{ const b=await load('d13-night.jpg'); if(!S.el.isConnected) return; bg=b; paintBg(); await Promise.race([fonts,new Promise(r=>setTimeout(r,3500))]); if(!S.el.isConnected) return; ready=true; makePages(); S.el.classList.add('ok'); tell(); })();
    const fly=()=>{ if(st!==0) return; const th=-p*.24, ty=p*ch*.07, dx=-cw/2, dy=ch/2, c=Math.cos(th), s=Math.sin(th);
      from={x:x0+cw+dx*c-dy*s, y:y0+ty+dx*s+dy*c, th}; st=1; T=0; grab=null; S.el.classList.add('up'); tell();
      try{ navigator.vibrate&&navigator.vibrate(24); }catch(_){} try{ S.ch.note(587.3,0,.08,1.4); S.ch.note(880,.14,.07,1.8); }catch(_){} };
    const pos=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
    cv.onpointerdown=e=>{ const [x,y]=pos(e);
      if(st===0){ if(!ready) return; if(x>x0-24&&x<x0+cw+24&&y>y0-20&&y<y0+ch+40){ grab={x,y,p}; o.onTouch&&o.onTouch(); try{cv.setPointerCapture(e.pointerId);}catch(_){} tell(); } else { hand.classList.remove('no'); void hand.offsetWidth; hand.classList.add('no'); } return; }
      o.onTouch&&o.onTouch(); fire.burst(x,y,22,.55,st>=3); };
    cv.onpointermove=e=>{ if(!grab||st!==0) return; const [,y]=pos(e); goal=clamp(grab.p+(y-grab.y)/(ch*.46)); if(goal>=1){ p=1; fly(); } };
    cv.onpointerup=cv.onpointercancel=()=>{ if(!grab||st!==0) return; grab=null; if(goal>=.5){ p=goal; fly(); } else { goal=0; tell(); } };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el&&ready&&st===0){ e.preventDefault(); o.onTouch&&o.onTouch(); p=.6; fly(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ st=0; T=0; p=0; goal=0; grab=null; shots=0; done=false; word.classList.remove('on'); S.el.classList.remove('done','up'); tell(); };
    // الورقة تنرسم شرائح حتى تنحني صوب العين وهي تنسحب
    const sheet=(bend)=>{ const N=26, sh=ch/N; for(let i=0;i<N;i++){ const u=(i+.5)/N, wx=cw*(1+bend*.085*u*u); fx.drawImage(pg,0,i*sh*K,cw*K,Math.min(sh*K+1,pg.height-i*sh*K),-cw/2-wx/2,i*sh,wx,sh+.8); }
      if(bend>0){ const g=fx.createLinearGradient(0,0,0,ch), m=clamp(.82-bend*.4,.25,.8); g.addColorStop(0,'rgba(60,30,10,0)'); g.addColorStop(m-.14,'rgba(60,30,10,'+.2*bend+')'); g.addColorStop(m+.08,'rgba(255,255,255,'+.28*bend+')'); g.addColorStop(1,'rgba(60,30,10,'+.16*bend+')'); fx.fillStyle=g; const wb=cw*(1+bend*.085); fx.beginPath(); fx.moveTo(-cw,0); fx.lineTo(0,0); fx.lineTo(-cw/2+wb/2,ch); fx.lineTo(-cw/2-wb/2,ch); fx.closePath(); fx.fill(); } };
    const board=()=>{ const x=x0-16, y=y0-46, w=cw+32, h=ch+76, mx=W/2;
      fx.strokeStyle='#c9a35a'; fx.lineWidth=2; fx.beginPath(); fx.moveTo(x+w*.24,y+6); fx.lineTo(mx,y-30); fx.lineTo(x+w*.76,y+6); fx.stroke();
      fx.save(); fx.shadowColor='rgba(0,0,0,.6)'; fx.shadowBlur=34; fx.shadowOffsetY=18; const g=fx.createLinearGradient(x,y,x+w,y+h); g.addColorStop(0,'#6b4127'); g.addColorStop(.45,'#4a2a18'); g.addColorStop(1,'#2e180d'); fx.fillStyle=g; rr(fx,x,y,w,h,18); fx.fill(); fx.restore();
      fx.strokeStyle='rgba(217,172,82,.75)'; fx.lineWidth=1.5; rr(fx,x+6,y+6,w-12,h-12,13); fx.stroke();
      const n=fx.createRadialGradient(mx-2,y-33,1,mx,y-30,8); n.addColorStop(0,'#fff0c4'); n.addColorStop(1,'#8a6426'); fx.fillStyle=n; fx.beginPath(); fx.arc(mx,y-30,7,0,7); fx.fill();
      for(let i=3;i>0;i--){ fx.fillStyle=['','#e9d9b4','#dcc99f','#cdb88c'][i]; fx.fillRect(x0+i*1.2,y0+i*3.4,cw-i*2.4,ch); } };
    const binder=()=>{ const g=fx.createLinearGradient(0,y0-24,0,y0+4); g.addColorStop(0,'#3a1013'); g.addColorStop(.45,'#7c2128'); g.addColorStop(1,'#43121a'); fx.fillStyle=g; rr(fx,x0-4,y0-24,cw+8,26,7); fx.fill();
      for(const u of [.16,.84]){ const r=fx.createRadialGradient(x0+cw*u-2,y0-13,1,x0+cw*u,y0-11,8); r.addColorStop(0,'#fff0c4'); r.addColorStop(1,'#8a6426'); fx.fillStyle=r; fx.beginPath(); fx.arc(x0+cw*u,y0-11,7,0,7); fx.fill(); } };
    const stub=a=>{ if(a<=0) return; const R=rng(19); fx.save(); fx.globalAlpha=a; fx.fillStyle='#f4e8cd'; fx.beginPath(); fx.moveTo(x0,y0); for(let x=0;x<=cw;x+=7) fx.lineTo(x0+x,y0+6+R()*7); fx.lineTo(x0+cw,y0+6); fx.lineTo(x0+cw,y0); fx.closePath(); fx.fill(); fx.restore(); };
    S.run((t,dt)=>{ if(!ready) return; const fast=still?6:1;
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      board();
      // الصفحة الجاية تحت
      fx.drawImage(pg1,x0,y0,cw,ch);
      if(st===0){ p+=((grab||goal?goal:0)-p)*Math.min(1,dt*(grab?18:9)); if(p<.001) p=0; }
      else { T+=dt*fast;
        if(st===1&&T>.95) { st=2; }
        const w=T-.85; // الكتابة تبدي والورقة بعدها تطير
        if(w>0){ MSG.forEach(([s,fs,y,c],i)=>{ const k=clamp((w-i*1.55)/1.35); if(k<=0) return; const size=cw*fs; fx.save(); fx.direction='rtl'; fx.textAlign='center'; fx.textBaseline='middle'; fx.font='700 '+size+'px "Aref Ruqaa",Amiri,serif'; const tw=fx.measureText(s).width+size*.3; if(k<1){ fx.beginPath(); fx.rect(W/2+tw/2-tw*k,y0+ch*y-size,tw*k+4,size*2.1); fx.clip(); } if(i===2){ fx.shadowColor='rgba(217,160,60,.95)'; fx.shadowBlur=14; } fx.fillStyle=c; fx.fillText(s,W/2,y0+ch*y); fx.restore(); if(k<1&&!still){ const ex=W/2+tw/2-tw*k; fx.fillStyle='rgba(217,150,40,.95)'; for(let j=0;j<5;j++){ fx.beginPath(); fx.arc(ex+(Math.random()-.5)*7,y0+ch*y+(Math.random()-.5)*size*.8,1+Math.random()*1.6,0,7); fx.fill(); } } });
          const q=clamp((w-4.7)/.9); if(q>0){ fx.save(); fx.globalAlpha=q; txt(fx,'أحمد',W/2+cw*.17,y0+ch*.945,'700 '+cw*.075+'px "Aref Ruqaa",Amiri,serif','#1d4b3a'); txt(fx,'عذراء',W/2-cw*.17,y0+ch*.945,'700 '+cw*.075+'px "Aref Ruqaa",Amiri,serif','#1d4b3a'); heart(fx,W/2,y0+ch*.945,cw*.033*(still?1:1+.12*Math.sin(t*5)),'#a3122a'); fx.restore(); }
          if(w>4.8){ if(st===2){ st=3; try{ S.ch.chord(); }catch(_){} word.textContent='كل عام وإنتِ حبيبتي'; word.classList.add('on'); }
            if(shots<9&&w>4.8+shots*.6){ shots++; const z=Math.min(1,W/390); if(shots===1) fire.burst(W/2,H*.3,90,z,true); else fire.burst(W*(.14+Math.random()*.72),H*(.12+Math.random()*.5),60,(.7+Math.random()*.4)*z); }
            if(w>5.9&&!done){ done=true; S.el.classList.add('done'); } } }
      }
      stub(st===0?clamp(p*3):1);
      if(st===0){ fx.save(); fx.translate(x0+cw,y0+p*ch*.07); fx.rotate(-p*.24); if(p>0){ fx.shadowColor='rgba(40,18,4,'+.45*p+')'; fx.shadowBlur=26*p; fx.shadowOffsetY=14*p; fx.fillStyle='#f3e6c8'; fx.fillRect(-cw,0,cw,ch); fx.shadowColor='transparent'; } sheet(p); fx.restore(); }
      binder();
      if(from&&st>0&&T<2.4){ const u=T, x=from.x-W*.16*u-Math.sin(u*3.4)*cw*.12, y=from.y-ch*.18*u+H*.36*u*u, th=from.th-u*.55-Math.sin(u*4)*.12, sx=.66+.34*Math.cos(u*5.2), sc=1-u*.09;
        if(y<H+ch){ fx.save(); fx.translate(x,y); fx.rotate(th); fx.scale(sx*sc,sc); fx.shadowColor='rgba(0,0,0,.45)'; fx.shadowBlur=24; fx.shadowOffsetY=16; fx.fillStyle='#f3e6c8'; fx.fillRect(-cw/2,-ch/2,cw,ch); fx.shadowColor='transparent'; fx.translate(cw/2,-ch/2); sheet(Math.max(0,p*(1-u))); fx.restore(); } }
      if(st===0&&!grab){ const u=still?.3:(t%1.9)/1.9, k=ease(clamp(u/.7)), x=W/2+cw*.3, y=y0+ch*.58+k*ch*.17; hand.style.transform='translate('+(L+x).toFixed(1)+'px,'+y.toFixed(1)+'px)';
        if(!still){ fx.save(); fx.lineCap=fx.lineJoin='round'; for(let i=0;i<3;i++){ const a=clamp(1-Math.abs(u*3.4-i-.6)); fx.strokeStyle='rgba(139,29,36,'+(.25+.65*a)+')'; fx.lineWidth=4; const yy=y0+ch*.905+i*11; fx.beginPath(); fx.moveTo(x0+cw*.84-9,yy); fx.lineTo(x0+cw*.84,yy+7); fx.lineTo(x0+cw*.84+9,yy); fx.stroke(); } fx.restore(); } }
      fire.draw(fx,dt);
    },()=>size());
    return S;
  }
  /* ========== فجر 1/1: زرعة السنة الجديدة: كل لمسة تسگي الرازقي فيكبر، وبالثالثة يتفتّح ========== */
  function plantPhoto(o={}){
    const S=shell('زرعة السنة الجديدة','<canvas class="dw-fx" aria-hidden="true"></canvas>'+HAND+'<p class="dw-word" aria-live="polite"></p><p class="dw-hint">لحظة، الزرعة جاية</p><div class="dw-top"><p class="dw-hi">صباح الخير يا حبيبتي</p><p class="dw-sub">أول فجر بالسنة</p><p class="dw-sr">سندانة رازقي على الشباك. المسي حتى تسگيها فتكبر وتفتّح</p></div>'+END(''),o.onClose);
    S.el.classList.add('dw-photo','dw-pl');
    const cv=S.cv, bx=cv.getContext('2d'), fcv=S.el.querySelector('.dw-fx'), fx=fcv.getContext('2d'), word=S.el.querySelector('.dw-word'), hint=S.el.querySelector('.dw-hint'), hand=S.el.querySelector('.dw-hand'), fire=Fire();
    const M={"size":[595,1052],"pot":[219,814,392,1036],"flowers":[[1,1,77,106,298,194],[80,1,84,76,319,318],[166,1,70,72,170,500],[238,1,40,54,461,426],[280,1,39,44,357,20],[321,1,40,44,389,487],[363,1,19,43,353,772],[384,1,44,42,251,184],[430,1,36,41,239,248],[468,1,35,41,391,395],[1,109,34,40,287,73],[37,109,41,38,430,410],[80,109,32,37,473,224],[114,109,40,35,348,475],[156,109,37,34,397,259],[195,109,29,31,225,402],[226,109,5,29,335,560],[233,109,19,28,147,501],[254,109,22,22,254,377],[278,109,13,7,96,479]]};
    // إحداثيات المشهد = صورة الشباك 860×1519. السندانة تگعد على الحافة، والزرعة تكبر من التراب
    const PCX=(M.pot[0]+M.pot[2])/2, PB=M.pot[3], SX=310, SY=832, BX=430, BY=1270, G=[0,.3,.64,1];
    const CAN={w:420,h:281,tx:2,ty:113,s:.5}, REST=[530,BY+14-(281-113)*.5], POUR=[462,872], TILT=-.52;
    const GLOW=(()=>{ const c=document.createElement('canvas'); c.width=c.height=48; const q=c.getContext('2d'), g=q.createRadialGradient(24,24,0,24,24,24); g.addColorStop(0,'rgba(255,255,245,1)'); g.addColorStop(.3,'rgba(255,224,160,.85)'); g.addColorStop(1,'rgba(255,190,120,0)'); q.fillStyle=g; q.fillRect(0,0,48,48); return c; })();
    let W,H,K,s,sx0,sy0,L=0,ps=.93, A=null, st=0, T=0, n=0, g=0, from=0, drops=[], splash=[], wet=0, petals=[], nextP=0, acc=0, wob=0;
    const order=(()=>{ const R=rng(11); return M.flowers.map((f,i)=>[i,-f[5]+R()*240]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]); })();
    const bloomAt=[]; order.forEach((i,k)=>bloomAt[i]=.25+k*.17); const BLOOM=.25+order.length*.17+.55;
    const load=loader(S,()=>{ if(!A) hint.textContent='النت ضعيف، الزرعة بالطريق'; });
    const X=lx=>BX+(lx-PCX)*ps, Y=ly=>BY+(ly-PB)*ps;
    const paintBg=()=>{ bx.setTransform(K,0,0,K,0,0); bx.fillStyle='#3a2026'; bx.fillRect(0,0,W,H); if(!A) return;
      bx.drawImage(A.bg,sx0,sy0,860*s,1519*s);
      let v=bx.createLinearGradient(0,0,0,H*.3); v.addColorStop(0,'rgba(34,10,22,.86)'); v.addColorStop(.55,'rgba(34,10,22,.5)'); v.addColorStop(1,'rgba(34,10,22,0)'); bx.fillStyle=v; bx.fillRect(0,0,W,H*.3);
      v=bx.createLinearGradient(0,H*.8,0,H); v.addColorStop(0,'rgba(24,8,16,0)'); v.addColorStop(1,'rgba(24,8,16,.7)'); bx.fillStyle=v; bx.fillRect(0,H*.8,W,H*.2); };
    const size=()=>{ K=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; L=cv.offsetLeft; s=Math.max(W/860,H/1519); sx0=(W-860*s)/2; sy0=Math.min(0,Math.max(H-1519*s,H*.83-BY*s));
      ps=Math.min(.93,Math.max(.6,(sy0+BY*s-168)/(1013*s))); for(const c of [cv,fcv]){ c.width=W*K; c.height=H*K; } paintBg(); };
    size();
    const say=h=>{ word.classList.remove('on'); void word.offsetWidth; word.innerHTML=h; word.classList.add('on'); };
    const tell=()=>{ const idle=!!A&&st===0&&n<3; hand.classList.toggle('on',idle); if(A) hint.textContent=n?'اسگيها بعد':'المسي الإبريق واسگيها'; hint.classList.toggle('off',!idle); };
    (async()=>{ const names=['d17-bg.jpg','d17-leaf.webp','d17-pot.webp','d17-buds.webp','d17-can.webp']; const got=await Promise.all(names.map(load)); if(!S.el.isConnected||got.some(x=>!x)) return;
      A={bg:got[0],leaf:got[1],pot:got[2],buds:got[3],can:got[4]}; S.el.classList.add('ok'); paintBg(); tell(); })();
    const water=()=>{ if(!A||st!==0||n>=3) return; st=1; T=0; from=G[n]; try{ navigator.vibrate&&navigator.vibrate(18); }catch(_){} o.onTouch&&o.onTouch(); S.el.classList.add('up'); word.classList.remove('on'); tell(); };
    cv.onpointerdown=e=>{ const r=cv.getBoundingClientRect(); if(st===0&&n<3){ water(); return; } o.onTouch&&o.onTouch(); fire.burst(e.clientX-r.left,e.clientY-r.top,16,.45,st>=2); };
    S.el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===S.el){ e.preventDefault(); water(); } });
    S.el.querySelector('.dw-close').onclick=S.close;
    S.el.querySelector('.dw-again').onclick=()=>{ st=0; T=0; n=0; g=0; wet=0; drops=[]; splash=[]; petals=[]; acc=0; word.classList.remove('on'); S.el.classList.remove('done','up'); tell(); };
    const dot=(x,y,r,c)=>{ fx.fillStyle=c; fx.beginPath(); fx.arc(x,y,r,0,7); fx.fill(); };
    const glow=(x,y,r,a)=>{ if(a<=0||r<=0) return; fx.save(); fx.globalCompositeOperation='lighter'; fx.globalAlpha=Math.min(1,a); fx.drawImage(GLOW,x-r,y-r,r*2,r*2); fx.restore(); };
    const shadow=(x,y,rx,a)=>{ fx.fillStyle='rgba(20,6,6,'+a+')'; fx.beginPath(); fx.ellipse(x,y,rx,rx*.14,0,0,7); fx.fill(); };
    const petal=(i,x,y,rot,k,a)=>{ const f=M.flowers[i]; fx.save(); fx.globalAlpha=a; fx.translate(x,y); fx.rotate(rot); fx.scale(k,k); fx.drawImage(A.buds,f[0],f[1],f[2],f[3],-f[2]/2,-f[3]/2,f[2],f[3]); fx.restore(); };
    S.run((t,dt)=>{ if(!A) return; const fast=still?5:1; if(st) T+=dt*fast; wob=Math.max(0,wob-dt*.5);
      let tipX=REST[0], tipY=REST[1], tilt=0;
      if(st===1){
        const go=ease(clamp(T/.75)), back=ease(clamp((T-2.2)/.7)), u=go*(1-back);
        tipX=lerp(REST[0],POUR[0],u); tipY=lerp(REST[1],POUR[1],u)-Math.sin(Math.PI*u)*70; tilt=TILT*ease(clamp((u-.35)/.65));
        if(T>.7&&T<2.05){ acc+=dt*fast*70; const tx=X(SX), ty=Y(SY)-6, tf=.56, gr=1500;
          while(acc>=1){ acc--; const jx=(Math.random()-.5)*46; drops.push({x:tipX+(Math.random()-.5)*5,y:tipY+(Math.random()-.5)*4,vx:(tx+jx-tipX)/tf,vy:(ty-tipY-.5*gr*tf*tf)/tf,gr}); }
          if(!still&&Math.random()<dt*7){ try{ S.ch.note([1046.5,1174.7,1318.5,1568,1760][Math.random()*5|0],0,.025,.5); }catch(_){} } }
        g=lerp(from,G[n+1],ease(clamp((T-1.15)/1.55)));
        if(T>=2.95){ n++; st=0; T=0; g=G[n]; wob=1;
          if(n===1) say('أول گطرة… وطلع شوگي إلج');
          else if(n===2) say('ثاني گطرة… وحبج يكبر گدام عيني');
          else { st=2; T=0; say('ثالث گطرة… وهسه يتفتّح'); }
          tell(); }
      } else if(st===2){ g=1; if(T>=BLOOM){ st=3; T=0; say('أول شي يكبر بسنتي الجديدة… حبج<small>كل عام وإنتِ وردتي</small>'); try{ S.ch.chord(); }catch(_){} fire.burst(W/2,H*.4,90,.9*Math.min(1,W/390),true); } }
      else if(st===3){ if(T>2.2&&!S.el.classList.contains('done')) S.el.classList.add('done'); }
      fx.setTransform(K,0,0,K,0,0); fx.clearRect(0,0,W,H);
      fx.save(); fx.translate(sx0,sy0); fx.scale(s,s);
      shadow(BX,BY-2,82*ps,.42);
      fx.drawImage(A.pot,X(M.pot[0]),Y(M.pot[1]),(M.pot[2]-M.pot[0])*ps,(M.pot[3]-M.pot[1])*ps);
      wet=Math.max(0,wet-dt*.08); if(wet>0){ fx.fillStyle='rgba(30,12,4,'+Math.min(.45,wet)+')'; fx.beginPath(); fx.ellipse(X(305),Y(826),62*ps,8*ps,0,0,7); fx.fill(); }
      if(g<.05){ const p=still?.7:.55+.45*Math.sin(t*3.2); glow(X(SX),Y(SY)-6,26+p*12,p); dot(X(SX),Y(SY)-5,4.5,'#e9c58a'); }
      // الزرعة والأوراد تتمايل سوا حول جذرها
      if(g>.005){ const gx=g*(.68+.32*g), sway=still?0:Math.sin(t*1.15)*.007+Math.sin(t*7)*.022*wob*wob;
        fx.save(); fx.translate(X(SX),Y(SY)); fx.rotate(sway); fx.scale(ps*gx,ps*g); fx.translate(-SX,-SY);
        fx.drawImage(A.leaf,0,0,M.size[0],M.size[1]);
        if(st>=2) M.flowers.forEach((f,i)=>{ const u=st===3?1:clamp((T-bloomAt[i])/.55); if(u<=0) return;
          const b=u>=1?1:1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2), cx=f[4]+f[2]/2, cy=f[5]+f[3]/2;
          petal(i,cx,cy,(1-u)*.9,Math.max(0,b),1); if(u<1) glow(cx,cy,f[2]*(.5+u),(1-u)*.9); });
        fx.restore(); }
      // ورد يطيح بهدوء بعد التفتّح
      if(st===3&&!still){ nextP-=dt; if(nextP<=0&&petals.length<22){ nextP=.34; petals.push({i:Math.random()*M.flowers.length|0,x:120+Math.random()*620,y:345,v:70+Math.random()*60,p:Math.random()*7,r:Math.random()*6,k:.36+Math.random()*.22}); } }
      for(let i=petals.length;i--;){ const q=petals[i]; q.y+=q.v*dt; q.r+=dt*.8; if(q.y>BY+10){ petals.splice(i,1); continue; } petal(q.i,q.x+Math.sin(t*1.3+q.p)*26,q.y,q.r,q.k,.92); }
      // الإبريق
      const away=st===3?1:st===2?ease(clamp(T/.9)):0;
      if(away<1){ const cx=tipX+away*420, cy=tipY; if(st!==1) shadow(cx+(250-CAN.tx)*CAN.s,BY+16,95,.32*(1-away));
        fx.save(); fx.translate(cx,cy); fx.rotate(tilt); fx.globalAlpha=1-away*.6; fx.drawImage(A.can,-CAN.tx*CAN.s,-CAN.ty*CAN.s,CAN.w*CAN.s,CAN.h*CAN.s); fx.restore(); }
      // الماي
      const floor=Y(SY)-4; fx.lineCap='round';
      for(let i=drops.length;i--;){ const d=drops[i]; d.vy+=d.gr*dt*fast; d.x+=d.vx*dt*fast; d.y+=d.vy*dt*fast;
        if(d.y>=floor&&d.vy>0){ wet+=.012; if(Math.random()<.5) splash.push({x:d.x,y:floor,vx:(Math.random()-.5)*130,vy:-60-Math.random()*130,l:0}); drops.splice(i,1); continue; }
        fx.strokeStyle='rgba(214,236,255,.9)'; fx.lineWidth=4.2; fx.beginPath(); fx.moveTo(d.x-d.vx*.02,d.y-d.vy*.02); fx.lineTo(d.x,d.y); fx.stroke(); dot(d.x,d.y,2.2,'#fff'); }
      for(let i=splash.length;i--;){ const p=splash[i]; p.l+=dt; p.vy+=900*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.l>.35){ splash.splice(i,1); continue; } dot(p.x,p.y,2.4,'rgba(225,242,255,'+(1-p.l/.35)+')'); }
      fx.restore();
      if(st===0&&n<3){ const x=sx0+(REST[0]+150)*s, y=sy0+(REST[1]+10)*s; hand.style.transform='translate('+(L+x).toFixed(1)+'px,'+y.toFixed(1)+'px)'; if(!still){ const u=(t%1.5)/1.5; for(const v of [u-.3,u-.48]) if(v>0&&v<.52){ const a=1-v/.52; fx.lineWidth=2.6; fx.strokeStyle='rgba(255,255,255,'+a+')'; fx.beginPath(); fx.arc(x,y-4,8+(1-a)*34,0,7); fx.stroke(); } } }
      fire.draw(fx,dt);
    },size);
    return S;
  }
  /* ========== فجر 2/1: وياج بالطريق: خمس محطات تنفتح حسب قربها من السليمانية (أو بالوقت) ========== */
  function roadPhoto(o={}){
    const VOICE='media/d18-voice-mix.mp3'; // صوت أحمد والموسيقى ناصية وراه (بالآيفون ما ينحكم بمستوى الصوت، فمخلوطين بملف واحد)
    const KEY='a30-road', SULI=[35.561,45.431], FAR=268;
    const NEAR=[1e9,230,150,75,14];           // المحطة تنفتح من تصير المسافة للسليمانية أقل (كيلو)
    const WGEO=[0,75,150,240,420], WNO=[0,75,150,240,330]; // وبالدقايق من «يلا نسافر». نفس مواعيد إشعارات المحطات (موقّت a30-road بالمخزن)، فمن يجي الإشعار المحطة مفتوحة
    const ENV='<svg viewBox="0 0 32 24" aria-hidden="true"><rect x="1.5" y="1.5" width="29" height="21" rx="3"/><path class="f" d="M2.5 3.5L16 14 29.5 3.5"/></svg>';
    const CAR='<svg viewBox="0 0 34 22" aria-hidden="true"><path d="M6 14l2-7c.5-1.7 2-3 4-3h9c1.8 0 3.4 1 4.2 2.6L28 12l3 1.5c1 .5 1.5 1.4 1.5 2.5v2H2v-2c0-1.1.9-2 2-2z"/><circle cx="9" cy="18" r="3.2"/><circle cx="25" cy="18" r="3.2"/></svg>';
    const ORD=['الأولى','الثانية','الثالثة','الرابعة','الخامسة'];
    const ST=[
      {img:'d18-s1.jpg', box:[11,19,89,81], head:'المحطة الأولى', sub:'بغداد', html:'<p class="rd-main">أستودعج الله<br>الذي لا تضيع<br>ودائعه</p><p class="rd-sign">أحمد ♥</p><p class="rd-small">ارجعي افتحيني بالطريق، اكو هدايا تنتظرج،<br>ويوصلج إشعار بكل محطة</p>'},
      {img:'d18-s2.jpg', box:[12,16,88,84], head:'المحطة الثانية', sub:'أول الطريق', html:'<p class="rd-main xl">من هسه<br>اشتاقيتلج</p><p class="rd-sign">أحمد ♥</p>'},
      {img:'d18-s3.jpg', box:[18,15,84,87], head:'المحطة الثالثة', sub:'نص الطريق', html:'<p class="rd-main sm">تتذكرين البارحة<br>شكد جان حلو؟<br>شنو أحلى شي<br>تتذكرينه؟</p><div class="rd-reply"></div>'},
      {img:'d18-s4.jpg', box:[20,22,85,70], head:'المحطة الرابعة', sub:'أول ما تبين الجبال', html:'<img class="rd-two" src="media/d18-heart.webp" alt="أحمد وعذراء بقلب واحد" draggable="false"><p class="rd-main sm">الجبل عالي،<br>وحبج أعلى</p>'},
      {img:'d18-s5.jpg', box:[16,33,91,83], head:'وصلتي السليمانية', sub:'', html:'<p class="rd-main red">أحمد ♥ عذراء</p><p class="rd-line">الحمد لله على سلامتج</p>'+(VOICE?'<button type="button" class="rd-play"><i></i><span>اسمعي صوتي</span></button>':'<p class="rd-line">السليمانية حلوة بجبالها،<br>بس اليوم صارت أحلى لأن إنتِ بيها</p>')+'<div class="rd-reply"></div>'}
    ];
    const load=()=>{ try{ const v=JSON.parse(localStorage.getItem(KEY)); return v&&v.t?v:null; }catch(e){ return null; } };
    const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(st)); }catch(e){}
      try{ caches.open('athraa-v1').then(c=>c.put('road-n',new Response(String(st.open.length?Math.max(...st.open)+1:0)))).catch(()=>{}); }catch(e){} }; // لآخر محطة فتحتها، يقراها sw.js من يجي الإشعار
    let unwake=()=>{}, vid=null, flyT=null, vurls={}, vi=-1, mode='';   // mode: road الطريق يمشي، card البطاقة مفتوحة
    let st=load(), view=-1, geo=st&&st.no?'no':'', dist=null, watch=null, timer=null, flashT=null, voice=null, opening=false, flying=false;
    const cleanup=()=>{ unwake(); vid&&vid.pause(); clearTimeout(flyT); Object.values(vurls).forEach(u=>u&&URL.revokeObjectURL(u)); if(watch!==null) navigator.geolocation.clearWatch(watch); watch=null; clearInterval(timer); clearTimeout(flashT); if(voice){ voice.pause(); voice=null; } };
    const S=shell('وياج بالطريق',
      '<div class="rd-stage"><img class="rd-pos" alt=""><video class="rd-vid" muted playsinline loop preload="auto" disablepictureinpicture aria-hidden="true"></video><img class="rd-bg" alt=""><div class="rd-box"></div></div>'+
      '<canvas class="rd-snow" aria-hidden="true"></canvas>'+
      '<div class="rd-intro"><h2>وياج بالطريق</h2><div><p class="rd-lead">سبقتج للطريق،<br>وخبيت إلج هدايا بيه</p><button type="button" class="rd-btn rd-go">يلا نسافر</button><p class="rd-note">من تصعدين السيارة دوسي «يلا نسافر».<br>إذا سألج التلفون عن موقعج دوسي «سماح»، حتى تنفتح الهدايا ويه الطريق. موقعج يبقى بتلفونج.</p></div></div>'+
      '<nav class="rd-road" aria-label="محطات الطريق"><i class="rd-dash"></i><b class="rd-car">'+CAR+'</b>'+ST.map((s,i)=>'<button type="button" class="rd-env" style="--i:'+i+'">'+ENV+'</button>').join('')+'</nav>'+
      '<p class="rd-status" role="status"></p>'+
      '<div class="rd-seal"><p class="rd-new"></p><button type="button" class="rd-letter" aria-label="افتحي الظرف"><span class="rd-fly"><i class="rd-in"></i><i class="rd-flap"></i><span class="rd-slot"><b class="rd-paper"><em></em><small></small></b></span><img class="rd-front" src="media/d18-env-front.webp" alt="" draggable="false"><img class="rd-shut" src="media/d18-env.webp" alt="" draggable="false"></span></button><p class="rd-sm">دوسي على الختم</p></div>'+
      '<button type="button" class="rd-on"><b>نكمل الطريق</b><span></span></button>'+
      HAND, ()=>{ cleanup(); o.onClose&&o.onClose(); });
    const el=S.el, $=q=>el.querySelector(q);
    el.classList.add('rd');
    const stage=$('.rd-stage'), bg=$('.rd-bg'), box=$('.rd-box'), pos=$('.rd-pos'), more=$('.rd-on'), status=$('.rd-status'), hand=$('.dw-hand'), car=$('.rd-car'), snow=$('.rd-snow'), envs=[...el.querySelectorAll('.rd-env')];
    vid=$('.rd-vid'); vid.muted=true;
    const sx=snow.getContext('2d');
    let W=0,H=0,K=1,flakes=[];

    const mins=()=>st?(Date.now()-st.t)/6e4:0;
    const km=(a,b)=>{ const r=Math.PI/180, h=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2; return 12742*Math.asin(Math.sqrt(h)); };
    const fresh=()=>st?[0,1,2,3,4].find(i=>i<st.n&&!st.open.includes(i)):undefined;
    const dur=m=>{ m=Math.max(5,Math.ceil(m/5)*5); const h=Math.floor(m/60), r=m%60;
      const a=h===1?'ساعة':h===2?'ساعتين':h?h+' ساعات':'', b=!r?'':r===15?(h?'ربع':'ربع ساعة'):r===30?(h?'نص':'نص ساعة'):r+(r<=10?' دقايق':' دقيقة'); return [a,b].filter(Boolean).join(' و'); };

    function progress(){
      if(!st||st.n>=5) return st?1:0;
      const i=st.n, w=geo==='no'?WNO:WGEO; let f;
      if(dist!==null){ const a=i===1?FAR:NEAR[i-1], b=NEAR[i]; f=(a-dist)/(a-b); } else f=(mins()-w[i-1])/(w[i]-w[i-1]);
      return (i-1+clamp(f,0,.92))/4;
    }
    function text(){
      const f=fresh();
      if(f!==undefined) return f===view&&mode!=='road'?'':'اكو هدية تنتظرج، دوسي على الظرف اللي يضوي';
      if(st.n>=5) return 'وصلتي لآخر هدية ♥';
      const left=5-st.n, what=left===1?'هدية وحدة':left===2?'هديتين':left+' هدايا';
      const when=dist!==null?'بعد حوالي '+Math.max(5,Math.round((dist-NEAR[st.n])*1.25/5)*5)+' كيلو':'بعد '+dur((geo==='no'?WNO:WGEO)[st.n]-mins());
      return 'بعد إلج '+what+'، الجاية '+when;
    }
    function point(){
      const t=el.classList.contains('is-intro')?$('.rd-go'):el.classList.contains('is-sealed')?(opening||flying?null:$('.rd-letter')):(fresh()!==undefined?envs[fresh()]:view===4&&!st.heard?box.querySelector('.rd-play'):null);
      if(!t){ hand.classList.remove('on'); return; }
      const r=t.getBoundingClientRect(), b=el.getBoundingClientRect();
      hand.style.left=(r.left-b.left+r.width/2)+'px'; hand.style.top=(r.top-b.top+r.height*(t.classList.contains('rd-env')?.6:t.classList.contains('rd-letter')?.8:.55))+'px'; hand.classList.add('on');
    }
    function draw(){
      if(!st) return point();
      envs.forEach((b,i)=>{ const k=i>=st.n?'lock':st.open.includes(i)?'open':'ready'; b.classList.remove('e-lock','e-open','e-ready'); b.classList.add('e-'+k); b.classList.toggle('e-cur',i===view);
        b.setAttribute('aria-label','المحطة '+ORD[i]+(k==='lock'?'، مقفولة':'، مفتوحة')); });
      car.style.setProperty('--p',progress().toFixed(3));
      const tx=text(), next=mode==='card'&&st.n<5&&fresh()===undefined&&!el.classList.contains('is-sealed');
      more.querySelector('span').textContent=next?tx:''; more.hidden=!next||!!flashT;
      if(!flashT) status.textContent=next||el.classList.contains('is-sealed')?'':tx;
      status.hidden=!status.textContent;
      point();
    }
    const flash=m=>{ clearTimeout(flashT); status.textContent=m; status.hidden=false; more.hidden=true; flashT=setTimeout(()=>{ flashT=null; draw(); },2200); };
    function evaluate(){
      if(!st) return;
      const w=geo==='no'?WNO:WGEO, m=mins(); let n=st.n;
      for(let i=1;i<5;i++) if(m>=w[i]||(dist!==null&&dist<=NEAR[i])) n=Math.max(n,i+1);
      if(n!==st.n){ st.n=n; save(); S.ch.chord(); try{ navigator.vibrate&&navigator.vibrate(30); }catch(e){} if(mode==='road'&&!opening&&!el.classList.contains('is-sealed')&&fresh()!==undefined) return show(fresh()); }
      draw();
    }

    /* جوابها وزر الوصول: يوصلن لأحمد بنفس طريق المربعات */
    function reply(i){
      const r=box.querySelector('.rd-reply'); if(!r) return;
      const done=h=>{ r.innerHTML=h; };
      const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
      if(i===2){
        if(st.ans) return done('<p class="rd-line">'+esc(st.ans)+'</p><p class="rd-small">أحمد راح يقرا جوابج ♥</p>');
        done('<textarea class="rd-ans" rows="3" maxlength="800" aria-label="جوابج" placeholder="اكتبي جوابج هنا…"></textarea><button type="button" class="rd-btn rd-send">دزيه لأحمد</button>');
        const t=r.querySelector('textarea'), b=r.querySelector('button');
        b.onclick=async()=>{ const v=t.value.trim(); if(!v){ t.focus(); flash('اكتبي الجواب أول'); return; }
          b.disabled=true; b.textContent='ديوصل…'; try{ if(window.usBox) await window.usBox(33,v,b); }catch(e){}
          st.ans=v; save(); if(view===2) reply(2); };
        return;
      }
      if(st.here) return done('<p class="rd-small">أحمد عرف إنج وصلتي ♥</p>');
      done('<button type="button" class="rd-btn rd-here">وصلت بالسلامة</button>');
      const b=r.querySelector('button');
      b.onclick=async()=>{ b.disabled=true; S.ch.chord(); try{ if(window.usBox) await window.usBox(34,'وصلت بالسلامة ♥',b); }catch(e){} st.here=true; save(); if(view===4) reply(4); };
    }
    /* كلشي ينزل للتلفون من أول لمسة ويبقى محفوظ، حتى يشتغل بالطريق لو النت ضعيف */
    let vurl=VOICE, warmed=false;
    const keep=async(u,type)=>{ let c=null, r=null; const key=u+'?k=1'; try{ c=await caches.open('athraa-v1'); r=await c.match(key); }catch(e){}
      if(!r){ r=await fetch(u); if(!r.ok||r.status!==200) throw 0; if(c) c.put(key,r.clone()).catch(()=>{}); }
      return URL.createObjectURL(new Blob([await r.arrayBuffer()],{type})); };
    async function warm(){ if(warmed) return; warmed=true;
      try{ vurls.a=vurl=await keep(VOICE,'audio/mpeg'); }catch(e){ warmed=false; }
      ['s2','s3','s4','s5','v2','v3','v4','v5'].forEach(n=>{ new Image().src='media/d18-'+n+'.jpg'; }); new Image().src='media/d18-heart.webp';
      const from=Math.max(0,vi);
      for(let k=0;k<5;k++){ const i=(from+k)%5; if(!vurls[i]) try{ vurls[i]=await keep('media/d18-v'+(i+1)+'.mp4','video/mp4');
        if(vi===i&&mode==='road'&&!vid.classList.contains('on')&&vid.readyState<2){ vid.src=vurls[i]; if(!still) vid.play().catch(()=>{}); } }catch(e){ warmed=false; } } }
    /* الطريق اللي يمشي: لقطة لكل مرحلة، من شمس بغداد لثلج الجبال */
    vid.addEventListener('playing',()=>vid.classList.add('on'));
    function road(i){
      mode='road'; el.classList.add('is-road'); el.classList.remove('is-shown','is-arrived');
      if(vi!==i){ vi=i; vid.classList.remove('on'); pos.src='media/d18-v'+(i+1)+'.jpg'; vid.src=vurls[i]||'media/d18-v'+(i+1)+'.mp4'; }
      if(!still) vid.play().catch(()=>{});
    }
    function drive(){ view=-1; el.classList.remove('is-sealed','is-opening'); road(Math.min(st.n,5)-1); draw(); }
    function playVoice(){
      const b=box.querySelector('.rd-play'); if(!b) return;
      const label=b.querySelector('span');
      const stop=()=>{ if(!voice) return; voice.pause(); voice=null; b.classList.remove('on'); label.textContent='اسمعي صوتي'; o.hold&&o.hold(false); };
      b.onclick=()=>{ if(voice){ stop(); return; } o.hold&&o.hold(true); voice=new Audio(vurl); st.heard=1; save(); point(); voice.onended=stop; voice.onerror=stop; b.classList.add('on'); label.textContent='وگّفي'; voice.play().catch(stop); };
    }
    function show(i){
      view=i; const s=ST[i], opened=st.open.includes(i);
      if(voice){ voice.pause(); voice=null; o.hold&&o.hold(false); }
      bg.src='media/'+s.img; $('.rd-new').textContent=i?'محطة جديدة وصلتيلها':'أول هدية إلج';
      $('.rd-paper em').textContent=s.head; $('.rd-paper small').textContent=s.sub;
      const [l,t,r,b]=s.box; box.style.left=l+'%'; box.style.top=t+'%'; box.style.width=(r-l)+'%'; box.style.height=(b-t)+'%';
      box.innerHTML='<p class="rd-head">'+s.head+'</p>'+(s.sub?'<p class="rd-sub">'+s.sub+'</p>':'')+s.html;
      el.classList.remove('is-opening','is-shown'); el.classList.toggle('is-sealed',!opened); el.classList.toggle('is-arrived',opened&&i===4);
      if(opened){ mode='card'; el.classList.remove('is-road'); vid.pause(); }
      else { road(i); const f=$('.rd-fly'), first=!st.open.length; flying=true; f.style.animation='none'; void f.offsetWidth; f.style.animation=''; f.style.setProperty('--d',first?'1.1s':'.35s'); clearTimeout(flyT); flyT=setTimeout(()=>{ flying=false; point(); },still?50:first?2300:1550); }
      stage.classList.toggle('rd-drift',opened&&i!==2&&i!==4);
      reply(i); playVoice(); draw();
    }
    const startGeo=()=>{
      if(watch!==null) return;
      if(!navigator.geolocation){ geo='no'; return evaluate(); }
      watch=navigator.geolocation.watchPosition(p=>{ if(p.coords.accuracy>8000) return; geo='ok'; if(st.no){ st.no=0; save(); } dist=km([p.coords.latitude,p.coords.longitude],SULI); evaluate(); },
        e=>{ if(e.code===1){ geo='no'; st.no=1; save(); evaluate(); } }, {maximumAge:60000, timeout:60000});
    };
    const go=()=>{ if(!voice&&o.onTouch) o.onTouch(); startGeo(); warm(); };

    $('.rd-go').onclick=()=>{ st={t:Date.now(),n:1,open:[]}; save(); el.classList.remove('is-intro'); go(); o.begin&&o.begin(); S.ch.note(523.3); show(0); };
    /* الختم ينكسر، الغطا ينفتح، البطاقة تصعد من الظرف، وبعدها نصير بمكان المحطة */
    $('.rd-letter').onclick=()=>{
      if(opening) return; opening=true; flying=false; clearTimeout(flyT); go(); S.ch.note(392); el.classList.add('is-opening'); point();
      setTimeout(()=>S.ch.chord(),still?0:520);
      setTimeout(()=>{ mode='card'; if(!st.open.includes(view)) st.open.push(view); save(); el.classList.remove('is-road'); el.classList.add('is-shown'); el.classList.toggle('is-arrived',view===4); stage.classList.toggle('rd-drift',view!==2&&view!==4); },still?60:1750);
      setTimeout(()=>{ opening=false; el.classList.remove('is-sealed','is-opening'); vid.pause(); draw(); setTimeout(point,700); },still?120:2450);
    };
    more.onclick=()=>{ if(opening) return; go(); S.ch.note(523.3); drive(); };
    envs.forEach((b,i)=>b.onclick=()=>{
      if(!st||opening) return; go();
      if(i>=st.n){ b.classList.remove('e-no'); void b.offsetWidth; b.classList.add('e-no'); flash('بعدج ما وصلتيله'); return; }
      clearTimeout(flashT); flashT=null; S.ch.note(SCALE[5+i]); show(i);
    });
    el.addEventListener('pointerup',e=>{ if(st&&!e.target.closest('.dw-x')) go(); });

    const size=()=>{
      W=el.clientWidth; H=el.clientHeight; K=Math.min(devicePixelRatio||1,2);
      const w=Math.max(W,H*9/16), h=w*16/9;
      stage.style.width=w+'px'; stage.style.height=h+'px'; stage.style.left=(W-w)/2+'px'; stage.style.top=(H-h)/2+'px';
      el.style.setProperty('--u',(w/1080)+'px');
      snow.width=W*K; snow.height=H*K;
      const R=rng(7); flakes=Array.from({length:still?40:110},()=>({x:R()*W,y:R()*H,r:1+R()*2.6,v:18+R()*40,s:R()*6.28}));
      point();
    };
    more.hidden=true;
    if(!st){ el.classList.add('is-intro'); bg.src='media/d18-road.jpg'; size(); point(); }
    else { size(); const f=fresh(); if(f!==undefined) show(f); else if(st.n>=5) show(4); else drive(); evaluate(); warm(); }
    /* رجعت للتطبيق أو جاية من إشعار محطة: يطلع ظرفها وحده (إلا إذا دتكتب جواب) */
    const wake=e=>{ if(document.hidden||!st||(e.type==='message'&&e.data!=='a30-open:dawn')) return; evaluate(); const f=fresh(), t=box.querySelector('textarea');
      if(e.type==='message'&&f!==undefined&&!opening&&!voice&&!el.classList.contains('is-sealed')&&!(t&&t.value.trim())) show(f); else if(mode==='road'&&!still) vid.play().catch(()=>{}); };
    document.addEventListener('visibilitychange',wake); navigator.serviceWorker&&navigator.serviceWorker.addEventListener('message',wake);
    unwake=()=>{ document.removeEventListener('visibilitychange',wake); navigator.serviceWorker&&navigator.serviceWorker.removeEventListener('message',wake); };
    timer=setInterval(evaluate,15000);
    document.fonts&&document.fonts.ready.then(point); setTimeout(point,600);
    S.run((t,dt)=>{
      sx.setTransform(K,0,0,K,0,0); sx.clearRect(0,0,W,H);
      if(!el.classList.contains('is-arrived')) return;
      sx.fillStyle='rgba(255,255,255,.72)';
      for(const f of flakes){ if(!still){ f.y+=f.v*dt; f.x+=Math.sin(t+f.s)*12*dt; if(f.y>H+4){ f.y=-4; } } sx.beginPath(); sx.arc(f.x,f.y,f.r,0,7); sx.fill(); }
    },size);
  }
  return {roadPhoto,plantPhoto,glassPhoto,calPhoto,kitePhoto,globePhoto,lockPhoto,boxPhoto,starPhoto,cupPhoto,safePhoto,birdPhoto,candlePhoto,sky,sunrise,rose,rosePhoto,sunPhoto,winPhoto,witherPhoto,bloomPhoto,lanternPhoto,pearlPhoto};
})();
