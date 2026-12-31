/**
 * Visual Celebration Effects: Neon Fireworks & Confetti Cannons
 */
(function () {
  const fwCanvas = document.getElementById('fireworks-canvas');
  const cfCanvas = document.getElementById('confetti-canvas');
  const fwCtx = fwCanvas ? fwCanvas.getContext('2d') : null;
  const cfCtx = cfCanvas ? cfCanvas.getContext('2d') : null;

  const palette = ['#ff2e93', '#ffd166', '#a855f7', '#38bdf8', '#ff8ec7', '#fff3b0'];

  let width = window.innerWidth;
  let height = window.innerHeight;
  const fireworks = [];
  const fwParticles = [];
  const confetti = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    if (fwCanvas) {
      fwCanvas.width = width;
      fwCanvas.height = height;
    }
    if (cfCanvas) {
      cfCanvas.width = width;
      cfCanvas.height = height;
    }
  }

  resize();
  window.addEventListener('resize', resize);

  function launchFirework(tx, ty) {
    const startX = width * (0.2 + Math.random() * 0.6);
    const targetX = tx ?? width * (0.15 + Math.random() * 0.7);
    const targetY = ty ?? height * (0.12 + Math.random() * 0.35);
    const color = palette[Math.floor(Math.random() * palette.length)];
    fireworks.push({
      x: startX,
      y: height,
      vx: (targetX - startX) / 26,
      vy: (targetY - height) / 26,
      life: 26,
      color
    });
  }

  function explode(x, y, color) {
    for (let i = 0; i < 42; i++) {
      const a = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.15;
      const sp = Math.random() * 4.8 + 1.5;
      fwParticles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        alpha: 1,
        decay: Math.random() * 0.016 + 0.012,
        color: Math.random() > 0.3 ? color : '#ffd166',
        size: Math.random() * 2.5 + 1.5
      });
    }
  }

  function launchFireworkSalvo(count = 6) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => launchFirework(), i * 190);
    }
  }

  function burstConfetti(ox, oy, amount = 90) {
    const x0 = ox ?? width / 2;
    const y0 = oy ?? height * 0.35;
    for (let i = 0; i < amount; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = Math.random() * 8 + 3;
      confetti.push({
        x: x0,
        y: y0,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 3,
        w: Math.random() * 8 + 5,
        h: Math.random() * 5 + 3,
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  function frame() {
    if (fwCtx) {
      fwCtx.clearRect(0, 0, width, height);
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        fw.x += fw.vx;
        fw.y += fw.vy;
        fw.life -= 1;
        fwCtx.beginPath();
        fwCtx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2);
        fwCtx.fillStyle = fw.color;
        fwCtx.fill();
        if (fw.life <= 0) {
          explode(fw.x, fw.y, fw.color);
          fireworks.splice(i, 1);
        }
      }
      for (let i = fwParticles.length - 1; i >= 0; i--) {
        const p = fwParticles[i];
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.045;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          fwParticles.splice(i, 1);
          continue;
        }
        fwCtx.globalAlpha = p.alpha;
        fwCtx.beginPath();
        fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        fwCtx.fillStyle = p.color;
        fwCtx.fill();
      }
      fwCtx.globalAlpha = 1;
    }

    if (cfCtx) {
      cfCtx.clearRect(0, 0, width, height);
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.vx *= 0.99;
        c.vy += 0.16;
        c.x += c.vx;
        c.y += c.vy;
        c.rot += c.vRot;
        if (c.y > height + 30) {
          confetti.splice(i, 1);
          continue;
        }
        cfCtx.save();
        cfCtx.translate(c.x, c.y);
        cfCtx.rotate((c.rot * Math.PI) / 180);
        cfCtx.fillStyle = c.color;
        cfCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        cfCtx.restore();
      }
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  window.setInterval(() => {
    if (document.visibilityState === 'visible') {
      launchFirework();
    }
  }, 4500);

  window.RoyalEffects = {
    launchFirework,
    launchFireworkSalvo,
    burstConfetti
  };
})();
