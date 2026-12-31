import { Component } from 'react';
import Sprite from './components/Sprite.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import WorkGrid from './components/WorkGrid.jsx';
import Projects from './components/Projects.jsx';
import Door from './components/Door.jsx';
import MarketMoodCaseStudy from './components/MarketMoodCaseStudy.jsx';
import ExponentCaseStudy from './components/ExponentCaseStudy.jsx';
import MetaInternCaseStudy from './components/MetaInternCaseStudy.jsx';
import MetaInfraCaseStudy from './components/MetaInfraCaseStudy.jsx';
import CaseHint from './components/CaseHint.jsx';
import SteerabilityCaseStudy from './components/SteerabilityCaseStudy.jsx';
import OverRefusalCaseStudy from './components/OverRefusalCaseStudy.jsx';
import HdbCaseStudy from './components/HdbCaseStudy.jsx';
import Footer from './components/Footer.jsx';
import './home.css';
import { work as workEntries } from '../content/work.js';
import { projects } from '../content/projects.js';
import { marketMoodSlides } from '../content/slides.js';

export default class Home extends Component {
  constructor(p) {
    super(p);
    this.state = {
      go: 0,
      wf: 0,
      ax: -100,
      ay: 300,
      adur: 0,
      ease: 'linear',
      hop: 'none',
      z: 3,
      walking: false,
      op: 0,
    };
    this.hopN = 0;
  }
  // Click on a case study card: the card lifts and turns, and its other side is the case study itself,
  // which then zooms out to fill the screen.
  flipOpen(src, cs) {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!src || reduce || this._flipping || !src.animate) return this.setState({ cs, sl: 0 });
    this._flipping = true;
    const r = src.getBoundingClientRect(),
      W = window.innerWidth,
      H = window.innerHeight;
    const rad = parseFloat(getComputedStyle(src).borderTopLeftRadius) || 16;
    // Mid-air size: the card and the case study page meet at this width, in the middle of the screen.
    const mid = Math.min(W * 0.5, H * 0.5 * (W / H)),
      s = mid / r.width,
      k = mid / W,
      dx = W / 2 - (r.left + r.width / 2),
      dy = H / 2 - (r.top + r.height / 2);

    // A copy of the card to animate, with videos swapped for their poster and no blur effects.
    const stage = document.createElement('div');
    Object.assign(stage.style, {
      position: 'fixed',
      inset: '0',
      zIndex: '70',
      pointerEvents: 'none',
      perspective: '1600px',
    });
    const card = src.cloneNode(true);
    card.querySelectorAll('video').forEach((v) => {
      const img = document.createElement('img');
      img.src = v.getAttribute('poster') || '';
      img.style.cssText = v.style.cssText;
      v.replaceWith(img);
    });
    card.querySelectorAll('*').forEach((el) => {
      if (el.style.backdropFilter) el.style.backdropFilter = 'none';
    });
    Object.assign(card.style, {
      position: 'absolute',
      left: r.left + 'px',
      top: r.top + 'px',
      width: r.width + 'px',
      height: r.height + 'px',
      margin: '0',
      willChange: 'transform',
      boxShadow: '0 24px 50px -24px rgba(40,30,20,.4)',
    });
    stage.appendChild(card);

