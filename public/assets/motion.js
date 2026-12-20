// Draw a field of moving contour lines using only the Canvas 2D API.
export function initMotion(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let width, height, visible = false, frame, previous = -Infinity;

  function draw(t) {
    ctx.fillStyle = "#101010";
    ctx.fillRect(0, 0, width, height);
    const amplitude = Math.min(width * 0.42, height * 0.39);
    for (let row = 0; row < 110; row++) {
      const depth = row / 110;
      ctx.beginPath();
      for (let x = 0; x <= width + 5; x += 5) {
        const u = x / width;
        const phase = u * 7 - depth * 3 + t;
        const wave = Math.sin(phase) * 0.48 + Math.sin(phase * 1.7 + depth * 4 - t * 1.5) * 0.28;
        const swell = Math.exp(-Math.pow((u - 0.65) * 2.5, 2));
        const y = height * 0.54 + amplitude * ((depth - 0.5) * 1.6 + wave * swell);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(255,255,255," + (0.1 + 0.82 * Math.sin(Math.PI * depth)) + ")";
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
  }

  function tick(now) {
    if (now - previous >= 1000 / 30) {
      draw(now * 0.00021);
      previous = now;
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if (motion.matches) draw(0);
    else frame = requestAnimationFrame(tick);
  }
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(0);
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
}
