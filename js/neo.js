/* ============================================================
   纪东东 · 个人博客 — neo.js
   星空粒子 / 打字机 / 滚动入场 / 代码复制 / 阅读进度 / 回到顶部
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 星空粒子背景 ---------- */
  function initStars() {
    var canvas = document.getElementById("stars");
    if (!canvas) return;
    if (reduceMotion) { canvas.style.display = "none"; return; }
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var stars = [];
    var W = 0, H = 0;
    var mouse = { x: -9999, y: -9999 };

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(180, Math.floor(W * H / 9000));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.4 + 0.4,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          tw: Math.random() * Math.PI * 2,
          ts: 0.008 + Math.random() * 0.02,
          color: Math.random() < 0.16
        });
      }
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        s.x += s.vx; s.y += s.vy; s.tw += s.ts;
        if (s.x < -10) s.x = W + 10; else if (s.x > W + 10) s.x = -10;
        if (s.y < -10) s.y = H + 10; else if (s.y > H + 10) s.y = -10;

        var alpha = 0.35 + 0.45 * Math.abs(Math.sin(s.tw));
        var r = s.r;

        if (s.color) {
          ctx.fillStyle = "rgba(56,225,255," + (alpha * 0.8) + ")";
        } else {
          ctx.fillStyle = "rgba(225,232,255," + alpha + ")";
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fill();

        var dx = mouse.x - s.x, dy = mouse.y - s.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < 130 * 130) {
          var t = 1 - Math.sqrt(d2) / 130;
          ctx.strokeStyle = "rgba(56,225,255," + (t * 0.28) + ")";
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    window.addEventListener("pointerleave", function () { mouse.x = -9999; mouse.y = -9999; }, { passive: true });

    resize();
    frame();
  }

  /* ---------- 打字机 ---------- */
  function initTypewriter() {
    var el = document.getElementById("typewriter");
    if (!el) return;
    var lines = [
      "热爱技术，也喜欢创造。",
      "一名持续探索的开发者",
      "保持好奇，持续创造。",
      "Stay Curious. Keep Creating.",
      "Talk is cheap. Show me the code."
    ];
    if (reduceMotion) { el.textContent = lines[0]; return; }
    var li = 0, ci = 0, deleting = false;

    function tick() {
      var text = lines[li];
      if (!deleting) {
        ci++;
        el.textContent = text.slice(0, ci);
        if (ci === text.length) {
          deleting = true;
          setTimeout(tick, 2100);
          return;
        }
        setTimeout(tick, 70 + Math.random() * 60);
      } else {
        ci--;
        el.textContent = text.slice(0, ci);
        if (ci === 0) {
          deleting = false;
          li = (li + 1) % lines.length;
          setTimeout(tick, 420);
          return;
        }
        setTimeout(tick, 26);
      }
    }
    setTimeout(tick, 800);
  }

  /* ---------- 滚动入场 ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".post-card, .reveal, .timeline-item, .group-card, .timeline-year");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  /* ---------- 回到顶部 ---------- */
  function initBackToTop() {
    var btn = document.getElementById("back-to-top");
    if (!btn) return;
    var isShow = false;
    window.addEventListener("scroll", function () {
      var show = window.scrollY > 360;
      if (show !== isShow) {
        isShow = show;
        btn.classList.toggle("is-show", show);
      }
    }, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- 首页滚动感知导航 ---------- */
  function initFloatingNav() {
    var nav = document.querySelector(".navbar.is-floating");
    if (!nav) return;
    var isShow = false;
    var threshold = Math.min(window.innerHeight * 0.6, 480);
    window.addEventListener("scroll", function () {
      var show = window.scrollY > threshold;
      if (show !== isShow) {
        isShow = show;
        nav.classList.toggle("is-show", show);
      }
    }, { passive: true });
    window.addEventListener("resize", function () {
      threshold = Math.min(window.innerHeight * 0.6, 480);
    }, { passive: true });
  }

  /* ---------- 阅读进度条 ---------- */
  function initReadProgress() {
    var bar = document.getElementById("read-progress");
    if (!bar) return;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.width = (p * 100) + "%";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ---------- 代码块：语言标签 + 复制按钮 ---------- */
  function initCodeBlocks() {
    var figures = document.querySelectorAll("figure.highlight");
    Array.prototype.forEach.call(figures, function (fig) {
      var m = fig.className.match(/highlight\s+([a-z]+)/);
      var langName = m ? m[1] : "code";

      var langEl = document.createElement("span");
      langEl.className = "code-lang";
      langEl.textContent = langName;
      fig.appendChild(langEl);

      var btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.type = "button";
      btn.textContent = "复制";
      fig.appendChild(btn);

      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var pre = fig.querySelector(".code pre");
        var text = pre ? pre.innerText : "";
        function done() {
          btn.textContent = "已复制 ✓";
          setTimeout(function () { btn.textContent = "复制"; }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
        } else {
          fallbackCopy(text, done);
        }
      });
    });

    function fallbackCopy(text, done) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0;top:-999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
  }

  /* ---------- 归档实时筛选 ---------- */
  function initArchiveFilter() {
    var input = document.getElementById("archive-filter");
    if (!input) return;
    var items = Array.prototype.slice.call(document.querySelectorAll(".timeline-item"));
    input.addEventListener("input", function () {
      var kw = input.value.trim().toLowerCase();
      items.forEach(function (it) {
        var hit = !kw || it.textContent.toLowerCase().indexOf(kw) !== -1;
        it.style.display = hit ? "" : "none";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initStars();
    initTypewriter();
    initReveal();
    initBackToTop();
    initFloatingNav();
    initReadProgress();
    initCodeBlocks();
    initArchiveFilter();
  });
})();
