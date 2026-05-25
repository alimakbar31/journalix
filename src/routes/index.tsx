import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Journalix — Best Free AI Journal App | AI Journaling That Actually Works" },
      {
        name: "description",
        content:
          "Journalix is the best free AI journal app. Write daily entries and get AI responses inspired by Kobe Bryant, Oprah, Serena & more. Start your AI journal free — no card needed.",
      },
      { name: "keywords", content: "AI journal, AI journal app, best AI journal, free AI journal, AI journaling, AI diary, smart journal app" },
      { property: "og:title", content: "Journalix — Best Free AI Journal App" },
      { property: "og:description", content: "The AI journal app that responds in the voice of Kobe, Oprah, Serena & more. Free to start. No card needed." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Outfit:wght@300;400;500;600&display=swap" },
    ],
  }),
});

const CSS = `
.jlx *,.jlx *::before,.jlx *::after{box-sizing:border-box;margin:0;padding:0}
.jlx{
  --bg:#07070a;--s1:#0f0f14;--s2:#161620;--card:#13131a;
  --border:rgba(255,255,255,.07);--border2:rgba(255,255,255,.12);
  --gold:#e8b84b;--gold2:#f5d080;--golddim:#a07828;
  --white:#f5f0e8;--muted:#5c5c70;--muted2:#9090a8;--text:#d0ccC4;
  background:var(--bg);color:var(--text);font-family:'Outfit',sans-serif;font-size:16px;line-height:1.6;
  min-height:100vh;overflow-x:hidden;display:block;
}
.jlx a{text-decoration:none;color:inherit}
.jlx button{cursor:pointer;font-family:'Outfit',sans-serif;background:none;border:none;color:inherit}

.jlx nav.jlx-nav{position:sticky;top:0;left:0;right:0;z-index:500;display:flex;align-items:center;justify-content:space-between;padding:0 48px;height:64px;background:rgba(7,7,10,.9);backdrop-filter:blur(20px);border-bottom:1px solid var(--border)}
.jlx .nav-logo{display:flex;align-items:center;gap:10px}
.jlx .nav-logo-mark{width:32px;height:32px;background:var(--gold);border-radius:7px;display:grid;place-items:center;font-size:16px;color:#07070a}
.jlx .nav-logo-text{font-family:'Playfair Display',serif;font-weight:700;font-size:1.15rem;color:var(--white)}
.jlx .nav-links{display:flex;gap:28px;list-style:none;position:absolute;left:50%;transform:translateX(-50%)}
.jlx .nav-links a{font-size:.85rem;color:var(--muted2);transition:color .2s;cursor:pointer}
.jlx .nav-links a:hover{color:var(--white)}
.jlx .nav-right{display:flex;align-items:center;gap:10px}
.jlx .btn-ghost{background:none;border:1px solid var(--border2);color:var(--text);padding:8px 18px;border-radius:8px;font-size:.85rem;transition:.2s;display:inline-block}
.jlx .btn-ghost:hover{border-color:var(--gold);color:var(--white)}
.jlx .btn-gold{background:var(--gold);border:none;color:#07070a;padding:9px 20px;border-radius:8px;font-size:.85rem;font-weight:600;transition:.2s;display:inline-block}
.jlx .btn-gold:hover{background:var(--gold2);transform:translateY(-1px);box-shadow:0 6px 24px rgba(232,184,75,.25)}

.jlx .hero{position:relative;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:120px 24px 60px;overflow:hidden}
.jlx .hero-mesh{position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse 60% 50% at 50% -10%,rgba(232,184,75,.13) 0%,transparent 70%),radial-gradient(ellipse 40% 40% at 80% 80%,rgba(80,100,232,.05) 0%,transparent 60%)}
.jlx .hero-grid{position:absolute;inset:0;z-index:0;background-image:linear-gradient(rgba(255,255,255,.022) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.022) 1px,transparent 1px);background-size:60px 60px;mask-image:radial-gradient(ellipse 80% 60% at 50% 50%,black 40%,transparent 100%)}
.jlx .hero-inner{position:relative;z-index:1;max-width:920px}
.jlx .hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(232,184,75,.08);border:1px solid rgba(232,184,75,.25);border-radius:100px;padding:6px 16px;font-size:.76rem;font-weight:500;color:var(--gold);margin-bottom:28px;letter-spacing:.04em}
.jlx .live-dot{width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 8px var(--gold);animation:jlxPulse 2s ease infinite}
.jlx h1.jlx-h1{font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(2.6rem,7vw,5rem);line-height:1.08;letter-spacing:-.03em;color:var(--white);margin-bottom:10px}
.jlx h1.jlx-h1 .gold{color:var(--gold)}
.jlx h1.jlx-h1 .italic{font-style:italic}
.jlx .hero-byline{font-size:clamp(1rem,2vw,1.2rem);color:var(--muted2);font-weight:300;margin-bottom:36px;line-height:1.65}
.jlx .hero-byline strong{color:var(--text);font-weight:500}
.jlx .hero-cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.jlx .btn-hero{padding:14px 34px;font-size:1rem;font-weight:600;border-radius:10px}
.jlx .btn-hero-ghost{background:none;border:1px solid var(--border2);color:var(--text);padding:14px 28px;font-size:1rem;border-radius:10px;transition:.2s;display:inline-block;cursor:pointer}
.jlx .btn-hero-ghost:hover{border-color:var(--gold);color:var(--white)}
.jlx .hero-note{margin-top:14px;font-size:.78rem;color:var(--muted)}
.jlx .hero-stars{display:flex;align-items:center;gap:10px;justify-content:center;margin-top:8px}
.jlx .stars-gold{color:var(--gold);font-size:.9rem;letter-spacing:2px}
.jlx .stars-text{font-size:.78rem;color:var(--muted2)}

.jlx .marquee-wrap{padding:32px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);background:var(--s1);overflow:hidden;position:relative;z-index:1}
.jlx .marquee-label{text-align:center;font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}
.jlx .marquee-track{display:flex;width:max-content;animation:jlxScroll 30s linear infinite}
.jlx .mq-item{display:flex;align-items:center;gap:14px;padding:0 26px;white-space:nowrap}
.jlx .mq-name{font-family:'Playfair Display',serif;font-size:1rem;font-weight:700;color:var(--muted2)}
.jlx .mq-dot{width:5px;height:5px;border-radius:50%;background:var(--golddim);flex-shrink:0}

.jlx .personas{padding:110px 24px;max-width:1160px;margin:0 auto;position:relative;z-index:1}
.jlx .eyebrow{font-size:.7rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);text-align:center;margin-bottom:14px}
.jlx .sec-title{font-family:'Playfair Display',serif;font-size:clamp(2rem,5vw,3.4rem);font-weight:900;color:var(--white);text-align:center;letter-spacing:-.025em;line-height:1.1;margin-bottom:16px}
.jlx .sec-title .italic{font-style:italic;color:var(--gold)}
.jlx .sec-sub{text-align:center;color:var(--muted2);font-size:1rem;max-width:520px;margin:0 auto 64px;line-height:1.7;font-weight:300}
.jlx .persona-ui{display:grid;grid-template-columns:290px 1fr;gap:24px;align-items:start}
.jlx .persona-list{display:flex;flex-direction:column;gap:8px}
.jlx .p-btn{display:flex;align-items:center;gap:13px;background:var(--card);border:1px solid var(--border);border-radius:12px;padding:13px 15px;text-align:left;transition:.25s;position:relative;overflow:hidden;width:100%}
.jlx .p-btn::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--gold);transform:scaleY(0);transition:transform .25s;border-radius:3px 0 0 3px}
.jlx .p-btn.active,.jlx .p-btn:hover{border-color:rgba(232,184,75,.3);background:rgba(232,184,75,.05);transform:translateX(3px)}
.jlx .p-btn.active::before{transform:scaleY(1)}
.jlx .p-av{width:42px;height:42px;border-radius:9px;flex-shrink:0;display:grid;place-items:center;font-size:19px}
.jlx .p-name{font-size:.88rem;font-weight:600;color:var(--white);margin-bottom:2px}
.jlx .p-role{font-size:.72rem;color:var(--muted);line-height:1.3}
.jlx .p-badge{margin-left:auto;font-size:.62rem;font-weight:600;letter-spacing:.07em;background:rgba(232,184,75,.1);color:var(--gold);border:1px solid rgba(232,184,75,.2);border-radius:100px;padding:3px 8px;white-space:nowrap;flex-shrink:0}

.jlx .p-card{background:var(--card);border:1px solid var(--border2);border-radius:20px;padding:36px;min-height:420px;position:relative;overflow:hidden;animation:jlxCardIn .35s ease both}
.jlx .card-glow{position:absolute;top:-60px;right:-60px;width:260px;height:260px;border-radius:50%;filter:blur(80px);pointer-events:none;opacity:.14}
.jlx .card-top{display:flex;align-items:center;gap:16px;margin-bottom:28px}
.jlx .card-av{width:58px;height:58px;border-radius:13px;display:grid;place-items:center;font-size:26px;border:1px solid var(--border2)}
.jlx .card-name{font-family:'Playfair Display',serif;font-size:1.25rem;font-weight:700;color:var(--white)}
.jlx .card-role{font-size:.79rem;color:var(--muted2);margin-top:2px}
.jlx .card-verified{margin-left:auto;display:flex;align-items:center;gap:6px;font-size:.73rem;color:var(--gold);background:rgba(232,184,75,.08);border:1px solid rgba(232,184,75,.2);padding:5px 12px;border-radius:100px;white-space:nowrap}
.jlx .journal-block{background:var(--s2);border:1px solid var(--border);border-radius:12px;padding:17px 19px;margin-bottom:14px}
.jlx .block-label{font-size:.66rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:8px}
.jlx .block-text{font-family:'Playfair Display',serif;font-style:italic;font-size:.92rem;color:var(--text);line-height:1.72}
.jlx .response-block{border:1px solid rgba(232,184,75,.2);background:rgba(232,184,75,.04);border-radius:12px;padding:19px}
.jlx .resp-label{display:flex;align-items:center;gap:7px;font-size:.66rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);margin-bottom:10px}
.jlx .resp-dot{width:6px;height:6px;border-radius:50%;background:var(--gold);animation:jlxPulse 2s ease infinite}
.jlx .resp-text{font-size:.9rem;color:var(--text);line-height:1.78}
.jlx .resp-text strong{color:var(--white);font-weight:600}
.jlx .card-footer{margin-top:18px;font-size:.77rem;color:var(--muted2)}
.jlx .card-footer a{color:var(--gold);font-weight:500;cursor:pointer}

.jlx .features{padding:100px 24px;background:var(--s1);border-top:1px solid var(--border)}
.jlx .features-inner{max-width:1100px;margin:0 auto}
.jlx .feat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.jlx .feat{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:28px;transition:.25s}
.jlx .feat:hover{border-color:rgba(232,184,75,.22);transform:translateY(-3px)}
.jlx .feat.span2{grid-column:span 2;background:linear-gradient(135deg,rgba(232,184,75,.07) 0%,var(--card) 60%);border-color:rgba(232,184,75,.14)}
.jlx .feat-icon{width:44px;height:44px;background:rgba(232,184,75,.08);border-radius:10px;display:grid;place-items:center;font-size:21px;margin-bottom:17px}
.jlx .feat h3{font-family:'Playfair Display',serif;font-size:1rem;font-weight:700;color:var(--white);margin-bottom:8px}
.jlx .feat p{font-size:.87rem;color:var(--muted2);line-height:1.65;font-weight:300}
.jlx .span2-inner{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:14px}
.jlx .demo-box{background:var(--s2);border:1px solid var(--border);border-radius:10px;padding:15px}
.jlx .demo-row{font-size:.81rem;line-height:1.6;margin-bottom:9px;padding:9px 11px;border-radius:7px}
.jlx .demo-row.u{background:rgba(255,255,255,.04);color:var(--text)}
.jlx .demo-row.a{color:var(--muted2);font-style:italic}
.jlx .demo-row.a span{color:var(--gold);font-style:normal;font-weight:600}

.jlx .how{padding:110px 24px;max-width:1100px;margin:0 auto;position:relative;z-index:1}
.jlx .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin-top:60px;position:relative}
.jlx .steps::before{content:'';position:absolute;top:28px;left:calc(16.67% + 20px);right:calc(16.67% + 20px);height:1px;background:linear-gradient(90deg,var(--border) 0%,var(--gold) 50%,var(--border) 100%);z-index:0}
.jlx .step{text-align:center;padding:0 24px;position:relative;z-index:1}
.jlx .step-n{width:56px;height:56px;border-radius:50%;border:1px solid var(--border2);background:var(--card);display:grid;place-items:center;margin:0 auto 22px;position:relative}
.jlx .step-n::after{content:'';position:absolute;inset:-4px;border-radius:50%;border:1px solid rgba(232,184,75,.14)}
.jlx .step-num{font-family:'Playfair Display',serif;font-size:1.2rem;font-weight:700;color:var(--gold)}
.jlx .step h4{font-family:'Playfair Display',serif;font-size:1.05rem;font-weight:700;color:var(--white);margin-bottom:10px}
.jlx .step p{font-size:.87rem;color:var(--muted2);line-height:1.65;font-weight:300}

.jlx .testis{padding:100px 24px;background:var(--s1);border-top:1px solid var(--border)}
.jlx .testis-inner{max-width:1100px;margin:0 auto}
.jlx .testi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:52px}
.jlx .testi{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:28px}
.jlx .t-stars{color:var(--gold);font-size:.85rem;letter-spacing:2px;margin-bottom:14px}
.jlx .testi blockquote{font-family:'Playfair Display',serif;font-style:italic;font-size:.93rem;color:var(--text);line-height:1.75;margin-bottom:20px}
.jlx .t-footer{display:flex;align-items:center;gap:10px}
.jlx .t-av{width:38px;height:38px;border-radius:50%;background:var(--s2);border:1px solid var(--border2);display:grid;place-items:center;font-size:16px;flex-shrink:0}
.jlx .t-name{font-size:.84rem;font-weight:600;color:var(--white)}
.jlx .t-role{font-size:.72rem;color:var(--muted)}

.jlx .cta{padding:120px 24px;text-align:center;position:relative;overflow:hidden}
.jlx .cta-glow{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:600px;height:400px;background:radial-gradient(ellipse,rgba(232,184,75,.09) 0%,transparent 70%);pointer-events:none}
.jlx .cta h2{font-family:'Playfair Display',serif;font-size:clamp(2rem,5vw,3.4rem);font-weight:900;color:var(--white);max-width:640px;margin:0 auto 18px;line-height:1.15;letter-spacing:-.025em;position:relative;z-index:1}
.jlx .cta h2 em{font-style:italic;color:var(--gold)}
.jlx .cta p{color:var(--muted2);font-size:1rem;font-weight:300;margin-bottom:36px;position:relative;z-index:1}
.jlx .cta-note{margin-top:14px;font-size:.75rem;color:var(--muted);position:relative;z-index:1}

.jlx footer.jlx-foot{border-top:1px solid var(--border);padding:28px 48px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px}
.jlx footer.jlx-foot p{font-size:.78rem;color:var(--muted)}
.jlx .f-links{display:flex;gap:22px}
.jlx .f-links a{font-size:.78rem;color:var(--muted);transition:.2s;cursor:pointer}
.jlx .f-links a:hover{color:var(--white)}

.jlx .faq-section{padding:90px 24px;border-top:1px solid var(--border)}
.jlx .faq-inner{max-width:760px;margin:0 auto}
.jlx .faq-list{margin-top:48px;display:flex;flex-direction:column;gap:2px}
.jlx .faq-item{background:var(--card);border:1px solid var(--border);border-radius:12px;overflow:hidden;transition:.2s}
.jlx .faq-item[open]{border-color:rgba(232,184,75,.25)}
.jlx .faq-q{display:flex;align-items:center;justify-content:space-between;padding:20px 22px;font-size:.97rem;font-weight:500;color:var(--white);cursor:pointer;list-style:none;gap:12px}
.jlx .faq-q::-webkit-details-marker{display:none}
.jlx .faq-q::after{content:'+';font-size:1.2rem;color:var(--gold);flex-shrink:0;transition:.2s}
.jlx .faq-item[open] .faq-q::after{transform:rotate(45deg)}
.jlx .faq-a{padding:0 22px 20px;font-size:.9rem;color:var(--muted2);line-height:1.75;font-weight:300}

@keyframes jlxScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes jlxPulse{0%,100%{opacity:1;box-shadow:0 0 8px var(--gold)}50%{opacity:.3;box-shadow:none}}
@keyframes jlxCardIn{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:none}}

@media(max-width:900px){
  .jlx nav.jlx-nav{padding:0 20px}.jlx .nav-links{display:none}
  .jlx .persona-ui{grid-template-columns:1fr}
  .jlx .persona-list{flex-direction:row;flex-wrap:wrap}
  .jlx .p-btn{flex:1 1 calc(50% - 4px);min-width:160px}
  .jlx .feat-grid{grid-template-columns:1fr 1fr}
  .jlx .feat.span2{grid-column:span 2}
  .jlx .steps{grid-template-columns:1fr;gap:32px}.jlx .steps::before{display:none}
  .jlx .testi-grid{grid-template-columns:1fr}
  .jlx footer.jlx-foot{flex-direction:column;text-align:center}
}
@media(max-width:600px){
  .jlx .feat-grid{grid-template-columns:1fr}.jlx .feat.span2{grid-column:span 1}
  .jlx .span2-inner{grid-template-columns:1fr}
  .jlx .hero-cta{flex-direction:column;align-items:center}
}
`;

