// Fold a family of contours over a moving ridge. Draw only on input or resize.
export function landscape(
  canvas: HTMLCanvasElement,
  night: number,
  horizon: number,
  heat: number,
  prism: number,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width,
    h = canvas.height,
    narrow = w < h;
  let seed = 301;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const hue = prism * 3.6,
    energy = heat / 100;
  const ink = (angle: number, s: number, l: number, a = 1) =>
    `hsla(${angle},${s}%,${l}%,${a})`;
  const base = ink(hue + 210, 16 + night * 12, 97 - night * 92);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(
    0.78 * w,
    h * 0.6,
    0,
    0.78 * w,
    h * 0.6,
    w * 0.57,
  );
  glow.addColorStop(0, ink(hue + 5, 98, 55, 0.26));
  glow.addColorStop(0.53, ink(hue, 95, 48, 0.09));
  glow.addColorStop(1, ink(hue, 90, 50, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 1200; i++) {
    const x = rand(),
      y = rand();
    ctx.fillStyle = ink(
      hue + 12,
      90,
      35 + night * 49,
      rand() * 0.7 * (x < 0.5 ? 0.22 : 1),
    );
    ctx.beginPath();
    ctx.arc(
      x * w,
      y * h,
      w * (0.00012 + 0.00068 * rand() ** 4),
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  const sin = Math.sin;
  const density = Math.min(520, Math.ceil(w / 3));
  for (let k = 0; k < 4; k++) {
    const rows = 74;
    for (let i = 0; i <= rows; i++) {
      const t = i / rows;
      ctx.beginPath();
      const gain = (narrow ? 0.48 : 1) * (1 + 0.45 * energy);
      for (let j = 0; j <= density; j++) {
        const x = j / density;
        const u = x + (horizon - 50) * 0.003 + t * 0.13;
        const swell =
          sin(u * 7.8 + k * 1.65 + t * 2) * 0.065 +
          sin(u * 14 - k + t * 4) * 0.028;
        const fold =
          sin(u * 24 + t * 4 + sin(u * 9) * 3 + k) * 0.026 +
          sin(u * 43 - t * 2 + k) * 0.009;
        const crest = Math.exp(-(((u - 0.94 + k * 0.024) / 0.21) ** 2));
        const edge =
          0.81 + k * 0.063 + (narrow ? 0.06 : 0) - (horizon - 50) * 0.0014;
        const y =
          edge +
          gain *
            ((swell + fold * energy) * (x + 0.22) -
              crest * (0.215 - k * 0.05)) +
          t * 0.22;
        ctx.lineTo(w * x, h * y);
      }
      if (!i) {
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = ink(hue + 4, 27, 94 - night * 89);
        ctx.fill();
      }
      ctx.strokeStyle = ink(
        hue + 6 - 17 * t + sin(i * 0.16) * 5,
        96,
        46 + night * (9 + 21 * Math.exp(-i * 0.1)),
        (0.36 + 0.58 * Math.exp(-i * 0.09)) *
          (k ? 1 : 0.64) *
          (0.57 + 0.6 * rand()),
      );
      ctx.lineWidth = Math.max(0.65, w / 1900) * (i % 12 === 0 ? 1.6 : 0.74);
      ctx.stroke();
    }
  }
}
