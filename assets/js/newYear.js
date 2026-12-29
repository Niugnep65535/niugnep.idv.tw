(function () {
  // 避免重複載入
  if (document.getElementById('newyear-fireworks-canvas')) return;

  function initFireworks() {
    // 1. 動態建立並設定 canvas（包含原本的 CSS）
    const canvas = document.createElement('canvas');
    canvas.id = 'newyear-fireworks-canvas';
    Object.assign(canvas.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100vw',
      height: '100vh',
      zIndex: '-1',
      pointerEvents: 'none',
    });

    // 插入到 body 最前面
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const particles = [];
    const colors = ['#ff4d6d', '#ffd166', '#06d6a0', '#4cc9f0', '#c77dff', '#ffffff'];

    function createFirework(x, y) {
      const particleCount = 60;
      const color = colors[Math.floor(Math.random() * colors.length)];

      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const speed = Math.random() * 4 + 1.5;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.01,
          color,
        });
      }
    }

    let animationId = null;
    let timer = null;
    let isPaused = false;

    function animate() {
      if (isPaused) return;

      // 使用透明淡出產生殘影，不會蓋掉網頁原本的背景色或背景圖
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = 'source-over';
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(animate);
    }

    function startLoops() {
      if (timer === null) {
        timer = setInterval(() => {
          const x = Math.random() * canvas.width;
          const y = Math.random() * (canvas.height * 0.6) + canvas.height * 0.1;
          createFirework(x, y);
        }, 800);
      }

      if (animationId === null) {
        isPaused = false;
        animationId = requestAnimationFrame(animate);
      }
    }

    function pauseLoops() {
      isPaused = true;

      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }

      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        pauseLoops();
      } else {
        // 避免切回來瞬間累積多餘殘影，順便補放一發
        createFirework(
          Math.random() * canvas.width,
          Math.random() * (canvas.height * 0.5) + canvas.height * 0.1
        );
        startLoops();
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // 進場先放兩發
    createFirework(canvas.width * 0.3, canvas.height * 0.3);
    createFirework(canvas.width * 0.7, canvas.height * 0.35);

    if (document.hidden) {
      pauseLoops();
    } else {
      startLoops();
    }

    // 順便掛一個關閉方法到 window，方便你之後想手動關掉煙火
    window.stopNewYearFireworks = function () {
      pauseLoops();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resizeCanvas);
      canvas.remove();
      delete window.stopNewYearFireworks;
    };
  }

  // 確保 body 已經存在再執行（相容放在 <head> 或動態載入）
  if (document.body) {
    initFireworks();
  } else {
    document.addEventListener('DOMContentLoaded', initFireworks);
  }
})();