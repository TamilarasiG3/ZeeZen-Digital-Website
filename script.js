/* ═══════════════════════════════════════════
   Zeezen — Main Script
   Replace the 3 EmailJS values below before deploying
═══════════════════════════════════════════ */

// ── EmailJS Credentials ──────────────────────
// Replace these with your actual values from emailjs.com
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
    const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
    const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
    if (typeof emailjs !== "undefined") emailjs.init(EMAILJS_PUBLIC_KEY);

// ── Main Logic ───────────────────────────────
/* cursor */
const cg=document.getElementById('cg');
document.addEventListener('mousemove',e=>{cg.style.left=e.clientX+'px';cg.style.top=e.clientY+'px';},{passive:true});

/* progress */
const pb=document.getElementById('pb');
window.addEventListener('scroll',()=>{pb.style.width=(window.scrollY/(document.body.scrollHeight-window.innerHeight)*100)+'%';},{passive:true});

/* nav */
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>nav.classList.toggle('sc',window.scrollY>30),{passive:true});

/* active links */
const secs=document.querySelectorAll('section[id]');
const links=document.querySelectorAll('.nl a');
new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){links.forEach(l=>l.classList.remove('ac'));const a=document.querySelector(`.nl a[href="#${e.target.id}"]`);if(a)a.classList.add('ac');}
  });
},{threshold:0.4}).observe&&secs.forEach(s=>new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.remove('ac'));const a=document.querySelector(`.nl a[href="#${e.target.id}"]`);if(a)a.classList.add('ac');}});},{threshold:0.4}).observe(s));

/* hamburger */
const ham=document.getElementById('ham'),mob=document.getElementById('mob');
ham.addEventListener('click',()=>{const o=ham.classList.toggle('op');mob.classList.toggle('op',o);document.body.style.overflow=o?'hidden':'';});
function cm(){ham.classList.remove('op');mob.classList.remove('op');document.body.style.overflow='';}

/* reveal */
const rv=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');rv.unobserve(e.target);}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>rv.observe(el));

/* counters */
function aC(el){
  const t=+el.dataset.count,sf=el.dataset.suffix||'+',dur=1800,s=performance.now();
  const step=now=>{const p=Math.min((now-s)/dur,1),e2=1-Math.pow(1-p,4);el.textContent=Math.floor(e2*t)+sf;if(p<1)requestAnimationFrame(step);};
  requestAnimationFrame(step);
}
new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){aC(e.target);}}),{threshold:.5}).observe&&
document.querySelectorAll('[data-count]').forEach(el=>new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){aC(e.target);new IntersectionObserver(()=>{}).observe(e.target);}}),{threshold:.5}).observe(el));

/* particles */
const pc=document.getElementById('pts');
for(let i=0;i<20;i++){const p=document.createElement('div');p.className='pt';const sz=Math.random()*3+1.5;p.style.cssText=`width:${sz}px;height:${sz}px;left:${Math.random()*100}%;bottom:${Math.random()*20}%;animation-duration:${Math.random()*12+8}s;animation-delay:${Math.random()*12}s;`;pc.appendChild(p);}

/* FAQ accordion */
function toggleFaq(q){
  const item=q.parentElement;
  const isOpen=item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
  if(!isOpen)item.classList.add('open');
}