const MQ_NAMES = ["Kobe Bryant","Oprah Winfrey","Serena Williams","LeBron James","Michelle Obama","Elon Musk","Brené Brown","Cristiano Ronaldo","Maya Angelou","Simone Biles","David Goggins","Mel Robbins"];

type PKey = "kobe"|"oprah"|"serena"|"lebron"|"goggins"|"maya";

const PERSONAS: { id: PKey; em: string; bg: string; name: string; role: string; badge?: string; fullRole: string; glow: string; entryLabel: string; entry: string; respLabel: string; resp: React.ReactNode }[] = [
  { id:"kobe", em:"🏀", bg:"rgba(232,184,75,.1)", name:"Kobe Bryant", role:"Mamba Mentality · Discipline", badge:"🔥 Popular",
    fullRole:"5× NBA Champion · Mamba Mentality · Relentless Competitor", glow:"rgba(232,184,75,1)",
    entryLabel:"You wrote today", entry:'"I skipped the gym again this morning. I set the alarm, saw it go off, and just turned over. I don\'t know why I keep doing this to myself."',
    respLabel:"Kobe's response",
    resp:<>One missed morning becomes a habit. <strong>You didn't fail — you made a choice. Own it.</strong> Tonight: put your shoes by the door. Tomorrow: don't think, just stand up. That's it. <strong>The win isn't the workout. The win is not negotiating with yourself.</strong></> },
  { id:"oprah", em:"✨", bg:"rgba(180,100,220,.1)", name:"Oprah Winfrey", role:"Self-discovery · Gratitude", badge:"💜 Top Pick",
    fullRole:"Media Icon · Life Coach · Gratitude Advocate", glow:"rgba(180,100,220,1)",
    entryLabel:"Your journal entry", entry:'"I feel like I\'m doing everything for everyone else and nothing for myself. My days disappear and I can\'t remember what I even want anymore…"',
    respLabel:"Oprah's response to you",
    resp:<>What I know for sure is this: <strong>you cannot pour from an empty vessel.</strong> That emptiness you feel? It's not weakness — it's a signal. Your soul is asking you to come home to yourself. Try this tonight: write down three things that used to light you up as a child. <strong>Your wants haven't disappeared — they've been patiently waiting for you to listen.</strong></> },
  { id:"serena", em:"🎾", bg:"rgba(100,200,100,.1)", name:"Serena Williams", role:"Resilience · Mental toughness",
    fullRole:"23× Grand Slam Champion · Icon of Resilience", glow:"rgba(100,200,100,1)",
    entryLabel:"Your journal entry", entry:'"I failed a big presentation today and I feel like a fraud. Like maybe everyone was right and I don\'t actually belong here…"',
    respLabel:"Serena's response to you",
    resp:<>I've been booed on courts, doubted by experts, and written off more times than I can count. <strong>Every setback is information, not a verdict.</strong> You didn't fail — you got data. What one thing would you do differently? Write it down right now. <strong>Champions aren't defined by perfect days — they're forged on the days they get back up.</strong></> },
  { id:"lebron", em:"👑", bg:"rgba(232,80,80,.1)", name:"LeBron James", role:"Excellence · Leadership",
    fullRole:"4× NBA Champion · Entrepreneur · Leader of Leaders", glow:"rgba(232,80,80,1)",
    entryLabel:"Your journal entry", entry:'"My team isn\'t performing and I don\'t know if it\'s my leadership or just bad luck. I feel alone in trying to push things forward…"',
    respLabel:"LeBron's response to you",
    resp:<>Real leadership starts with radical honesty — with your team and with yourself. <strong>Before you point outward, ask: what energy am I bringing into the room?</strong> The best teammates I've ever had weren't the most talented; they were the most present. Have you had one real conversation with each person this week? <strong>Connection is the foundation. Start there, tonight.</strong></> },
  { id:"goggins", em:"⚡", bg:"rgba(80,160,255,.1)", name:"David Goggins", role:"Accountability · No excuses", badge:"💪 Intense",
    fullRole:"Navy SEAL · Ultra-Endurance Athlete · Author of Can't Hurt Me", glow:"rgba(80,160,255,1)",
    entryLabel:"Your journal entry", entry:'"I\'ve been skipping my morning workouts again. I set the alarm but keep hitting snooze. I don\'t understand why I can\'t get myself to do what I said I would…"',
    respLabel:"Goggins' response to you",
    resp:<>Stop negotiating with yourself at 5 AM. <strong>Your mind will give you a thousand reasons to quit — that's its job. Your job is to move anyway.</strong> Put your gym clothes next to your bed tonight. When the alarm goes, you have 5 seconds. No thinking. No bargaining. Just feet on the floor. <strong>The version of you that hits snooze is not the version that gets what it wants. Choose.</strong></> },
  { id:"maya", em:"🌿", bg:"rgba(232,184,75,.08)", name:"Maya Angelou", role:"Healing · Poetic wisdom",
    fullRole:"Poet · Author · Beloved Voice of Healing", glow:"rgba(232,184,75,.9)",
    entryLabel:"Your journal entry", entry:'"I\'ve been grieving something I can\'t quite name. Not a person — but a version of life I thought I\'d have. I feel stuck between who I was and who I don\'t know how to be…"',
    respLabel:"Maya's response to you",
    resp:<>Grief is not only for the dead. <strong>We grieve unlived lives too, and that grief deserves the same tenderness.</strong> You are not stuck — you are in a threshold, that sacred in-between space. Sit there gently. Write down one small thing that still brings you joy. <strong>Joy is an act of resistance. And you, dear one, were made to rise.</strong></> },
];

function Landing() {
  const navigate = useNavigate();
  const go = () => navigate({ to: "/auth" });
  const [active, setActive] = useState<PKey>("kobe");
  const current = PERSONAS.find(p => p.id === active)!;

  return (
    <>
      <style>{CSS}</style>
      <div className="jlx">
        <nav className="jlx-nav" aria-label="Main navigation">
          <a className="nav-logo" onClick={go} style={{cursor:"pointer"}}>
            <div className="nav-logo-mark">✦</div>
            <span className="nav-logo-text">Journalix</span>
          </a>
          <ul className="nav-links">
            <li><a href="#personas">Personas</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#how">How it works</a></li>
            <li><a onClick={go}>Pricing</a></li>
          </ul>
          <div className="nav-right">
            <button className="btn-ghost" onClick={go}>Log in</button>
            <button className="btn-gold" onClick={go}>Start free →</button>
          </div>
        </nav>

        <main>
          <section className="hero">
            <div className="hero-mesh" aria-hidden="true" />
            <div className="hero-grid" aria-hidden="true" />
            <div className="hero-inner">
              <div className="hero-badge"><div className="live-dot" />The #1 AI Journal trusted by 50,000+ daily writers</div>
              <h1 className="jlx-h1">AI Journal <span className="gold italic">that rewires</span><br/>how you think — <span className="gold">in 7 days</span></h1>
              <p className="hero-byline">Stop writing into the void. <strong>Journalix is the AI Journal</strong> that responds in the voice of <strong>Kobe, Oprah, Serena, LeBron</strong> and 46 more legends — turning every entry into clarity, momentum, and unstoppable growth. <strong>Start free in 30 seconds — no card required.</strong></p>
              <div className="hero-cta">
                <button className="btn-gold btn-hero" onClick={go}>Start my free AI Journal →</button>
                <a href="#personas" className="btn-hero-ghost">See it in action ↓</a>
              </div>
              <p className="hero-note">✓ Free forever plan  ·  ✓ No credit card  ·  ✓ Setup in 30 seconds  ·  ✓ Private & encrypted</p>
              <div className="hero-stars">
                <span className="stars-gold">★★★★★</span>
                <span className="stars-text">4.9/5 · Loved by 50,000+ journalers in 80+ countries</span>
              </div>
            </div>
          </section>

          <div className="marquee-wrap">
            <p className="marquee-label">AI responses inspired by these icons</p>
            <div style={{overflow:"hidden"}}>
              <div className="marquee-track" aria-hidden="true">
                {[...MQ_NAMES, ...MQ_NAMES].map((n,i)=>(
                  <div className="mq-item" key={i}><span className="mq-name">{n}</span><div className="mq-dot" /></div>
                ))}
              </div>
            </div>
          </div>

          <section className="personas" id="personas">
            <p className="eyebrow">✦ Celebrity & athlete AI personas</p>
            <h2 className="sec-title">Real wisdom from<br/><span className="italic">the world's greatest</span></h2>
            <p className="sec-sub">Pick an icon. Write your entry. Receive an AI response shaped by their exact philosophy, voice, and mindset — every single day.</p>
            <div className="persona-ui">
              <div className="persona-list" role="tablist">
                {PERSONAS.map(p => (
                  <button key={p.id} className={`p-btn${active===p.id?" active":""}`} role="tab" aria-selected={active===p.id} onClick={()=>setActive(p.id)}>
                    <div className="p-av" style={{background:p.bg}}>{p.em}</div>
                    <div><div className="p-name">{p.name}</div><div className="p-role">{p.role}</div></div>
                    {p.badge && <span className="p-badge">{p.badge}</span>}
                  </button>
                ))}
              </div>
              <div>
                <div className="p-card" key={current.id}>
                  <div className="card-glow" style={{background:`radial-gradient(circle,${current.glow},transparent 70%)`}} />
                  <div className="card-top">
                    <div className="card-av" style={{background:current.bg}}>{current.em}</div>
                    <div><div className="card-name">{current.name}</div><div className="card-role">{current.fullRole}</div></div>
                    <div className="card-verified">✦ AI Persona Active</div>
                  </div>
                  <div className="journal-block">
                    <div className="block-label">{current.entryLabel}</div>
                    <p className="block-text">{current.entry}</p>
                  </div>
                  <div className="response-block">
                    <div className="resp-label"><div className="resp-dot" />{current.respLabel}</div>
                    <p className="resp-text">{current.resp}</p>
                  </div>
                  <div className="card-footer">Inspired? <a onClick={go}>Start journaling with {current.name.split(" ")[0]} →</a></div>
                </div>
              </div>
            </div>
          </section>

          <section className="features" id="features">
            <div className="features-inner">
              <p className="eyebrow">Everything you need</p>
              <h2 className="sec-title">The <span className="italic">complete</span> AI journal</h2>
              <p className="sec-sub" style={{marginBottom:48}}>Built for people who take their inner life seriously.</p>
              <div className="feat-grid">
                <div className="feat span2">
                  <div className="feat-icon">🧠</div>
                  <h3>AI that truly understands you</h3>
                  <div className="span2-inner">
                    <p>Your AI journal doesn't just read your words — it learns your patterns, tracks emotional trends, and delivers insights no generic app can match. Every response is shaped by both your personal history and the persona you choose.</p>
                    <div className="demo-box">
                      <div className="demo-row u">"Feeling overwhelmed again. Third time this week."</div>
                      <div className="demo-row a"><span>Kobe:</span> "Three times this week — what changed on Monday? Go back to the source. That's where your answer lives."</div>
                    </div>
                  </div>
                </div>
                <div className="feat"><div className="feat-icon">🌍</div><h3>50+ celebrity & athlete personas</h3><p>Athletes, visionaries, artists, philosophers. Every persona brings a completely different philosophy to your entries. Switch anytime.</p></div>
                <div className="feat"><div className="feat-icon">🔒</div><h3>Fully private by design</h3><p>End-to-end encrypted. Your thoughts are yours — never used for training, never shared, never sold.</p></div>
                <div className="feat"><div className="feat-icon">📊</div><h3>Mood & pattern insights</h3><p>Beautifully visualized trends across your entries. See exactly how you've grown over weeks, months, and years.</p></div>
                <div className="feat"><div className="feat-icon">🎙️</div><h3>Voice journaling</h3><p>Speak freely and Journalix transcribes, structures, and responds — hands-free, on the go, any time.</p></div>
                <div className="feat"><div className="feat-icon">📅</div><h3>Weekly wisdom digest</h3><p>A curated weekly summary of your entries, emotional themes, and the most impactful AI reflections — delivered automatically.</p></div>
              </div>
            </div>
          </section>

          <section className="how" id="how">
            <p className="eyebrow">Stupidly simple</p>
            <h2 className="sec-title">Three steps to a richer inner life</h2>
            <div className="steps">
              <div className="step"><div className="step-n"><span className="step-num">1</span></div><h4>Choose your legend</h4><p>Pick from Kobe, Oprah, Serena, LeBron, Goggins, and 45+ more icons. Every one brings a distinct philosophy to your journal.</p></div>
              <div className="step"><div className="step-n"><span className="step-num">2</span></div><h4>Write freely</h4><p>Type or speak whatever's on your mind. No format, no pressure. Just your honest, unfiltered thoughts on the page.</p></div>
              <div className="step"><div className="step-n"><span className="step-num">3</span></div><h4>Receive their wisdom</h4><p>Your chosen icon responds — with the exact mindset, tone, and challenge they'd give you if they were reading your words themselves.</p></div>
            </div>
          </section>

          <section className="testis" id="testimonials">
            <div className="testis-inner">
              <p className="eyebrow">Real stories</p>
              <h2 className="sec-title">From people who journal with legends</h2>
              <div className="testi-grid">
                <div className="testi"><div className="t-stars">★★★★★</div><blockquote>"The Kobe persona rewired how I think about accountability. I've written every day for 89 days. I dread skipping because I actually miss the feedback."</blockquote><div className="t-footer"><div className="t-av">🧑</div><div><div className="t-name">Marcus T.</div><div className="t-role">Software engineer, Chicago</div></div></div></div>
                <div className="testi"><div className="t-stars">★★★★★</div><blockquote>"I switched to Oprah's persona after a difficult breakup. The responses felt warm and specific to what I'd written. Like a wise friend, not a chatbot."</blockquote><div className="t-footer"><div className="t-av">👩</div><div><div className="t-name">Priya K.</div><div className="t-role">Teacher, London</div></div></div></div>
                <div className="testi"><div className="t-stars">★★★★★</div><blockquote>"Goggins mode is not for the faint-hearted but god it works. My self-discipline has measurably improved. I look forward to being challenged by an AI at 6 AM."</blockquote><div className="t-footer"><div className="t-av">🧔</div><div><div className="t-name">Alex R.</div><div className="t-role">Entrepreneur, NYC</div></div></div></div>
              </div>
            </div>
          </section>

          <section className="cta">
            <div className="cta-glow" aria-hidden="true" />
            <p className="eyebrow">Your legend is waiting</p>
            <h2>Start journaling with the<br/><em>greatest minds alive</em></h2>
            <p>Free forever for one journal. 50+ AI personas. No card needed.</p>
            <button className="btn-gold" style={{padding:"15px 40px",fontSize:"1.05rem",borderRadius:12,position:"relative",zIndex:1}} onClick={go}>Create your free AI journal →</button>
            <p className="cta-note">Join 50,000+ people writing with legends  ·  ★4.9 rated</p>
          </section>

          <section className="faq-section" id="faq">
            <div className="faq-inner">
              <p className="eyebrow">Common questions</p>
              <h2 className="sec-title">Everything about <span className="italic">AI journaling</span></h2>
              <div className="faq-list">
                <details className="faq-item" open><summary className="faq-q">What is an AI journal?</summary><p className="faq-a">An AI journal is a digital journaling app that uses artificial intelligence to respond to your daily entries with personalized insights and reflections. Unlike a blank diary, an AI journal like Journalix reads what you write and responds — helping you spot patterns, challenge avoidance, and understand yourself better over time.</p></details>
                <details className="faq-item"><summary className="faq-q">Is Journalix the best free AI journal app?</summary><p className="faq-a">Journalix is free to start — no credit card required. The free plan includes one journal, unlimited daily entries, and full AI responses. Premium plans unlock all 50+ celebrity and athlete personas, voice journaling, and weekly digest reports.</p></details>
                <details className="faq-item"><summary className="faq-q">How does AI journaling work?</summary><p className="faq-a">You write a daily entry — anything on your mind. Journalix's AI reads it and responds with insights or a challenge tailored to what you wrote. Choose a persona like Kobe Bryant for discipline or Oprah for self-discovery, and every AI journal response reflects their real philosophy.</p></details>
                <details className="faq-item"><summary className="faq-q">Which celebrities can respond to my journal?</summary><p className="faq-a">Journalix's AI journal features 50+ personas inspired by icons including Kobe Bryant, Oprah Winfrey, Serena Williams, LeBron James, David Goggins, Maya Angelou, Michelle Obama, Cristiano Ronaldo, Simone Biles, Brené Brown, and many more.</p></details>
                <details className="faq-item"><summary className="faq-q">Is my AI journal private?</summary><p className="faq-a">Yes — completely. Journalix uses end-to-end encryption on every entry. Your data is never sold, never shared, and never used to train AI models. Your AI journal belongs entirely to you.</p></details>
              </div>
            </div>
          </section>
        </main>

        <footer className="jlx-foot">
          <p>© 2026 Journalix AI, Inc. — The world's best AI journal app.</p>
          <nav className="f-links" aria-label="Footer links">
            <a onClick={go}>Privacy</a><a onClick={go}>Terms</a><a onClick={go}>Security</a><a onClick={go}>Blog</a><a onClick={go}>Pricing</a><a onClick={go}>Contact</a>
          </nav>
        </footer>
      </div>
    </>
  );
}
