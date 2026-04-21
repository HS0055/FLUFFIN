"""Whale-conversion HTML template generator.

Produces a self-contained standalone HTML page (images embedded as base64)
baked with 5 psychological drivers:
  1. Personal Attention Illusion ("She picked you")
  2. Low Barrier First Action ("Send her a message")
  3. Controlled Tease (blurred previews)
  4. Scarcity + Time Pressure (spots + countdown)
  5. Escalation Path (say hi -> private chat -> unlock)
"""
from __future__ import annotations
from typing import Dict, Any, List
import html
import json


def _esc(v: Any) -> str:
    if v is None:
        return ""
    return html.escape(str(v), quote=True)


def _photo_tiles(photos: List[str]) -> str:
    """Render blurred tease tiles. `photos` is a list of data URLs or https URLs."""
    if not photos:
        return ""
    tiles = []
    for idx, src in enumerate(photos):
        tiles.append(
            f'''<div class="tease-tile" data-idx="{idx}">
  <img src="{_esc(src)}" alt="" />
  <div class="tease-lock">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
    <span>Unlock</span>
  </div>
</div>'''
        )
    return "\n".join(tiles)


def render_adpage_html(data: Dict[str, Any]) -> str:
    """data fields:
        model_name, tagline, bio, location, cta_link, cta_label,
        main_photo (data-url or https url),
        tease_photos (list of data-url / https url),
        viewer_count (int), spots_left (int), slug
    """
    model_name = _esc(data.get("model_name") or "She")
    tagline = _esc(data.get("tagline") or "You just got noticed")
    bio = _esc(data.get("bio") or "I've been waiting for someone like you tonight.")
    location = _esc(data.get("location") or "near you")
    cta_link = _esc(data.get("cta_link") or "#")
    cta_label = _esc(data.get("cta_label") or "Send her a message")
    main_photo = _esc(data.get("main_photo") or "")
    tease_photos = data.get("tease_photos") or []
    viewer_count = int(data.get("viewer_count") or 247)
    spots_left = int(data.get("spots_left") or 2)
    slug = _esc(data.get("slug") or "")

    tease_html = _photo_tiles(tease_photos)
    main_photo_html = (
        f'<img src="{main_photo}" alt="{model_name}" class="hero-photo" />'
        if main_photo
        else '<div class="hero-photo hero-photo-empty"></div>'
    )

    # Pack JS config safely
    js_config = json.dumps({
        "viewerCount": viewer_count,
        "spotsLeft": spots_left,
        "modelName": data.get("model_name") or "She",
        "ctaLink": data.get("cta_link") or "#",
    })

    return HTML_TEMPLATE.replace("__MODEL_NAME__", model_name) \
        .replace("__TAGLINE__", tagline) \
        .replace("__BIO__", bio) \
        .replace("__LOCATION__", location) \
        .replace("__CTA_LINK__", cta_link) \
        .replace("__CTA_LABEL__", cta_label) \
        .replace("__MAIN_PHOTO_HTML__", main_photo_html) \
        .replace("__TEASE_HTML__", tease_html) \
        .replace("__VIEWER_COUNT__", str(viewer_count)) \
        .replace("__SPOTS_LEFT__", str(spots_left)) \
        .replace("__SLUG__", slug) \
        .replace("__JS_CONFIG__", js_config)