    // Mount the case study first, hidden, so its render cost lands before any motion starts.
    this.setState({ cs, sl: 0 }, () => {
      const page = document.querySelector('.cs-wrap');
      if (!page) {
        this._flipping = false;
        return;
      }
      Object.assign(page.style, { animation: 'none', visibility: 'hidden' });
      page.scrollTop = 0;
      document.body.appendChild(stage);
      src.style.visibility = 'hidden';
      window.dispatchEvent(new Event('scroll'));
      requestAnimationFrame(() => {
        // One continuous motion: the card speeds up into its turn, and the page carries on at the same speed
        // out of it, then eases into the full-screen zoom.
        const half = card.animate(
          [
            { transform: 'translate3d(0,0,0) scale(1) rotateY(0deg)', easing: 'cubic-bezier(.4,0,.8,.6)' },
            {
              offset: 0.33,
              transform: `translate3d(${dx * 0.25}px,${dy * 0.25}px,40px) scale(1.04) rotateY(0deg)`,
              easing: 'linear',
            },
            { transform: `translate3d(${dx}px,${dy}px,0) scale(${s}) rotateY(90deg)` },
          ],
          { duration: 460, fill: 'forwards' },
        );
        half.finished.then(() => {
          stage.remove();
          Object.assign(page.style, {
            visibility: 'visible',
            overflow: 'hidden',
            willChange: 'transform',
            boxShadow: '0 30px 80px -20px rgba(40,30,20,.45)',
          });
          const P = 'perspective(' + 1600 / k + 'px) ';
          const turn = page.animate(
            [
              {
                transform: P + `scale(${k}) rotateY(-90deg)`,
                borderRadius: rad / k + 'px',
                easing: 'linear',
              },
              {
                offset: 0.3,
                transform: P + `scale(${k}) rotateY(0deg)`,
                borderRadius: rad / k + 'px',
                easing: 'cubic-bezier(.3,0,.2,1)',
              },
              { transform: P + 'scale(1) rotateY(0deg)', borderRadius: '0px' },
            ],
            { duration: 1020 },
          );
          turn.finished.then(() => {
            Object.assign(page.style, { overflow: '', boxShadow: '', willChange: '' });
            src.style.visibility = '';
            this._flipping = false;
          });
        });
      });
    });
  }
  componentDidMount() {
    this.tt = [];
    this.wi = setInterval(() => {
      if (this.state.walking) this.setState({ wf: 1 - this.state.wf });
    }, 140);
    this.onScroll = () => {
      if (this.state.go >= 2 && this.state.go <= 4 && !this.chasing) {
        this.chasing = true;
        requestAnimationFrame(() => {
          this.chasing = false;
          this.chaseDoor();
        });
      }
      clearTimeout(this.st);
      this.st = setTimeout(() => {
        if (!this.state.go && !this.busy && !this.inView()) this.arrive();
      }, 120);
    };
    if (typeof document !== 'undefined')
      document.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
    this.watch = setInterval(() => {
      if (!this.state.go && !this.arriving && !this.inView()) this.onScroll();
    }, 600);
    // coming back out of the playground: step out of the door instead of walking in from the edge
    this.dw = setInterval(() => this.checkDoor(), 400);
    if (!this.checkDoor()) this.wt = setTimeout(() => this.arrive(), 700);
    // work videos loop forever. Browsers can stop muted videos at the end, when the tab is hidden, after
    // going back to this page (back/forward cache), or in Low Power Mode. Some of those leave a video frozen
    // while it still reports that it is playing, so check that time is actually moving, not just `paused`.
    const seen = new WeakSet(),
      last = new WeakMap();
    const play = (v) => {
      v.muted = true;
      v.playsInline = true;
      const p = v.play();
      p && p.catch(() => {});
    };
    const kick = (v) => {
      // a frozen decoder needs a fresh start: reload from the current point, then play
      const t = v.currentTime;
      v.load();
      try {
        v.currentTime = t;
      } catch (e) {
        /* not seekable yet */
      }
      play(v);
    };
    const scan = (hard) =>
      document.querySelectorAll('[data-home] video').forEach((v) => {
        if (!seen.has(v)) {
          seen.add(v);
          v.loop = true;
          v.addEventListener('ended', () => {
            v.currentTime = 0;
            play(v);
          });
        }
        if (document.visibilityState !== 'visible') return;
        if (hard === true) return kick(v);
        if (v.paused || v.ended) return play(v);
        const prev = last.get(v) || { t: -1, n: 0, k: 0 };
        const n = prev.t === v.currentTime ? prev.n + 1 : 0;
        last.set(v, { t: v.currentTime, n, k: prev.k });
        // says it's playing but hasn't moved: nudge it, and if it stays stuck, restart it (at most every 10s)
        if (n === 1) play(v);
        else if (n >= 3 && Date.now() - prev.k > 10000) {
          last.set(v, { t: v.currentTime, n: 0, k: Date.now() });
          kick(v);
        }
      });
    scan();
    this.vscan = setInterval(scan, 1500);
    this.onVis = () => document.visibilityState === 'visible' && scan();
    document.addEventListener('visibilitychange', this.onVis);
    // coming back with the back/forward buttons or a swipe: restart every video from where it was
    this.onShow = (e) => scan(!!(e && e.persisted));
    window.addEventListener('pageshow', this.onShow);
    window.addEventListener('focus', this.onVis);
  }
  checkDoor() {
    let t = 0;
    try {
      t = +localStorage.getItem('aazel-door') || 0;
    } catch (e) {}
    if (!t || Date.now() - t > 8000) return false;
    try {
      localStorage.removeItem('aazel-door');
    } catch (e) {}
    this.emerge();
    return true;
  }
  emerge() {
    clearTimeout(this.wt);
    (this.tt || []).forEach(clearTimeout);
    this.tt = [];
    const v = this.view(),
      dx = v.W - 74 - 18,
      dy = v.Y + v.H - 57;
    // in the doorway, small and see-through, with the door swung open
    this.setState({ go: 5, dOpen: true, ax: dx, ay: dy, adur: 0, hop: 'none', walking: false, z: 9 });
    this.tt.push(setTimeout(() => this.setState({ go: 6, op: 1 }), 650));
    this.tt.push(
      setTimeout(() => {
        const g = this.geo();
        let sg = g ? this.segs(g) : [];
        sg = sg.filter((q) => q.y < dy - 40);
        const t = sg.length
          ? sg.sort(
              (a, b) => Math.hypot((a.x0 + a.x1) / 2 - dx, a.y - dy) - Math.hypot((b.x0 + b.x1) / 2 - dx, b.y - dy),
            )[0]
          : { y: dy - 140, x0: dx - 220, x1: dx - 220 };
        this.hopTo(t, () => {
          this.setState({ go: 0, z: 3 });
          this.rest();
        });
        this.setState({ z: 9 });
      }, 1150),
    );
    this.tt.push(setTimeout(() => this.setState({ dOpen: false }), 2300));
  }
  componentWillUnmount() {
    document.removeEventListener('visibilitychange', this.onVis);
    window.removeEventListener('pageshow', this.onShow);
    window.removeEventListener('focus', this.onVis);
    clearInterval(this.vscan);
    clearInterval(this.wi);
    clearInterval(this.dw);
    clearTimeout(this.wt);
    clearTimeout(this.st);
    (this.tt || []).forEach(clearTimeout);
    clearInterval(this.watch);
    if (typeof document !== 'undefined') document.removeEventListener('scroll', this.onScroll, { capture: true });
  }
  view() {
    if (typeof document === 'undefined') return { W: 1280, H: 800, Y: 0 };
    const root = document.querySelector('[data-home]'),
      de = document.documentElement;
    return {
      W: de.clientWidth || 1280,
      H: de.clientHeight || 800,
      Y: root ? -Math.round(root.getBoundingClientRect().top) : 0,
    };
  }
  inView() {
    const v = this.view();
    return this.state.ay > v.Y + 40 && this.state.ay < v.Y + v.H - 60;
  }
  // every line of text on the page: these are the ground the sprite stands on, and what it must never cover
  geo() {
    if (typeof document === 'undefined') return null;
    const root = document.querySelector('[data-home]');
    if (!root) return null;
    const R0 = root.getBoundingClientRect(),
      lines = [],
      walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
      rg = document.createRange();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.nodeValue.trim()) continue;
      const el = n.parentElement;
      if (!el || el.closest('nav, [aria-hidden="true"], .door')) continue;
      rg.selectNodeContents(n);
      for (const r of rg.getClientRects())
        if (r.width > 3 && r.height > 3)
          lines.push({
            l: r.left - R0.left,
            t: r.top - R0.top,
            r: r.right - R0.left,
            b: r.bottom - R0.top,
            card: !!el.closest('.card'),
          });
    }
    const cards = Array.from(root.querySelectorAll('.card')).map((c) => {
      const r = c.getBoundingClientRect();
      return { l: r.left - R0.left, t: r.top - R0.top, r: r.right - R0.left, b: r.bottom - R0.top };
    });
    return { lines, cards };
  }
  // stretches of a text line where the sprite can stand without covering any word
  segs(g) {
    const v = this.view(),
      W = 36,
      H = 51,
      out = [];
    const grounds = g.lines
      .filter((L) => !L.card)
      .concat(g.cards.map((c) => ({ l: c.l + 12, r: c.r - 12, t: c.t, b: c.t + 1, ground: true })));
    for (const L of grounds) {
      if (L.r - L.l < W + 8) continue;
      const fy = Math.round(L.t + 1),
        top = fy - H;
      if (top < v.Y + 84 || fy > v.Y + v.H - 16) continue;
      let s0 = null;
      for (let x = L.l; x <= L.r - W + 0.1; x += 6) {
        const bad =
          (x + W > v.W - 160 && fy > v.Y + v.H - 190) ||
          g.lines.some((o) => o !== L && o.l < x + W - 1 && o.r > x + 1 && o.t < fy - 3 && o.b > top + 1) ||
          g.cards.some((c) => c.l < x + W - 1 && c.r > x + 1 && c.t < fy - 3 && c.b > top + 1);
        if (!bad && s0 == null) s0 = x;
        if ((bad || x + 6 > L.r - W + 0.1) && s0 != null) {
          const x1 = bad ? x - 6 : x;
          if (x1 >= s0) out.push({ y: fy - H, x0: Math.round(s0), x1: Math.round(x1) });
          s0 = null;
        }
      }
    }
    return out;
  }
  // an open spot anywhere on screen that doesn't cover any words (used when there's no text to stand on, and now and then for fun)
  freeSpot(g) {
    const v = this.view(),
      W = 36,
      H = 51;
    for (let i = 0; i < 40; i++) {
      const x = Math.round(24 + Math.random() * Math.max(40, v.W - 230)),
        y = Math.round(v.Y + 90 + Math.random() * Math.max(40, v.H - 170));
      const clear =
        !g.lines.some((o) => o.l < x + W + 4 && o.r > x - 4 && o.t < y + H + 4 && o.b > y - 4) &&
        !(x + W > v.W - 160 && y + H > v.Y + v.H - 190);
      if (clear) return { y, x0: x, x1: x };
    }
    return { y: v.Y + v.H - 100, x0: 40, x1: Math.max(60, v.W - 240) };
  }
  move(x, y, dur, kind, then) {
    this.setState({ ax: x, ay: y, adur: dur, ease: 'linear', hop: 'none', walking: true });
    clearTimeout(this.wt);
    this.wt = setTimeout(
      () => {
        this.setState({ walking: false, wf: 0 });
        then && then();
      },
      dur * 1000 + 20,
    );
  }
  rest() {
    clearTimeout(this.wt);
    this.wt = setTimeout(() => this.step(), 900 + Math.random() * 2000);
  }
  hopTo(sg, then) {
    const near = Math.min(sg.x1, Math.max(sg.x0, this.state.ax)),
      x = Math.round(
        Math.abs(sg.y - this.state.ay) > 260 || Math.abs(near - this.state.ax) > 260
          ? sg.x0 + Math.random() * (sg.x1 - sg.x0)
          : Math.min(sg.x1, Math.max(sg.x0, near + (Math.random() - 0.5) * 160)),
      ),
      d = Math.hypot(x - this.state.ax, sg.y - this.state.ay);
    this.setState({ z: 3 });
    this.move(x, sg.y, Math.max(0.5, d / 95), 'walk', then);
  }
  // where the sprite really is right now (mid-walk included)
  here() {
    const el = typeof document !== 'undefined' && document.querySelector('[data-sprite]');
    if (!el) return { x: this.state.ax, y: this.state.ay };
    const c = getComputedStyle(el);
    return { x: parseFloat(c.left) || this.state.ax, y: parseFloat(c.top) || this.state.ay };
  }
  // off screen after a scroll: walk back into view from wherever it is, never popping in at an edge
  arrive() {
    const g = this.geo();
    if (!g) return;
    let sg = this.segs(g);
    if (!sg.length) sg = [this.freeSpot(g)];
    const v = this.view(),
      st = this.state;
    if (!st.op) {
      // first appearance: fade in standing on a line already in view
      const t = sg[Math.floor(Math.random() * sg.length)],
        x = Math.round(t.x0 + Math.random() * Math.max(0, t.x1 - t.x0));
      this.setState({ adur: 0, hop: 'none', ax: x, ay: t.y, op: 1, z: 3 });
      this.rest();
      return;
    }
    // catch up out of sight, then stroll in at its normal pace like it just wandered over
    const p = this.here(),
      above = p.y < v.Y + v.H / 2,
      r = (lo, hi) => lo + Math.random() * (hi - lo);
    const clampX = (x) => Math.round(Math.min(v.W - 220, Math.max(24, x)));
    const ex = clampX(p.x + r(-60, 60)),
      ey = above ? v.Y - 64 : v.Y + v.H + 6;
    const ix = clampX(ex + r(-150, 150)),
      iy = Math.round(above ? v.Y + r(110, 260) : v.Y + v.H - r(170, 320));
    const far = Math.hypot(ex - p.x, ey - p.y);
    this.setState({ adur: 0, ax: p.x, ay: p.y, z: 3 });
    clearTimeout(this.wt);
    this.arriving = true;
    const stroll = () => {
      this.arriving = false;
      this.move(ix, iy, Math.max(0.8, Math.hypot(ix - this.state.ax, iy - this.state.ay) / 95), 'walk', () =>
        this.rest(),
      );
    };
    this.wt = setTimeout(
      () => (far > 120 ? this.move(ex, ey, Math.min(0.6, Math.max(0.2, far / 2500)), 'walk', stroll) : stroll()),
      30,
    );
  }
  step() {
    if (this.state.go) return;
    const g = this.geo();
    if (!g) return;
    if (!this.inView()) {
      this.arrive();
      return;
    }
    const st = this.state,
      v = this.view();
    let sg = this.segs(g);
    if (!sg.length || Math.random() < 0.15) {
      this.hopTo(this.freeSpot(g), () => this.rest());
      return;
    }
    const cur = sg.find((q) => Math.abs(q.y - st.ay) < 4 && st.ax >= q.x0 - 2 && st.ax <= q.x1 + 2);
    const r = Math.random();
    if (cur && cur.x1 - cur.x0 > 70 && r < 0.3) {
      let x = Math.round(cur.x0 + Math.random() * (cur.x1 - cur.x0));
      if (Math.abs(x - st.ax) < 40) x = st.ax - cur.x0 > cur.x1 - st.ax ? cur.x0 : cur.x1;
      this.move(x, st.ay, Math.max(0.4, Math.abs(x - st.ax) / 65), 'walk', () => this.rest());
      return;
    }
    const cards = g.cards.filter((c) => c.t > v.Y + 140 && c.t < v.Y + v.H - 40);
    if (r > 0.86 && cards.length) {
      this.peek(cards[Math.floor(Math.random() * cards.length)]);
      return;
    }
    const near = sg.filter(
      (q) =>
        q !== cur &&
        Math.abs(q.y - st.ay) < 220 &&
        Math.min(Math.abs(q.x0 - st.ax), Math.abs(q.x1 - st.ax), q.x0 <= st.ax && st.ax <= q.x1 ? 0 : 1e9) < 320,
    );
    const far = sg.filter((q) => q !== cur && Math.hypot((q.x0 + q.x1) / 2 - st.ax, q.y - st.ay) > 260);
    const pool = Math.random() < 0.65 && far.length ? far : near.length ? near : sg.filter((q) => q !== cur);
    if (!pool.length) {
      this.rest();
      return;
    }
    this.hopTo(pool[Math.floor(Math.random() * pool.length)], () => this.rest());
  }
  // hop onto a card's top edge, duck behind it so just the head shows, then pop back up and hop off
  peek(c) {
    const x = Math.round(c.l + 30 + Math.random() * Math.max(10, c.r - c.l - 96)),
      top = Math.round(c.t - 51);
    this.hopTo({ y: top, x0: x, x1: x }, () => {
      this.setState({ z: 1 });
      this.move(x, top + 34, 0.7, 'walk', () => {
        clearTimeout(this.wt);
        this.wt = setTimeout(
          () =>
            this.move(x, top, 0.7, 'walk', () => {
              this.setState({ z: 3 });
              this.wt = setTimeout(() => this.step(), 500);
            }),
          1500 + Math.random() * 1200,
        );
      });
    });
  }
  // the doorway in page coordinates. The door is pinned to the window, so this changes as the page scrolls.
  doorXY() {
    const v = this.view();
    return [v.W - 74 - 18, v.Y + v.H - 57];
  }
  // the page scrolled while the sprite is heading for the door: aim at where the door is now, keeping the
  // original arrival time, and keep it in the doorway while it steps through
  chaseDoor() {
    const go = this.state.go;
    if (go !== 2 && go !== 3 && go !== 4) return;
    const [tx, ty] = this.doorXY();
    if (go !== 2) {
      if (this.state.ax !== tx || this.state.ay !== ty) this.setState({ adur: 0, ax: tx, ay: ty });
      return;
    }
    if (!this.doorThen) return;
    // a CSS transition that gets a new target carries on from wherever it is now
    this.move(tx, ty, Math.max(0.15, (this.doorEnd - Date.now()) / 1000), 'walk', this.doorThen);
  }
  enter() {
    if (this.state.go) return;
    clearTimeout(this.wt);
    this.doorThen = null;
    // 1. the door swings open
    this.setState({ go: 2, z: 9, op: 1 });
    // 2. hop down to the doorway (door: 84px wide, 36px from the right, on the bottom edge)
    this.tt.push(
      setTimeout(() => {
        const [tx, ty] = this.doorXY(),
          dur = Math.min(2.2, Math.max(0.5, Math.hypot(tx - this.state.ax, ty - this.state.ay) / 220));
        this.doorEnd = Date.now() + dur * 1000;
        this.doorThen = () => {
          // 3. step through: shrink into the light and fade
          this.setState({ go: 3 });
          this.tt.push(setTimeout(() => this.setState({ go: 4 }), 450));
          this.tt.push(
            setTimeout(() => {
              const a = typeof document === 'undefined' ? null : document.querySelector('[data-enter]');
              if (a) a.click();
            }, 880),
          );
          this.tt.push(
            setTimeout(() => {
              this.doorThen = null;
              this.setState({ go: 0, z: 3, op: 0 });
              this.arrive();
            }, 1750),
          );
        };
        this.move(tx, ty, dur, 'walk', this.doorThen);
      }, 350),
    );
  }
  // pixel door: closed / half-open / open frames; the half frame flashes for a moment whenever it swings
  doorVals(open) {
    if (this.dWas === undefined) this.dWas = open;
    if (open !== this.dWas) {
      this.dWas = open;
      this.dN = (this.dN || 0) + 1;
    }
    return {
      dClosed: open ? 0 : 1,
      dOpen: open ? 1 : 0,
      dDelay: this.dN ? 0.14 : 0,
      dSwing: this.dN ? (this.dN % 2 ? 'swingA' : 'swingB') : 'none',
    };
  }
  renderVals() {
    const C = {
      '.': 'transparent',
      k: '#121316',
      h: '#2E2420',
      s: '#F1C7A1',
      e: '#121316',
      r: '#3346D3',
      b: '#2B2D3A',
      o: '#121316',
      p: '#F2A7A0',
    };
    const rows = [
      '...kkkkkk...',
      '..khhhhhhk..',
      '.khhhhhhhhk.',
      '.khhhhhhhhk.',
      '.khhsssshhk.',
      '.kssesssesk.',
      '.ksppssppsk.',
      '..kssssssk..',
      '..krrrrrrk..',
      '.krrrrrrrrk.',
      'ksrrrrrrrrsk',
      'ksrrrrrrrrsk',
      '.kbbbbbbbbk.',
      '.kbbbkkbbbk.',
      '.kbbk..kbbk.',
      '.kook..kook.',
    ];
    const sprite = rows
      .join('')
      .split('')
      .map((ch) => C[ch]);
    const L = { '.': 'transparent', k: '#121316', h: '#2E2420', s: '#F1C7A1', e: '#121316' };
    const logo = ['.kkkk.', 'khhhhk', 'khsshk', 'ksesek', '.kssk.', '..kk..']
      .join('')
      .split('')
      .map((ch) => L[ch]);
    const work = workEntries.map((w) => ({
      ...w,
      open: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (w.cs) this.flipOpen(e && e.currentTarget && e.currentTarget.querySelector('.card'), w.cs);
      },
      hasCs: !!w.cs,
      hasImg: !!w.img && !w.vid,
      hasVid: !!w.vid,
      noImg: !w.img && !w.vid,
      img: w.img || '',
      vid: w.vid || '',
      poster: w.poster || '',
      logo: w.logo || '',
    }));
    const side = projects.map((s) => ({
      ...s,
      img: s.img || '',
      hasImg: !!s.img,
      noImg: !s.img,
      hasTags: !!(s.tags && s.tags.length),
      tagLine: (s.tags || []).map((g) => g.t).join('  ·  '),
      hasCs: !!s.cs,
      hasLink: !s.cs && !!s.href,
      cls: s.cs || s.href ? 'cs' : 'static',
      role: s.cs ? 'button' : s.href ? 'link' : 'presentation',
      tab: s.cs || s.href ? '0' : '-1',
      open: s.cs
        ? (e) => this.flipOpen(e && e.currentTarget && e.currentTarget.querySelector('.pthumb'), s.cs)
        : s.href
          ? () => window.open(s.href, '_blank', 'noopener')
          : () => {},
    }));
    const AV = [
      [
        [15, 0, 30, 5, '#2E2620'],
        [10, 5, 5, 5, '#2E2620'],
        [15, 5, 10, 5, '#3A2A24'],
        [25, 5, 10, 5, '#5C463A'],
        [35, 5, 10, 5, '#3A2A24'],
        [45, 5, 5, 5, '#2E2620'],
        [5, 10, 5, 5, '#2E2620'],
        [10, 10, 5, 5, '#3A2A24'],
        [15, 10, 5, 5, '#5C463A'],
        [20, 10, 30, 5, '#3A2A24'],
        [50, 10, 5, 5, '#2E2620'],
        [5, 15, 5, 5, '#2E2620'],
        [10, 15, 40, 5, '#3A2A24'],
        [50, 15, 5, 5, '#2E2620'],
        [5, 20, 5, 5, '#2E2620'],
        [10, 20, 5, 5, '#3A2A24'],
        [15, 20, 30, 5, '#F2D0B4'],
        [45, 20, 5, 5, '#3A2A24'],
        [50, 20, 5, 5, '#2E2620'],
        [5, 25, 5, 5, '#2E2620'],
        [10, 25, 5, 5, '#3A2A24'],
        [15, 25, 5, 5, '#2E2620'],
        [20, 25, 20, 5, '#F2D0B4'],
        [40, 25, 5, 5, '#2E2620'],
        [45, 25, 5, 5, '#3A2A24'],
        [50, 25, 5, 5, '#2E2620'],
        [5, 30, 5, 5, '#2E2620'],
        [10, 30, 5, 5, '#3A2A24'],
        [15, 30, 5, 5, '#EFC4AC'],
        [20, 30, 20, 5, '#F2D0B4'],
        [40, 30, 5, 5, '#EFC4AC'],
        [45, 30, 5, 5, '#3A2A24'],
        [50, 30, 5, 5, '#2E2620'],
        [5, 35, 5, 5, '#2E2620'],
        [10, 35, 5, 5, '#3A2A24'],
        [15, 35, 30, 5, '#F2D0B4'],
        [45, 35, 5, 5, '#3A2A24'],
        [50, 35, 5, 5, '#2E2620'],
        [5, 40, 5, 5, '#2E2620'],
        [10, 40, 10, 5, '#3A2A24'],
        [20, 40, 5, 5, '#2E2620'],
        [25, 40, 10, 5, '#FFF6EA'],
        [35, 40, 5, 5, '#2E2620'],
        [40, 40, 10, 5, '#3A2A24'],
        [50, 40, 5, 5, '#2E2620'],
        [5, 45, 5, 5, '#2E2620'],
        [10, 45, 5, 5, '#3A2A24'],
        [15, 45, 35, 5, '#FFF6EA'],
        [50, 45, 5, 5, '#3A2A24'],
        [55, 45, 5, 5, '#2E2620'],
        [0, 50, 5, 5, '#2E2620'],
        [5, 50, 10, 5, '#3A2A24'],
        [15, 50, 35, 5, '#FFF6EA'],
        [50, 50, 5, 5, '#3A2A24'],
        [55, 50, 5, 5, '#2E2620'],
        [0, 55, 5, 5, '#2E2620'],
        [5, 55, 5, 5, '#F2D0B4'],
        [10, 55, 5, 5, '#E3D6C0'],
        [15, 55, 30, 5, '#FFF6EA'],
        [45, 55, 5, 5, '#E3D6C0'],
        [50, 55, 5, 5, '#F2D0B4'],
        [55, 55, 5, 5, '#2E2620'],
        [5, 60, 5, 5, '#2E2620'],
        [10, 60, 5, 5, '#E3D6C0'],
        [15, 60, 30, 5, '#FFF6EA'],
        [45, 60, 5, 5, '#E3D6C0'],
        [50, 60, 5, 5, '#2E2620'],
        [5, 65, 5, 5, '#2E2620'],
        [10, 65, 40, 5, '#6F8EAD'],
        [50, 65, 5, 5, '#2E2620'],
        [5, 70, 5, 5, '#2E2620'],
        [10, 70, 5, 5, '#5B7A99'],
        [15, 70, 10, 5, '#6F8EAD'],
        [25, 70, 10, 5, '#2E2620'],
        [35, 70, 10, 5, '#6F8EAD'],
        [45, 70, 5, 5, '#5B7A99'],
        [50, 70, 5, 5, '#2E2620'],
        [5, 75, 5, 5, '#2E2620'],
        [10, 75, 10, 5, '#6F8EAD'],
        [20, 75, 5, 5, '#2E2620'],
        [35, 75, 5, 5, '#2E2620'],
        [40, 75, 10, 5, '#6F8EAD'],
        [50, 75, 5, 5, '#2E2620'],
        [5, 80, 20, 5, '#2E2620'],
        [35, 80, 20, 5, '#2E2620'],
      ],
      [
        [15, 0, 30, 5, '#2E2620'],
        [10, 5, 5, 5, '#2E2620'],
        [15, 5, 10, 5, '#3A2A24'],
        [25, 5, 10, 5, '#5C463A'],
        [35, 5, 10, 5, '#3A2A24'],
        [45, 5, 5, 5, '#2E2620'],
        [5, 10, 5, 5, '#2E2620'],
        [10, 10, 5, 5, '#3A2A24'],
        [15, 10, 5, 5, '#5C463A'],
        [20, 10, 30, 5, '#3A2A24'],
        [50, 10, 5, 5, '#2E2620'],
        [5, 15, 5, 5, '#2E2620'],
        [10, 15, 40, 5, '#3A2A24'],
        [50, 15, 5, 5, '#2E2620'],
        [5, 20, 5, 5, '#2E2620'],
        [10, 20, 5, 5, '#3A2A24'],
        [15, 20, 30, 5, '#F2D0B4'],
        [45, 20, 5, 5, '#3A2A24'],
        [50, 20, 5, 5, '#2E2620'],
        [5, 25, 5, 5, '#2E2620'],
        [10, 25, 5, 5, '#3A2A24'],
        [15, 25, 5, 5, '#2E2620'],
        [20, 25, 20, 5, '#F2D0B4'],
        [40, 25, 5, 5, '#2E2620'],
        [45, 25, 5, 5, '#3A2A24'],
        [50, 25, 5, 5, '#2E2620'],
        [5, 30, 5, 5, '#2E2620'],
        [10, 30, 5, 5, '#3A2A24'],
        [15, 30, 5, 5, '#EFC4AC'],
        [20, 30, 20, 5, '#F2D0B4'],
        [40, 30, 5, 5, '#EFC4AC'],
        [45, 30, 5, 5, '#3A2A24'],
        [50, 30, 5, 5, '#2E2620'],
        [5, 35, 5, 5, '#2E2620'],
        [10, 35, 5, 5, '#3A2A24'],
        [15, 35, 30, 5, '#F2D0B4'],
        [45, 35, 5, 5, '#3A2A24'],
        [50, 35, 5, 5, '#2E2620'],
        [5, 40, 5, 5, '#2E2620'],
        [10, 40, 10, 5, '#3A2A24'],
        [20, 40, 5, 5, '#2E2620'],
        [25, 40, 10, 5, '#FFF6EA'],
        [35, 40, 5, 5, '#2E2620'],
        [40, 40, 10, 5, '#3A2A24'],
        [50, 40, 5, 5, '#2E2620'],
        [5, 45, 5, 5, '#2E2620'],
        [10, 45, 5, 5, '#3A2A24'],
        [15, 45, 35, 5, '#FFF6EA'],
        [50, 45, 5, 5, '#3A2A24'],
        [55, 45, 5, 5, '#2E2620'],
        [0, 50, 5, 5, '#2E2620'],
        [5, 50, 10, 5, '#3A2A24'],
        [15, 50, 35, 5, '#FFF6EA'],
        [50, 50, 5, 5, '#3A2A24'],
        [55, 50, 5, 5, '#2E2620'],
        [0, 55, 5, 5, '#2E2620'],
        [5, 55, 5, 5, '#F2D0B4'],
        [10, 55, 5, 5, '#E3D6C0'],
        [15, 55, 30, 5, '#FFF6EA'],
        [45, 55, 5, 5, '#E3D6C0'],
        [50, 55, 5, 5, '#F2D0B4'],
        [55, 55, 5, 5, '#2E2620'],
        [5, 60, 5, 5, '#2E2620'],
        [10, 60, 5, 5, '#E3D6C0'],
        [15, 60, 30, 5, '#FFF6EA'],
        [45, 60, 5, 5, '#E3D6C0'],
        [50, 60, 5, 5, '#2E2620'],
        [5, 65, 5, 5, '#2E2620'],
        [10, 65, 40, 5, '#6F8EAD'],
        [50, 65, 5, 5, '#2E2620'],
        [5, 70, 5, 5, '#2E2620'],
        [10, 70, 5, 5, '#5B7A99'],
        [15, 70, 10, 5, '#6F8EAD'],
        [25, 70, 10, 5, '#2E2620'],
        [35, 70, 10, 5, '#6F8EAD'],
        [45, 70, 5, 5, '#5B7A99'],
        [50, 70, 5, 5, '#2E2620'],
        [10, 75, 5, 5, '#2E2620'],
        [15, 75, 10, 5, '#6F8EAD'],
        [25, 75, 10, 5, '#2E2620'],
        [35, 75, 10, 5, '#6F8EAD'],
        [45, 75, 5, 5, '#2E2620'],
        [10, 80, 20, 5, '#2E2620'],
        [35, 80, 20, 5, '#2E2620'],
      ],
    ];
    const go = this.state.go;
    const st = this.state;
    const av = AV[st.walking ? st.wf : 0].map((r) => ({ l: r[0], t: r[1], w: r[2], h: r[3], c: r[4] }));
    const SL = marketMoodSlides;
    const sl = st.sl || 0,
      csOpen = st.cs === 'mm';
    const slThumbs = SL.map((src, i) => ({
      src,
      op: i === sl ? 1 : 0.45,
      bc: i === sl ? '#26262B' : 'transparent',
      go: () => this.setState({ sl: i }),
    }));
    const jump = (id) => () => {
      const el = document.getElementById(id),
        w = el && el.closest('.cs-wrap');
      if (w)
        w.scrollTo({
          top: w.scrollTop + el.getBoundingClientRect().top - w.getBoundingClientRect().top - 70,
          behavior: 'smooth',
        });
    };
    const toc = [
      ['Overview', 'cs-overview'],
      ['My role', 'cs-role'],
      ['Data', 'cs-data'],
      ['Approach', 'cs-approach'],
      ['Results', 'cs-results'],
      ['The product', 'cs-product'],
      ['Takeaways', 'cs-learn'],
      ['Slides', 'cs-slides'],
    ].map(([l, id]) => ({ l, go: jump(id) }));
    const exOpen = st.cs === 'ex';
    const exToc = [
      ['Context', 'ex-overview'],
      ['Results', 'ex-impact'],
      ['Course chatbot', 'ex-concierge'],
      ['Calls to lessons', 'ex-sme'],
      ['APM List', 'ex-apm'],
      ['SQL course', 'ex-sql'],
      ['What I learned', 'ex-learn'],
    ].map(([l, id]) => ({ l, go: jump(id) }));
    const mfOpen = st.cs === 'mf';
    const mfToc = [
      ['Overview', 'mf-overview'],
      ['Pricing regressions', 'mf-reg'],
      ['Capacity experiments', 'mf-cap'],
      ['Launch measurement', 'mf-launch'],
      ['GPU experiment costs', 'mf-gpu'],
      ['Durability', 'mf-dur'],
      ['Data tools', 'mf-tools'],
      ['Takeaways', 'mf-learn'],
    ].map(([l, id]) => ({ l, go: jump(id) }));
    const miOpen = st.cs === 'mi';
    const miToc = [
      ['Overview', 'mi-overview'],
      ['My role', 'mi-role'],
      ['Working with others', 'mi-xfn'],
      ['Method', 'mi-method'],
      ['Creative and age', 'mi-creative'],
      ['The chat funnel', 'mi-funnel'],
      ['WhatsApp', 'mi-whatsapp'],
      ['Recommendations', 'mi-recs'],
      ['Stretch work', 'mi-stretch'],
      ['Takeaways', 'mi-learn'],
    ].map(([l, id]) => ({ l, go: jump(id) }));
    const hdbOpen = st.cs === 'hdb';
    const hdbToc = [
      ['Overview', 'hdb-overview'],
      ['Data', 'hdb-data'],
      ['Features', 'hdb-features'],
      ['Approach', 'hdb-approach'],
      ['Choosing the model', 'hdb-choosing'],
      ['Testing', 'hdb-testing'],
      ['Results', 'hdb-results'],
      ['Tradeoffs', 'hdb-tradeoffs'],
      ['The product', 'hdb-product'],
      ['Takeaways', 'hdb-learn'],
      ['Limits', 'hdb-limits'],
      ['Code', 'hdb-links'],
    ].map(([l, id]) => ({ l, go: jump(id) }));
    const orOpen = st.cs === 'or';
    const orToc = [
      ['Overview', 'or-overview'],
      ['Hypotheses', 'or-hyp'],
      ['Setup', 'or-setup'],
      ['Rates', 'or-rates'],
      ['Rankings', 'or-ranks'],
      ['Hand labels', 'or-hand'],
      ['Limitations', 'or-limits'],
      ['Code', 'or-code'],
    ].map(([l, id]) => ({ l, go: jump(id) }));
    const stOpen = st.cs === 'st';
    const stToc = [
      ['Overview', 'st-overview'],
      ['The tests', 'st-tests'],
      ['Approach', 'st-approach'],
      ['The rules', 'st-rules'],
      ['Experiment design', 'st-eval'],
      ['Results', 'st-results'],
      ['Limitations', 'st-limits'],
      ['Takeaways', 'st-learn'],
      ['Open questions', 'st-next'],
    ].map(([l, id]) => ({ l, go: jump(id) }));
    return {
      mfOpen,
      mfToc,
      miOpen,
      miToc,
      stOpen,
      stToc,
      orOpen,
      orToc,
      hdbOpen,
      hdbToc,
      exOpen,
      exToc,
      csOpen,
      csClose: () => this.setState({ cs: null }),
      toc,
      slThumbs,
      slSrc: SL[sl],
      slNo: sl + 1,
      slCount: SL.length,
      slPrev: () => this.setState({ sl: (sl + SL.length - 1) % SL.length }),
      slNext: () => this.setState({ sl: (sl + 1) % SL.length }),
      sprite,
      logo,
      work,
      side,
      av,
      avX: st.ax,
      avY: st.ay,
      avZ: go ? 9 : st.z,
      avS: go >= 3 && go <= 5 ? 0.82 : 1,
      avDur: st.adur,
      avEase: st.ease,
      avHop: st.hop,
      avOp: go >= 3 && go <= 5 ? 0 : st.op,
      ...this.doorVals(go === 2 || go === 3 || !!st.dOpen),
      doorLabel: go && go < 5 ? 'see you inside!' : 'come on in',
      enter: () => this.enter(),
      navEnter: (e) => {
        e && e.preventDefault && e.preventDefault();
        this.enter();
      },
    };
  }

  render() {
    const v = this.renderVals();
    const {
      av,
      avDur,
      avEase,
      avHop,
      avOp,
      avS,
      avX,
      avY,
      avZ,
      csClose,
      csOpen,
      dClosed,
      dDelay,
      dOpen,
      dSwing,
      doorLabel,
      enter,
      exOpen,
      exToc,
      navEnter,
      side,
      slCount,
      slNext,
      slNo,
      slPrev,
      slSrc,
      slThumbs,
      toc,
      work,
    } = v;
    return (
      <div
        data-home="1"
        style={{
          position: 'relative',
          fontFamily: 'Inter, system-ui, sans-serif',
          color: '#121316',
          background: '#F6F4F1',
          minHeight: '2780px',
          isolation: 'isolate',
        }}
      >
        <div
          aria-hidden="true"
          className="grain"
          style={{ position: 'absolute', inset: '0', zIndex: '-1', pointerEvents: 'none' }}
        />
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: '0', zIndex: '-1', pointerEvents: 'none', overflow: 'hidden' }}
        >
          <div className="blob b1" />
          <div className="blob b2" />
          <div className="blob b3" />
          <div className="blob b6" />
          <div className="blob b7" />
          <div className="blob b8" />
          <div className="blob b4" />
          <div className="blob b5" />
          <div className="blob b9" />
        </div>
        <Sprite v={v} />
        <Nav v={v} />
        <CaseHint />
        <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '0 24px' }}>
          <Hero v={v} />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '32px',
              width: 'min(1240px, calc(100vw - 48px))',
              marginLeft: 'calc(50% - min(620px, 50vw - 24px))',
            }}
          >
            <span className="script" style={{ fontSize: '14px', color: '#686A71' }}>
              work
            </span>
            <span style={{ flex: '1', height: '1px', background: '#C9C4BB' }} />
          </div>
          <WorkGrid v={v} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
            <span className="script" style={{ fontSize: '14px', color: '#686A71' }}>
              projects
            </span>
            <span style={{ flex: '1', height: '1px', background: '#C9C4BB' }} />
          </div>
          <Projects v={v} />
        </div>
        <Door v={v} />
        <MarketMoodCaseStudy v={v} /> <ExponentCaseStudy v={v} /> <SteerabilityCaseStudy v={v} />{' '}
        <OverRefusalCaseStudy v={v} /> <HdbCaseStudy v={v} /> <MetaInternCaseStudy v={v} /> <MetaInfraCaseStudy v={v} />{' '}
        <a
          data-enter="1"
          href="/playground.html"
          tabIndex="-1"
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: '1px',
            height: '1px',
            overflow: 'hidden',
            opacity: '0',
            pointerEvents: 'none',
          }}
        >
          Playground
        </a>
        <Footer v={v} />
      </div>
    );
  }
}