/* form */
function val(id,eid,fn){const el=document.getElementById(id);const ok=fn(el.value.trim());el.classList.toggle('err',!ok);document.getElementById(eid).classList.toggle('on',!ok);return ok;}
function handleSubmit(){
  const n=val('name','ne',v=>v.length>1);
  const e=val('email','ee',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  const m=val('msg','me',v=>v.length>5);
  if(!n||!e||!m)return;
  const btn=document.getElementById('sb');
  btn.classList.add('loading');btn.disabled=true;
  const ob=document.getElementById('sendErrBanner');if(ob)ob.remove();
  emailjs.send(EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID,{
    from_name:document.getElementById('name').value.trim(),
    from_email:document.getElementById('email').value.trim(),
    message:document.getElementById('msg').value.trim(),
    to_email:'zeezendigital.in@gmail.com',
  }).then(()=>{document.getElementById('fw').style.display='none';document.getElementById('fs').classList.add('on');})
  .catch(err=>{console.error(err);btn.classList.remove('loading');btn.disabled=false;const b=document.createElement('p');b.id='sendErrBanner';b.style.cssText='color:#f87171;font-size:.82rem;margin-top:14px;text-align:center;';b.textContent='Something went wrong. Please try again or email zeezendigital.in@gmail.com directly.';btn.after(b);});
}
['name','email','msg'].forEach(id=>{
  document.getElementById(id).addEventListener('input',function(){this.classList.remove('err');const m={name:'ne',email:'ee',msg:'me'};document.getElementById(m[id]).classList.remove('on');});
});


/* ═══════════════════════════════════════════════════════════
   ZEEZEN MOTION ENGINE — massive animation pack (additive)
   Nothing above this line was changed.
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root   = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine   = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const small  = () => innerWidth <= 768;
  const safe   = fn => { try { fn(); } catch (e) { console.warn('[zeezen-motion]', e); } };
  const pre    = $('#pre');

  if (reduce) { if (pre) pre.remove(); return; }
  root.classList.add('js-motion');

  /* ── 1. INTRO LOADER (counter + cleanup) ── */
  safe(() => {
    document.body.classList.add('pre-lock');
    const pct = $('#prePct'), t0 = performance.now() + 250, D = 1250;
    (function c(now) {
      const p = Math.min(Math.max((now - t0) / D, 0), 1);
      const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      if (pct) pct.textContent = Math.round(e * 100) + '%';
      if (p < 1) requestAnimationFrame(c);
    })(performance.now());
    setTimeout(() => { document.body.classList.remove('pre-lock'); if (pre) pre.remove(); }, 2600);
  });

  /* ── 2. HERO TEXT: letter-by-letter headline + word-by-word subtitle ── */
  safe(() => {
    const h1 = $('h1'), t = h1 && h1.firstChild;
    if (t && t.nodeType === 3) {
      const frag = document.createDocumentFragment(); let i = 0;
      const words = t.textContent.trim().split(/\s+/);
      words.forEach((w, wi) => {
        const wd = document.createElement('span'); wd.className = 'z-wd';
        Array.from(w).forEach(ch => { const s = document.createElement('span'); s.className = 'z-ch'; s.style.setProperty('--i', i++); s.textContent = ch; wd.appendChild(s); });
        frag.appendChild(wd);
        if (wi < words.length - 1) frag.appendChild(document.createTextNode(' '));
      });
      h1.replaceChild(frag, t);
      h1.setAttribute('aria-label', 'Grow Your Business with Zeezen');
    }
    const sub = $('.hero-sub');
    if (sub && sub.childNodes.length === 1 && sub.firstChild.nodeType === 3) {
      const frag = document.createDocumentFragment();
      sub.textContent.trim().split(/\s+/).forEach((w, i, a) => {
        const s = document.createElement('span'); s.className = 'z-hw'; s.style.setProperty('--i', i); s.textContent = w; frag.appendChild(s);
        if (i < a.length - 1) frag.appendChild(document.createTextNode(' '));
      });
      sub.textContent = ''; sub.appendChild(frag);
    }
  });

  /* ── 3. HERO SCENERY: blobs, orbits, floating shapes, light beams ── */
  const home = $('#home');
  safe(() => {
    if (!home) return;
    const frag = document.createDocumentFragment();
    const add = (cls, style) => { const d = document.createElement('div'); d.className = cls; if (style) d.style.cssText = style; frag.appendChild(d); return d; };
    add('z-blob b1'); add('z-blob b2'); add('z-blob b3');
    const o1 = add('z-orbit'); o1.innerHTML = '<i></i><i></i>';
    const o2 = add('z-orbit o2'); o2.innerHTML = '<i></i><i></i>';
    [['22%', '0s'], ['58%', '2.4s'], ['78%', '4.6s']].forEach(b => add('z-beam', '--t:' + b[0] + ';--dl:' + b[1]));
    const list = [
      ['plus', 8, 18, .5, 9, 0, 18], ['tri', 88, 14, .8, 11, -2, 20], ['sq', 14, 70, .4, 10, -4, 18], ['circ', 82, 62, .9, 8, -1, 22],
      ['plus', 50, 8, .3, 12, -3, 14], ['tri', 6, 42, .7, 13, -5, 16], ['sq', 92, 40, .6, 9, -6, 16], ['plus', 70, 84, .5, 10, -2, 20],
      ['circ', 28, 88, .35, 7, -4, 14], ['tri', 62, 22, .45, 12, -7, 14], ['sq', 38, 12, .25, 11, -1, 12], ['plus', 24, 52, .65, 14, -6, 16]
    ];
    (small() ? list.slice(0, 7) : list).forEach(f => {
      const d = add('z-fx z-fx-' + f[0], 'left:' + f[1] + '%;top:' + f[2] + '%;--d:' + f[4] + 's;animation-delay:' + f[5] + 's;--sz:' + f[6] + 'px');
      d.dataset.depth = f[3];
    });
    home.insertBefore(frag, $('.hero-inner'));
    $$('.shape', home).forEach((e, i) => e.dataset.depth = [.5, .8, .35, .9][i] || .5);
    $$('.ring', home).forEach((e, i) => e.dataset.depth = [.14, .1, .06][i] || .1);
  });

  /* ── 4. LIVE CONSTELLATION NETWORK (canvas, reacts to finger / mouse) ── */
  safe(() => {
    if (!home) return;
    const cv = document.createElement('canvas'); cv.className = 'z-net'; home.insertBefore(cv, $('.hero-inner'));
    const ctx = cv.getContext('2d'); let W, H, dpr, pts = [], run = true, mouse = { x: -999, y: -999 };
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2); W = home.clientWidth; H = home.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(24, Math.min(85, Math.round(W * H / 16000))) * (small() ? .55 : 1) | 0;
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5, r: Math.random() * 1.5 + .7 }));
    }
    size();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 200); });
    addEventListener('pointermove', e => { const r = home.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
    addEventListener('pointerup', () => { if (!fine) { mouse.x = mouse.y = -999; } });
    new IntersectionObserver(es => { run = es[0].isIntersecting; }, { threshold: 0 }).observe(home);
    const LINK = () => small() ? 92 : 130, MR = 170;
    (function frame() {
      requestAnimationFrame(frame);
      if (!run || document.hidden) return;
      ctx.clearRect(0, 0, W, H); const L = LINK(), L2 = L * L;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const mdx = p.x - mouse.x, mdy = p.y - mouse.y, md = mdx * mdx + mdy * mdy;
        if (md < MR * MR && md > 1) { const f = (1 - Math.sqrt(md) / MR) * .9; p.x += mdx / Math.sqrt(md) * f; p.y += mdy / Math.sqrt(md) * f; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fillStyle = 'rgba(147,197,253,.85)'; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < L2) { ctx.strokeStyle = 'rgba(96,165,250,' + (.34 * (1 - d / L2)).toFixed(3) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        if (md < MR * MR * 1.6) { ctx.strokeStyle = 'rgba(167,139,250,' + (.5 * (1 - Math.sqrt(md) / (MR * 1.26))).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
    })();
  });

  /* ── 5. SPLIT-WORD HEADINGS ── */
  safe(() => {
    function split(node, c) {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'z-wsp';
            const i = document.createElement('span'); i.className = 'z-wsi'; i.style.setProperty('--i', c.n++); i.textContent = part;
            w.appendChild(i); frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') split(n, c);
      });
    }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('z-in'); io.unobserve(e.target); } }), { threshold: .3 });
    $$('h2').forEach(h => { split(h, { n: 0 }); io.observe(h); });
  });

  /* ── 6. SCROLL-REVEAL VARIANTS (slide / zoom / flip / stagger) ── */
  safe(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); setTimeout(() => e.target.classList.add('z-set'), 2200); }
    }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    function enhance(sel, cls, own) {
      $$(sel).forEach((el, i) => {
        const c = typeof cls === 'function' ? cls(i) : cls;
        el.classList.add('z-rv'); if (c) el.classList.add(c);
        if (own) { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * .09 + 's'; io.observe(el); }
      });
    }
    const m = small();
    enhance('.sc', i => m ? 'z-flip' : ['z-left', 'z-zoom', 'z-right'][i % 3]);
    enhance('.tcard', i => m ? 'z-zoom' : (i % 2 ? 'z-right' : 'z-left'));
    enhance('.avc', 'z-left');
    enhance('.am', 'z-zoom', true);
    enhance('.faq-item', i => i % 2 ? 'z-right' : 'z-left', true);
    enhance('.fb,.fcol', 'z-flip', true);
    enhance('.foot-bottom', 'z-blur', true);
    enhance('.fcard', 'z-zoom');
    $$('.at,.shd,.tshd,.faq-hd,.contact-inner').forEach(e => e.classList.add('z-rv', 'z-blur'));
    /* stagger index for pills / tags */
    $$('.pills').forEach(p => $$('.pill', p).forEach((e, i) => e.style.setProperty('--i', i)));
    $$('.ttags').forEach(p => $$('span', p).forEach((e, i) => e.style.setProperty('--i', i)));
    /* settle any element after its reveal so hover speed is snappy again */
    document.addEventListener('transitionend', e => {
      const t = e.target;
      if (e.propertyName === 'transform' && t.classList && t.classList.contains('z-rv') && t.classList.contains('on')) t.classList.add('z-set');
    }, true);
  });

  /* ── 7. 3D TILT + GLARE + ROTATING BORDER ── */
  safe(() => {
    $$('.fcard,.avc').forEach(el => { const b = document.createElement('i'); b.className = 'z-spinb'; el.appendChild(b); });
    if (!fine) return;
    $$('.sc,.tcard,.am,.avc').forEach(el => {
      const g = document.createElement('i'); g.className = 'z-glare'; el.appendChild(g);
      const max = el.classList.contains('am') ? 11 : 7;
      el.addEventListener('pointermove', e => {
        if (!el.classList.contains('on')) return;
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.classList.add('z-tilting');
        el.style.transition = 'transform .12s ease-out, border-color .35s, box-shadow .35s';
        el.style.transform = 'perspective(900px) rotateX(' + ((.5 - py) * max * 2).toFixed(2) + 'deg) rotateY(' + ((px - .5) * max * 2).toFixed(2) + 'deg) translateY(-6px) scale(1.015)';
        el.style.setProperty('--gx', (px * 100).toFixed(1) + '%'); el.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => {
        el.classList.remove('z-tilting');
        el.style.transition = 'transform .8s cubic-bezier(.16,1,.3,1), border-color .35s, box-shadow .35s';
        el.style.transform = '';
        setTimeout(() => { if (!el.classList.contains('z-tilting')) el.style.transition = ''; }, 850);
      });
    });
  });

  /* ── 8. SVG ICON DRAW-ON ── */
  safe(() => {
    $$('.si svg *, .sring svg *').forEach(s => { try { s.setAttribute('pathLength', '1'); } catch (e) {} });
  });

  /* ── 9. SECTION LABELS: scramble-in text ── */
  safe(() => {
    const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&';
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, txt = el.textContent; let f = 0;
      const iv = setInterval(() => {
        el.textContent = Array.from(txt).map((c, i) => c === ' ' ? ' ' : (i < f ? c : CH[Math.random() * CH.length | 0])).join('');
        f += .55; if (f >= txt.length + 1) { el.textContent = txt; clearInterval(iv); }
      }, 34);
    }), { threshold: .8 });
    $$('.tag').forEach(t => io.observe(t));
  });

  /* ── 10. MASTER LOOP: parallax · cursor · ticker speed ── */
  const st = { sy: scrollY, mx: 0, my: 0, cx: 0, cy: 0, px: 0, py: 0, rx: 0, ry: 0, lastY: scrollY, vel: 0 };
  addEventListener('scroll', () => { st.sy = scrollY; }, { passive: true });
  addEventListener('pointermove', e => {
    st.mx = e.clientX / innerWidth - .5; st.my = e.clientY / innerHeight - .5; st.px = e.clientX; st.py = e.clientY;
  }, { passive: true });
  safe(() => {
    const layers = $$('[data-depth]'), hi = $('.hero-inner');
    let tickAnim = null;
    try { tickAnim = $('#tick').getAnimations().filter(a => a.animationName === 'tick')[0] || null; } catch (e) {}
    (function loop() {
      requestAnimationFrame(loop);
      st.cx += (st.mx - st.cx) * .07; st.cy += (st.my - st.cy) * .07;
      if (st.sy < innerHeight * 1.3) {
        layers.forEach(el => { const d = +el.dataset.depth; el.style.translate = (st.cx * d * -60).toFixed(1) + 'px ' + (st.cy * d * -60 - st.sy * d * .22).toFixed(1) + 'px'; });
        if (hi) { hi.style.translate = '0 ' + (st.sy * .16).toFixed(1) + 'px'; hi.style.opacity = Math.max(0, 1 - st.sy / (innerHeight * .85)).toFixed(3); }
      }
      st.vel += ((st.sy - st.lastY) - st.vel) * .12; st.lastY = st.sy;
      if (tickAnim) { const r = 1 + Math.min(Math.abs(st.vel) * .45, 10); tickAnim.playbackRate += (r - tickAnim.playbackRate) * .12; }
    })();
  });

  /* ── 11. CUSTOM CURSOR + SPARKLE TRAIL + MAGNETIC BUTTONS (mouse only) ── */
  safe(() => {
    if (!fine) return;
    const ring = document.createElement('div'), dot = document.createElement('div');
    ring.className = 'z-cur'; dot.className = 'z-dot'; document.body.append(ring, dot);
    let rx = 0, ry = 0, lx = 0, ly = 0, seen = false;
    const HOV = 'a,button,.faq-q,.sc,.tcard,input,textarea,.pill,.fsoc';
    addEventListener('pointermove', e => {
      if (!seen) { seen = true; rx = e.clientX; ry = e.clientY; ring.classList.add('on'); dot.classList.add('on'); }
      dot.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
      ring.classList.toggle('hov', !!(e.target.closest && e.target.closest(HOV)));
      if (Math.hypot(e.clientX - lx, e.clientY - ly) > 26) {
        lx = e.clientX; ly = e.clientY;
        const t = document.createElement('i'); t.className = 'z-trail'; t.style.left = lx + 'px'; t.style.top = ly + 'px';
        document.body.appendChild(t); t.addEventListener('animationend', () => t.remove());
      }
    }, { passive: true });
    addEventListener('pointerdown', () => ring.classList.add('dn'));
    addEventListener('pointerup', () => ring.classList.remove('dn'));
    document.addEventListener('pointerleave', () => { ring.classList.remove('on'); dot.classList.remove('on'); seen = false; });
    (function follow() { rx += (st.px - rx) * .16; ry += (st.py - ry) * .16; ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)'; requestAnimationFrame(follow); })();

    /* magnetic pull */
    const mags = $$('.btn,.nb'); mags.forEach(m => m.classList.add('z-mag'));
    let busy = false;
    addEventListener('pointermove', e => {
      if (busy) return; busy = true;
      requestAnimationFrame(() => {
        busy = false;
        mags.forEach(m => {
          const r = m.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          const dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy), R = Math.max(r.width, r.height) * .9;
          m.style.translate = d < R ? (dx * .28).toFixed(1) + 'px ' + (dy * .28).toFixed(1) + 'px' : '0 0';
        });
      });
    }, { passive: true });
  });

  /* ── 12. CLICK / TAP RIPPLE ── */
  safe(() => {
    document.addEventListener('pointerdown', e => {
      const t = e.target.closest && e.target.closest('.btn,.faq-q,.nb,.fsoc'); if (!t) return;
      const r = t.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2, d = document.createElement('span');
      d.className = 'z-ripple'; d.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
      if (getComputedStyle(t).position === 'static') t.style.position = 'relative';
      t.appendChild(d); d.addEventListener('animationend', () => d.remove());
    });
  });

  /* ── 13. MOBILE MENU: backdrop tap-to-close + Esc ── */
  safe(() => {
    const mob = $('#mob'); if (!mob) return;
    const ov = document.createElement('div'); ov.className = 'z-ov'; document.body.appendChild(ov);
    new MutationObserver(() => ov.classList.toggle('show', mob.classList.contains('op'))).observe(mob, { attributes: true, attributeFilter: ['class'] });
    ov.addEventListener('click', () => { if (typeof cm === 'function') cm(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && typeof cm === 'function') cm(); });
  });

  /* ── 14. CONFETTI when the message is sent ── */
  safe(() => {
    const fs = $('#fs'); if (!fs) return;
    function burst() {
      const c = document.createElement('canvas'); c.className = 'z-conf'; document.body.appendChild(c);
      const x = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
      c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = fs.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + 80;
      const col = ['#3B82F6', '#60a5fa', '#a78bfa', '#34d399', '#ffffff', '#fbbf24'];
      const ps = Array.from({ length: small() ? 90 : 150 }, () => {
        const a = Math.random() * 6.2832, v = 4 + Math.random() * 9;
        return { x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, w: 5 + Math.random() * 6, h: 3 + Math.random() * 5, rot: Math.random() * 6, vr: (Math.random() - .5) * .4, c: col[Math.random() * col.length | 0] };
      });
      const t0 = performance.now();
      (function f(now) {
        const t = now - t0; x.clearRect(0, 0, innerWidth, innerHeight);
        ps.forEach(p => { p.vy += .22; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.rot += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.rot); x.globalAlpha = Math.max(0, 1 - t / 3200); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
        if (t < 3300) requestAnimationFrame(f); else c.remove();
      })(t0);
    }
    new MutationObserver(() => { if (fs.classList.contains('on')) burst(); }).observe(fs, { attributes: true, attributeFilter: ['class'] });
  });
})();
