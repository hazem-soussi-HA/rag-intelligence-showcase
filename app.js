(() => {
  'use strict';

  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Matrix rain
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');
  const words = ['RAG','LLM','TOKEN','VECTOR','EMBED','SECURE','HASH','PROMPT','CONTEXT','QUERY','MODEL','GUARD','CIPHER','NODE','AGENT','DATA','TRUST','AI','0','1','ﾊ','ﾐ','ﾋ','ｦ','ｱ','ｳ','ｶ','ﾅ','ﾓ','ﾆ','ｻ','ﾜ'];
  let w, h, cols, drops, fontSize;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fontSize = w < 700 ? 14 : 16;
    cols = Math.floor(w / fontSize);
    drops = Array(cols).fill(0).map(() => Math.random() * -50);
  }

  function draw() {
    ctx.fillStyle = 'rgba(4, 10, 8, 0.12)';
    ctx.fillRect(0, 0, w, h);
    ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

    for (let i = 0; i < cols; i++) {
      const text = words[Math.floor(Math.random() * words.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // brighter head
      const isHead = Math.random() > 0.95;
      ctx.fillStyle = isHead ? 'rgba(180, 255, 220, 0.95)' : `rgba(94, 234, 212, ${0.12 + Math.random() * 0.25})`;
      ctx.fillText(text, x, y);

      if (y > h && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 0.5 + Math.random() * 0.5;
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);

  // Scroll reveal
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll('.flow-card, .sec-card, .intel-item, .terminal-showcase, .stat');
  if (!reduce && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity .6s ease, transform .6s ease, border-color .3s, box-shadow .3s';
    });
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealTargets.forEach((el) => obs.observe(el));
  }

  // Subtle terminal typing effect for output line
  const out = document.querySelector('.term-line.output');
  if (out && !reduce) {
    const full = out.innerHTML;
    out.innerHTML = '<span class="term-ok">answer&gt;</span> ';
    const text = 'Start with kubectl describe pod and kubectl logs --previous to identify crash reason. Check OOMKilled/CrashLoopBackOff events, verify resource limits, inspect recent config changes, and correlate with Prometheus alerts before restarting.';
    let i = 0;
    const target = out;
    // keep the prompt
    const prompt = target.querySelector('.term-ok');
    const span = document.createElement('span');
    target.appendChild(span);
    function type() {
      if (i < text.length) {
        span.textContent += text[i++];
        setTimeout(type, 12 + Math.random() * 18);
      } else {
        // restore formatted version
        target.innerHTML = full;
      }
    }
    // start when visible
    const termObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { termObs.disconnect(); setTimeout(type, 400); }
    }, { threshold: 0.3 });
    termObs.observe(document.querySelector('.terminal-showcase'));
  }
})();