HTML_TEMPLATE = r"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1" />
<title>__MODEL_NAME__ — __TAGLINE__</title>
<meta name="robots" content="noindex,nofollow" />
<style>
  *,*::before,*::after{box-sizing:border-box}
  html,body{margin:0;padding:0;background:#0a0407;color:#fff;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}
  body{min-height:100vh;background:radial-gradient(1200px 600px at 20% -10%,rgba(236,72,153,.25),transparent 60%),radial-gradient(900px 500px at 100% 10%,rgba(20,184,166,.18),transparent 60%),#07030a}
  a{color:inherit;text-decoration:none}
  img{max-width:100%;display:block}
  .wrap{max-width:460px;margin:0 auto;padding:0 16px 120px;position:relative}
  /* Floating top bar */
  .top-pill{position:sticky;top:12px;z-index:20;margin:12px auto 0;width:fit-content;display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:rgba(10,4,7,.7);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(236,72,153,.35);font-size:13px;font-weight:600;letter-spacing:.02em}
  .dot-live{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 0 rgba(34,197,94,.7);animation:pulse 1.6s infinite}
  @keyframes pulse{0%{box-shadow:0 0 0 0 rgba(34,197,94,.7)}70%{box-shadow:0 0 0 10px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
  /* Hero */
  .hero{margin-top:20px;position:relative;border-radius:28px;overflow:hidden;border:1px solid rgba(236,72,153,.25);box-shadow:0 30px 80px -20px rgba(236,72,153,.35)}
  .hero-photo{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}
  .hero-photo-empty{width:100%;aspect-ratio:4/5;background:linear-gradient(135deg,#1a0a12,#0a0407 60%,#072a28)}
  .hero-overlay{position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(0,0,0,.15) 55%,rgba(0,0,0,.85) 100%)}
  .hero-badge{position:absolute;top:14px;left:14px;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:rgba(0,0,0,.55);backdrop-filter:blur(8px);font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
  .hero-badge .dot-live{width:7px;height:7px}
  .hero-foot{position:absolute;left:0;right:0;bottom:0;padding:22px 20px 20px;z-index:2}
  .hero-foot h1{margin:0 0 4px;font-size:30px;line-height:1.1;font-weight:800;letter-spacing:-.01em}
  .hero-foot h1 .accent{background:linear-gradient(90deg,#f472b6,#14b8a6);-webkit-background-clip:text;background-clip:text;color:transparent}
  .hero-foot .meta{display:flex;gap:10px;align-items:center;font-size:13px;color:#e5e7eb}
  .hero-foot .meta svg{opacity:.85}
  /* Personal card */
  .personal{margin-top:16px;padding:18px 18px 16px;border-radius:20px;background:linear-gradient(135deg,rgba(236,72,153,.10),rgba(20,184,166,.06));border:1px solid rgba(255,255,255,.06);backdrop-filter:blur(10px)}
  .personal .tag{font-size:11px;font-weight:700;letter-spacing:.2em;color:#f9a8d4;text-transform:uppercase;margin-bottom:6px}
  .personal p{margin:0;font-size:17px;line-height:1.45;color:#f4f4f5}
  /* Chat bubble teaser */
  .chat{margin-top:14px;padding:14px 14px 12px;border-radius:18px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06)}
  .chat .bubble{max-width:88%;padding:12px 14px;border-radius:18px 18px 18px 4px;background:linear-gradient(135deg,#1f1018,#130a10);font-size:15px;line-height:1.35;box-shadow:inset 0 1px 0 rgba(255,255,255,.04)}
  .chat .bubble .typing{display:inline-block;margin-left:6px}
  .chat .bubble .typing i{display:inline-block;width:4px;height:4px;margin:0 1px;background:#f472b6;border-radius:50%;animation:blink 1.2s infinite}
  .chat .bubble .typing i:nth-child(2){animation-delay:.2s}
  .chat .bubble .typing i:nth-child(3){animation-delay:.4s}
  @keyframes blink{0%,80%,100%{opacity:.2}40%{opacity:1}}
  .chat .hint{margin-top:8px;font-size:12px;color:#a1a1aa;text-align:right}
  /* Tease grid */
  .tease-grid{margin-top:18px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .tease-tile{position:relative;aspect-ratio:1/1;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.06);cursor:pointer;transition:transform .2s ease}
  .tease-tile:hover{transform:translateY(-2px)}
  .tease-tile img{width:100%;height:100%;object-fit:cover;filter:blur(14px) saturate(1.2);transform:scale(1.08)}
  .tease-lock{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.55));color:#fff;font-size:11px;letter-spacing:.15em;text-transform:uppercase;font-weight:700}
  /* Proof row */
  .proof{margin-top:16px;display:flex;gap:8px;align-items:stretch}
  .proof .card{flex:1;padding:12px 12px;border-radius:14px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);text-align:left}
  .proof .num{font-size:22px;font-weight:800;line-height:1;background:linear-gradient(90deg,#f472b6,#14b8a6);-webkit-background-clip:text;background-clip:text;color:transparent}
  .proof .lbl{margin-top:4px;font-size:11px;color:#a1a1aa;text-transform:uppercase;letter-spacing:.1em}
  /* Scarcity */
  .scarcity{margin-top:16px;padding:14px 16px;border-radius:16px;background:linear-gradient(90deg,rgba(244,63,94,.18),rgba(236,72,153,.12));border:1px solid rgba(244,63,94,.35);display:flex;align-items:center;justify-content:space-between;gap:10px}
  .scarcity .left{font-size:13px;font-weight:700}
  .scarcity .left small{display:block;font-size:11px;color:#fca5a5;font-weight:600;letter-spacing:.05em;text-transform:uppercase;margin-bottom:2px}
  .timer{font-variant-numeric:tabular-nums;font-weight:800;font-size:18px;color:#fecdd3;padding:6px 10px;border-radius:10px;background:rgba(0,0,0,.35)}
  /* CTA */
  .cta-wrap{position:fixed;left:0;right:0;bottom:0;padding:14px 16px 20px;background:linear-gradient(180deg,rgba(7,3,10,0),rgba(7,3,10,.95) 35%);z-index:30;pointer-events:none}
  .cta-wrap .inner{max-width:460px;margin:0 auto;pointer-events:auto}
  .cta{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:18px 20px;border-radius:999px;background:linear-gradient(90deg,#ec4899,#14b8a6);color:#0a0407;font-weight:800;font-size:16px;letter-spacing:.01em;border:none;cursor:pointer;box-shadow:0 20px 40px -10px rgba(236,72,153,.6),0 0 0 1px rgba(255,255,255,.08) inset;transition:transform .15s ease,box-shadow .2s ease}
  .cta:hover{transform:translateY(-1px);box-shadow:0 25px 50px -10px rgba(236,72,153,.7)}
  .cta:active{transform:translateY(0)}
  .cta-sub{text-align:center;margin-top:8px;font-size:11px;color:#a1a1aa}
  /* Soft inline CTA */
  .soft-cta{margin-top:14px;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:rgba(20,184,166,.08);border:1px solid rgba(20,184,166,.25);cursor:pointer}
  .soft-cta svg{flex-shrink:0}
  .soft-cta .t{font-size:14px;font-weight:600}
  .soft-cta .s{font-size:11px;color:#a5f3fc;letter-spacing:.05em;text-transform:uppercase}
  /* Fine print */
  .fine{margin-top:22px;font-size:11px;color:#71717a;text-align:center;letter-spacing:.03em}
  /* Subtle float anim */
  @keyframes float-y{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .float-y{animation:float-y 4s ease-in-out infinite}
</style>
</head>
<body>
<div class="wrap">
  <div class="top-pill"><span class="dot-live"></span> <span id="viewer-count">__VIEWER_COUNT__</span> watching __MODEL_NAME__ right now</div>

  <section class="hero">
    __MAIN_PHOTO_HTML__
    <div class="hero-overlay"></div>
    <div class="hero-badge"><span class="dot-live"></span> Online now</div>
    <div class="hero-foot">
      <h1>__MODEL_NAME__ <span class="accent">picked you</span></h1>
      <div class="meta">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>__LOCATION__</span>
        <span style="opacity:.4">•</span>
        <span>__TAGLINE__</span>
      </div>
    </div>
  </section>

  <section class="personal">
    <div class="tag">Message from __MODEL_NAME__</div>
    <p>"__BIO__"</p>
  </section>

  <section class="chat" onclick="goCta('chat')">
    <div class="bubble">
      Hey you — I saw you come in <span class="typing"><i></i><i></i><i></i></span>
    </div>
    <div class="hint">tap to reply →</div>
  </section>

  <section class="tease-grid">__TEASE_HTML__</section>

  <section class="proof">
    <div class="card"><div class="num" id="stat-online">0</div><div class="lbl">Fans tonight</div></div>
    <div class="card"><div class="num">1:1</div><div class="lbl">Private chat</div></div>
    <div class="card"><div class="num">18+</div><div class="lbl">Verified</div></div>
  </section>

  <section class="scarcity">
    <div class="left"><small>Only <span id="spots">__SPOTS_LEFT__</span> private spots left</small><span id="timer-lbl">Closes in</span> <span class="timer" id="timer">04:59</span></div>
  </section>

  <div class="soft-cta" onclick="goCta('soft')">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
    <div><div class="t">Say hi — she responds to messages</div><div class="s">takes 3 seconds</div></div>
  </div>

  <div class="fine">18+ only. By continuing you confirm you are of legal age in your country.</div>
</div>

<div class="cta-wrap"><div class="inner">
  <button class="cta float-y" onclick="goCta('main')">__CTA_LABEL__
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  </button>
  <div class="cta-sub">You'll be redirected to a private chat</div>
</div></div>

<script>
(function(){
  var cfg = __JS_CONFIG__;
  // viewer count fluctuation
  var vc = document.getElementById('viewer-count');
  var n = cfg.viewerCount;
  setInterval(function(){ n += Math.floor(Math.random()*5)-2; if(n<cfg.viewerCount-20)n=cfg.viewerCount-10; vc.textContent = n; },2200);
  // fan counter animate-up
  var s = document.getElementById('stat-online'); var target = Math.max(40,Math.floor(cfg.viewerCount*0.6)); var cur = 0;
  var iv = setInterval(function(){ cur += Math.max(1,Math.floor((target-cur)/6)); if(cur>=target){cur=target; clearInterval(iv);} s.textContent = cur; },40);
  // countdown
  var t = document.getElementById('timer'); var total = 4*60+59;
  setInterval(function(){ if(total<=0){ total = 4*60+59; var sp=document.getElementById('spots'); var v=parseInt(sp.textContent,10); sp.textContent = Math.max(1, v-1); return; } total--; var m=String(Math.floor(total/60)).padStart(2,'0'); var ss=String(total%60).padStart(2,'0'); t.textContent = m+':'+ss; },1000);
  // CTA router
  window.goCta = function(src){ try{ if(window.parent!==window){window.parent.postMessage({type:'cta',src:src,slug:"__SLUG__"},'*');} }catch(e){} if(cfg.ctaLink && cfg.ctaLink!=='#'){ window.location.href = cfg.ctaLink; } };
})();
</script>
</body>
</html>"""
