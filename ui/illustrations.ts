import { clamp, type Art, type Pen } from "./instrument.js";
const { sin: s, cos: c, PI: pi, abs: abs } = Math,
  tau = pi * 2;
const milk = "#fff8df",
  ice = "#9eeeff",
  gold = "#ffcb69",
  flame = "#ff6535",
  night = "#12112b",
  mint = "#7bffcd",
  pink = "#ff94ce",
  iris = "#a498ff";
function repeat(n: number, paint: (i: number, u: number) => void) {
  for (let i = 0; i < n; i++) paint(i, i / n);
}
function glass(p: Pen, x: number, y: number, r: number, color: string) {
  p.dot(x, y, r, color, 0.26);
  p.oval(x, y, r, r, milk, 0, 1, 0.85);
  p.oval(x - r * 0.28, y - r * 0.58, r * 0.44, r * 0.13, milk, -0.34, 0, 0.86);
  p.oval(x + r * 0.44, y + r * 0.62, r * 0.29, r * 0.07, color, -0.58);
  p.dot(x - r * 0.65, y - r * 0.22, r * 0.08, milk);
}
function stars(p: Pen, n = 17) {
  repeat(n, (i) =>
    p.dot(
      8 + ((i * 97) % 265),
      8 + ((i * i * 23) % 98),
      i % 4 ? 1 : 1.8,
      milk,
      0.6,
    ),
  );
}
function check(p: Pen, t: number) {
  p.line(119, 56, 135, 72, milk, 5, t);
  p.line(135, 72, 162, 41, milk, 5, t);
}
function spokes(
  p: Pen,
  n: number,
  r: number,
  l: number,
  t: number,
  col: string,
) {
  repeat(n, (_, u) => {
    const a = t + u * tau;
    p.line(
      140 + c(a) * r,
      58 + s(a) * r,
      140 + c(a) * l,
      58 + s(a) * l,
      col,
      1.5,
    );
  });
}
export const paintMercuryDock: Art = (p, t, m) => {
  p.sky("#140a32", "#6048bb");
  repeat(26, (i, u) =>
    p.box(
      i * 12,
      60,
      8,
      190,
      [iris, pink, ice][i % 3],
      3,
      0.35,
      0,
      0.12 + 0.1 * s(u * 12),
    ),
  );
  p.box(140, 59, 258, 71, milk, 36, 0, 1, 0.55);
  const x = 50 + 180 * t;
  repeat(3, (i) => {
    const h = 50 + i * 90;
    p.dot(h, 59, 13, ice, 0.24);
    p.oval(h, 59, 16, 16, milk, 0, 1, 0.6);
    p.glyph(["✉", "▤", "✎"][i], h, 59, 18, milk);
  });
  repeat(9, (_, u) =>
    p.dot(x + 32 * m * c(u * pi), 59, 12 + 4 * c(u * tau), ice, 0.32),
  );
  glass(p, x, 59, 30 + m * 4, ice);
};
export const paintGravitySlider: Art = (p, t) => {
  p.sky("#072335", "#187e96");
  repeat(14, (i) => p.box(16 + i * 19, 103, 13, 2, ice, 1, 0, 0, 0.52));
  const x = 32 + 216 * t,
    y = 39 + t * 38;
  p.line(25, 12, 255, 12, ice, 3);
  repeat(16, (_, u) =>
    p.dot(x, 13 + u * (y - 13), 3 + 10 * (u - 0.4) ** 2 * 3, ice, 0.38),
  );
  glass(p, x, y, 16 + t * 9, ice);
  p.oval(x, 104, 14 + t * 10, 2, milk);
};
export const paintFluidTabs: Art = (p, t, m) => {
  p.sky("#420c4c", "#c64484");
  repeat(3, (i) => {
    p.oval(62 + i * 78, 58, 37, 37, pink, 0, 1, 0.7);
    p.oval(62 + i * 78, 58, 25, 25, milk, 0, 1, 0.35);
  });
  const x = 62 + t * 156;
  glass(p, x - 20 * m, 58, 32 - 9 * m, pink);
  glass(p, x + 26 * m, 58, 10 + 10 * m, gold);
};
export const paintCrystalCard: Art = (p, t) => {
  p.sky("#0e103a", "#505092");
  stars(p);
  repeat(7, (i, u) => {
    const x = 140 + (u - 0.43) * (62 + t * 120);
    p.box(
      x,
      58,
      22,
      74 - 28 * abs(s(i * 2)),
      [ice, iris, milk][i % 3],
      2,
      (u - 0.43) * (1 + t),
      0,
      0.58,
    );
    p.line(x - 6, 50, x + 4, 68, milk, 1.4);
  });
};
export const paintWaterLens: Art = (p, t) => {
  p.sky("#061f42", "#1751a5");
  const x = 44 + 192 * t;
  repeat(33, (i) => {
    const a = 12 + i * 8,
      d = clamp(1 - abs(x - a) / 44);
    p.box(
      a,
      58,
      2 + d * 4,
      18 + 18 * s(i * 0.48) ** 2 + d * 51,
      i % 4 ? ice : milk,
      4,
    );
  });
  glass(p, x, 58, 44, mint);
};
export const paintTideSwitch: Art = (p, t) => {
  p.sky("#0c1037", "#494693");
  stars(p);
  p.dot(195, 30, 17, milk);
  repeat(40, (i, u) => {
    const h = 25 + 50 * t + 9 * s(u * 10 + t * 5);
    p.box(i * 7, 120 - h / 2, 9, h, i % 3 ? ice : mint, 4, 0, 0, 0.68);
    p.dot(i * 7, 120 - h, 2, milk);
  });
};
export const paintPrismMixer: Art = (p, t) => {
  p.sky("#0a0726", "#2a1953");
  p.line(0, 74, 135, 54, milk, 3);
  repeat(7, (i, u) =>
    p.line(
      136,
      54,
      280,
      9 + i * 16 + 25 * (t - 0.5),
      [flame, gold, milk, mint, ice, iris, pink][i],
      6,
      0.82,
    ),
  );
  p.line(98, 94, 140, 16, milk, 2);
  p.line(140, 16, 182, 94, milk, 2);
  p.line(98, 94, 182, 94, milk, 2);
  glass(p, 138, 56, 15 + t * 9, iris);
};
export const paintGlassHourglass: Art = (p, t) => {
  p.sky("#291528", "#883747");
  for (const k of [-1, 1]) {
    p.line(105, 58 + k * 44, 175, 58 + k * 44, milk, 4);
    for (const j of [-1, 1])
      p.line(140 + j * 34, 58 + k * 44, 140, 58, milk, 1.4);
    repeat(10, (i, u) =>
      p.box(
        140,
        58 + k * (40 - i * 4),
        57 - 5 * i,
        4,
        gold,
        1,
        0,
        0,
        (k > 0 ? t : 1 - t) > u ? 1 : 0.09,
      ),
    );
  }
  p.line(140, 55, 140, 91, gold, 1.5);
};
export const paintDewCheckbox: Art = (p, t) => {
  p.sky("#032e2e", "#177a65");
  repeat(5, (i) =>
    p.oval(75 + i * 31, 58, 18, 52, mint, i * 0.31 - 0.8, 0, 0.22),
  );
  glass(p, 63 + 77 * t, 32 + 24 * t, 13 + 18 * t, mint);
  check(p, t);
};
export const paintLavaLamp: Art = (p, t) => {
  p.sky("#390742", "#962057");
  p.box(140, 58, 84, 106, milk, 36, 0, 1, 0.58);
  repeat(7, (i, u) => {
    const x = 140 + 19 * s(i * 5 + t * 4),
      y = 85 - 58 * u * t;
    p.dot(x, y, 9 + (i % 3) * 4, i % 2 ? flame : gold, 0.93);
    p.dot(x - 3, y - 4, 2, milk);
  });
};
export const paintIceVault: Art = (p, t) => {
  p.sky("#102343", "#39869e");
  for (const j of [-1, 1])
    repeat(6, (i, u) => {
      const x = 140 + j * (9 + i * 16 + 63 * t);
      p.box(x, 58, 17, 87 - 9 * s(i), ice, 3, j * 0.14, 0, 0.35 + u * 0.6);
      p.line(x - 6, 29, x + 5, 82, milk);
    });
  p.box(140, 62, 34, 29, milk, 5);
  p.oval(140 + t * 11, 46 - t * 11, 11, 14, milk, t, 4);
  p.dot(140, 62, 5, night);
};
export const paintPearlStepper: Art = (p, t) => {
  p.sky("#321d3b", "#80466a");
  repeat(10, (i) => {
    const x = 30 + i * 24,
      y = 33 + 43 * s((i * pi) / 9);
    p.dot(x, y, 3, milk);
    glass(p, x, y, 11, i < 10 * t ? milk : iris);
    p.dot(x, y, 8, milk, clamp(10 * t - i));
  });
};
export const paintHaloPicker: Art = (p, t) => {
  p.sky("#131329", "#4a3a60");
  repeat(3, (i) => {
    const x = 58 + 82 * i;
    glass(p, x, 58, 24, [iris, gold, mint][i]);
    p.dot(x, 58, 14, [iris, gold, mint][i], 0.8);
  });
  repeat(4, (i) =>
    p.oval(58 + 164 * t, 58, 37 + i, 30 + i, milk, t * pi + i * 0.32, 1, 0.65),
  );
};
export const paintBottleGauge: Art = (p, t) => {
  p.sky("#062940", "#106887");
  p.box(140, 20, 28, 24, gold, 5);
  p.box(140, 31, 34, 19, ice, 3, 0, 2);
  p.box(140, 68, 81, 70, milk, 19, 0, 2);
  p.box(140, 98 - 29 * t, 71, 58 * t, mint, 12, 0, 0, 0.78);
  repeat(6, (i) =>
    p.dot(117 + i * 9, 94 - t * (9 + ((i * i) % 40)), 2 + (i % 3), milk, t),
  );
};
export const paintBubbleLaunch: Art = (p, t, m) => {
  p.sky("#0c2946", "#176699");
  p.oval(140, 99, 35, 8, mint, 0, 3);
  repeat(8, (i, u) => {
    const k = (u + t) % 1;
    glass(
      p,
      140 + sinus(i) * (19 + 44 * m),
      96 - k * 83,
      5 + 10 * k,
      i % 2 ? pink : ice,
    );
  });
};
const sinus = (i: number) => s(i * 43);

function ridge(p: Pen, base: number, amp: number, shift: number, col: string) {
  repeat(24, (i, u) => {
    const y = base + amp * (s(u * 10 + shift) + 0.4 * c(u * 23 + shift));
    const next =
      base +
      amp * (s((u + 1 / 24) * 10 + shift) + 0.4 * c((u + 1 / 24) * 23 + shift));
    p.box(6 + i * 12, Math.max(y, next) + 45, 13, 90, col);
    p.line(i * 12, y, 12 + i * 12, next, col, 9);
  });
}
export const paintBlackHoleDelete: Art = (p, t, m) => {
  p.sky("#080616", "#67366c");
  repeat(32, (i, u) => {
    const a = u * 19 + t * 8,
      r = (32 + u * 114) * (1 - 0.95 * m);
    p.dot(
      140 + r * c(a),
      58 + r * s(a) * 0.43,
      i % 4 ? 1.5 : 3,
      i % 2 ? milk : pink,
    );
  });
  repeat(6, (i) =>
    p.oval(
      140,
      58,
      (102 - i * 9) * (1 - 0.82 * m),
      21 - i * 2,
      gold,
      -0.18 + t * pi,
      1,
      0.88,
    ),
  );
  p.dot(140, 58, 31 + 12 * m, milk);
  p.dot(140, 58, 29 + 12 * m, "#070316");
};
export const paintPortalButton: Art = (p, t, m) => {
  p.sky("#150d30", "#772690");
  repeat(10, (_, u) => {
    const d = (u + 2 * t) % 1;
    p.box(
      140,
      64,
      26 + d * d * 259,
      40 + d * d * 176,
      d > 0.5 ? pink : ice,
      19,
      d * m * 0.42,
      2,
      0.25 + 0.75 * d,
    );
  });
  p.box(140, 64, 15, 32, milk, 6);
};
export const paintEclipseLoader: Art = (p, t) => {
  p.sky("#160e21", "#8c3421");
  stars(p);
  spokes(p, 29, 38, 43 + 11 * t, t, gold);
  p.dot(140, 58, 38, gold);
  p.dot(140, 58, 35, milk);
  p.dot(66 + 74 * t, 58, 33, "#170e29");
};
export const paintPaperUniverse: Art = (p, t) => {
  p.sky("#403145", "#bb6652");
  p.dot(175, 34, 23, gold);
  repeat(9, (i, u) => {
    const h = (21 + 49 * abs(s(i * 4))) * (0.52 + 0.48 * t),
      x = 59 + i * 20;
    p.box(
      x,
      84 - h / 2,
      19,
      h,
      i % 2 ? milk : "#ffbc86",
      1,
      (u - 0.45) * (1 - t),
    );
    p.box(x + 5, 84 - h / 2, 6, h, night, 1, 0, 0, 0.22);
    repeat(3, (j) =>
      p.box(x - 3, 80 - h * 0.22 * j, 4, 3, night, 0, 0, 0, 0.68),
    );
  });
  for (const j of [-1, 1]) {
    p.box(140 + j * 52, 91, 110, 12, milk, 2, -j * 0.15);
    p.line(140, 102, 140 + j * 107, 86, gold, 3);
  }
};
export const paintTimeTravelSlider: Art = (p, t) => {
  p.sky("#222245", t < 0.25 ? "#5873a5" : t < 0.6 ? "#218676" : "#b64425");
  p.dot(60 + 157 * t, 42 - 19 * s(t * pi), 15, milk);
  ridge(p, 90, 7, t * 3, night);
  repeat(15, (i, u) =>
    p.oval(
      16 + 248 * u,
      12 + ((i * 71 + t * 155) % 87),
      3,
      1.6,
      t < 0.24 ? milk : t < 0.46 ? pink : t < 0.73 ? mint : gold,
      i + t * 6,
    ),
  );
  p.line(140, 96, 140, 40, "#512839", 7);
  repeat(13, (i, u) => {
    const a = pi * (1 + u),
      x = 140 + 42 * c(a),
      y = 63 + 38 * s(a);
    p.line(140, 69, x, y, "#512839", 3);
    p.dot(x + 5, y + 7, 10, t < 0.46 ? "#ae3865" : "#86441f", 0.67);
    p.dot(
      x,
      y + (i % 4) * 46 * clamp(t * 6 - 5),
      6 + 5 * s(t * pi) + 3 * s(i * 8),
      t < 0.24 ? milk : t < 0.46 ? pink : t < 0.73 ? mint : gold,
    );
  });
};
export const paintFilmReel: Art = (p, t) => {
  p.sky("#1c1227", "#68495b");
  p.box(140, 58, 300, 96, night);
  repeat(17, (i) => {
    for (const y of [18, 98]) p.box(i * 18 - t * 18, y, 10, 6, milk, 1);
  });
  repeat(5, (i) => {
    const x = 140 + (((i / 5 + 2 * t + 0.5) % 1) - 0.5) * 372;
    p.box(x, 58, 70, 64, [gold, iris, pink, mint, ice][i], 4);
    p.dot(x + 12, 47, 11, milk);
    p.box(x - 5, 75, 40, 8, night, 4);
  });
  p.box(140, 58, 76, 72, milk, 5, 0, 2);
};
export const paintAuroraCurtain: Art = (p, t) => {
  p.sky("#08142c", "#152b55");
  stars(p);
  repeat(33, (i, u) => {
    const h = 14 + 52 * t + 16 * s(u * 10 + t * 4);
    p.box(
      i * 9,
      15 + 19 * s(u * 6 + t * 3),
      10,
      h + 21,
      i % 3 ? mint : iris,
      5,
      0.38,
      0,
      (0.4 + 0.23 * s(i)) * (0.18 + 0.82 * t),
    );
  });
  ridge(p, 91, 13, 1, night);
};
export const paintStarlightTicket: Art = (p, t) => {
  p.sky("#401b37", "#963e60");
  stars(p);
  p.box(113 - 12 * t, 58, 132, 70, gold, 8, -0.05);
  p.box(211 + 19 * t, 58 - 10 * t, 57, 70, milk, 8, t * 0.42);
  repeat(6, (i) => p.dot(181 - 10 * t, 31 + 11 * i, 3, night));
  p.glyph("★", 91 - 12 * t, 58, 37, night);
  repeat(5, (i) => p.box(129 - 12 * t + i * 5, 58, i % 2 ? 1 : 3, 37, night));
};
export const paintSunsetScrubber: Art = (p, t) => {
  p.sky("#35134f", "#da6551");
  p.dot(28 + 224 * t, 89 - s(pi * t) * 59, 24, milk);
  ridge(p, 73, 12, t, "#f49045");
  ridge(p, 94, 13, 3 * t + 2, "#822238");
  repeat(5, (i) =>
    p.box(52 + 31 * i, 27 + 12 * s(i), 34, 2, milk, 1, 0, 0, 0.4),
  );
};
export const paintCometSend: Art = (p, t, m) => {
  p.sky("#061130", "#284c84");
  stars(p);
  const x = 76 + 160 * m,
    y = 73 - 42 * m;
  repeat(15, (i, u) =>
    p.line(
      x - 70 * u - 60 * m * u,
      y + u * 20 + 10 * s(i),
      x,
      y,
      i % 3 ? ice : mint,
      1 + u * 2,
      0.6,
    ),
  );
  p.dot(x, y, 12, ice);
  p.dot(x, y, 8, milk);
};
export const paintCinemaShutter: Art = (p, t) => {
  p.sky("#2f0e23", "#af3546");
  stars(p);
  p.dot(140, 58, 43, gold);
  repeat(7, (i) =>
    p.box(
      140,
      64 + i * 6,
      2 * Math.sqrt(43 ** 2 - (6 + i * 6) ** 2),
      1 + i * 0.6,
      "#af3546",
    ),
  );
  for (const j of [-1, 1])
    repeat(5, (i) =>
      p.box(
        140 + j * (52 + i * 19),
        104,
        19,
        44 + 45 * s(i * 4) ** 2,
        night,
        2,
      ),
    );
  repeat(12, (i) => {
    const h = 8 + clamp(t * 1.4 - i * 0.035) * 106;
    p.box(11 + 23.5 * i, h / 2, 23, h, i % 2 ? "#37223d" : night);
    p.box(11 + 23.5 * i, h, 23, 2, pink);
  });
};
export const paintLighthouseBeacon: Art = (p, t) => {
  p.sky("#0d1838", "#495482");
  stars(p);
  repeat(12, (_, u) =>
    p.line(140, 38, 140 + (2 * t - 1) * 158, 10 + 72 * u, gold, 4, 0.32),
  );
  ridge(p, 95, 6, t, "#0c3041");
  p.box(140, 70, 21, 62, milk, 2);
  p.box(140, 68, 21, 14, flame);
  p.box(140, 38, 32, 8, night, 2);
  p.dot(140, 30, 9, gold);
};
export const paintTrainWindow: Art = (p, t) => {
  p.sky("#224262", "#f2aa77");
  p.dot(199 - 54 * t, 32, 18, milk);
  ridge(p, 70, 7 + t * 18, 3 * t, "#5a4274");
  repeat(9, (i) =>
    p.box(i * 35 - 8 * t, 96, 21, 22 + t * ((i * 29) % 82), night),
  );
  repeat(3, (i) => p.box((i * 101 + 410 * t) % 303, 58, 7, 132, night));
  p.box(140, 107, 280, 18, night);
};
export const paintHourOfRain: Art = (p, t) => {
  p.sky("#181632", "#385980");
  repeat(10, (i) => {
    const h = 20 + 41 * abs(s(i * 2));
    p.box(i * 31, 116 - h / 2, 28, h, night);
    p.box(i * 31, 125 - h, 10, 4, gold);
  });
  repeat(35, (i, u) =>
    p.box(
      (i * 73) % 280,
      (i * 31 + 220 * t) % 126,
      1,
      6 + 17 * t,
      ice,
      1,
      0.33,
      0,
      clamp((t - u) * 8),
    ),
  );
};
export const paintRocketStage: Art = (p, t) => {
  p.sky("#151538", "#4251aa");
  stars(p);
  const y = 84 - 58 * t;
  repeat(8, (i) =>
    p.dot(20 + i * 35, 106 + 23 * t, 20 + (i % 3) * 7, ice, 0.62),
  );
  p.line(140, y + 17, 140, 116, gold, 5);
  for (const j of [-1, 1])
    p.box(140 + j * 10, y + 10, 9, 23, flame, 3, -j * 0.4);
  p.oval(140, y, 11, 24, milk);
  p.dot(140, y - 4, 7, night);
};

export const paintNeuralOrb: Art = (p, t) => {
  p.sky("#090728", "#322577");
  const r = 19 + t * 30;
  repeat(13, (i, u) =>
    p.oval(
      140,
      58,
      r,
      r * (0.15 + u * 0.54),
      i % 2 ? ice : iris,
      u * pi + 2 * t,
      1.2,
      0.9,
    ),
  );
  repeat(12, (_, u) =>
    p.dot(140 + r * c(u * tau + t), 58 + r * s(u * tau + t), 2, milk),
  );
  p.dot(140, 58, 7 + 6 * t, ice, 0.6);
};
export const paintAgentSwarm: Art = (p, t, m) => {
  p.sky("#100f24", "#333261");
  repeat(3, (i) => {
    p.oval(55 + 85 * i, 58, 29, 29, [pink, ice, gold][i], 0, 1);
    p.glyph(["◇", "{ }", "✓"][i], 55 + 85 * i, 58, 19, milk);
  });
  repeat(27, (i, u) => {
    const a = u * 17 + t * 6,
      r = 18 + (i % 6) * 4;
    p.dot(
      55 + 170 * t + r * c(a),
      58 + r * s(a) + m * s(i) * 14,
      i % 3 ? 2 : 3,
      [pink, ice, gold][i % 3],
    );
  });
};
export const paintContextGalaxy: Art = (p, t) => {
  p.sky("#0c0b2b", "#61478a");
  stars(p);
  repeat(3, (i, u) => {
    const a = pi * t + 4 * u,
      w = 46 + i * 37;
    p.oval(140, 58, w, 13 + i * 11, iris, -0.14, 1);
    p.dot(
      140 + c(a) * w,
      58 + s(a) * (13 + i * 11) - c(a) * 12,
      5 + 9 * clamp(1 - abs(i - 2 * t)),
      [ice, pink, mint][i],
    );
  });
  p.dot(140, 58, 18, gold);
  p.dot(136, 54, 12, milk);
};
export const paintTokenGarden: Art = (p, t) => {
  p.sky("#092229", "#175444");
  repeat(5, (i, u) => {
    const x = 48 + 46 * i,
      h = (31 + 55 * abs(s(i * 2))) * clamp(t * 2 - u);
    p.line(x, 98, x, 98 - h, mint, 2);
    repeat(4, (j, v) => {
      const d = j % 2 ? -1 : 1;
      p.oval(
        x + d * 8,
        91 - v * h,
        h * 0.17,
        h * 0.072,
        j % 2 ? mint : gold,
        -d * 0.56,
      );
    });
    p.dot(x, 98 - h, 4 + 3 * u, pink);
    p.box(x, 101, 32, 8, gold, 3);
  });
};
export const paintReasoningLoom: Art = (p, t) => {
  p.sky("#241233", "#633957");
  repeat(18, (i) => p.line(39 + i * 12, 15, 39 + i * 12, 101, milk, 1, 0.38));
  repeat(12, (i, u) => {
    const y = 27 + i * 6;
    p.line(
      40,
      y,
      40 + 201 * clamp((t - u) * 6),
      y,
      [flame, gold, pink][i % 3],
      4,
    );
  });
  p.box(41 + 201 * t, 59, 12, 91, milk, 6);
  p.dot(41 + 201 * t, 36, 3, night);
};
export const paintVoiceNebula: Art = (p, t) => {
  p.sky("#200e36", "#5c246a");
  repeat(41, (i, u) => {
    const h =
      3 + t * (10 + 38 * s(pi * u) ** 2) * (0.4 + 0.6 * abs(c(i * 4 + 3 * t)));
    p.oval(
      20 + i * 6,
      58 + 6 * s(12 * u),
      5,
      h,
      i % 3 ? pink : ice,
      0.4 * c(u * tau),
      1.3,
    );
  });
};
export const paintMemoryReef: Art = (p, t) => {
  p.sky("#031c30", "#165060");
  repeat(13, (i) =>
    p.oval(
      21 + ((i * 57) % 233),
      14 + ((i * 17) % 78),
      2 + (i % 4),
      2 + (i % 4),
      ice,
      0,
      1,
      0.44,
    ),
  );
  t = 0.36 + 0.64 * t;
  repeat(7, (i, u) => {
    const x = 140 + (u - 0.43) * (66 + t * 141),
      y = 82 - ((i % 3) + 1) * 19 * t;
    p.line(140, 99, x, y, pink, 5);
    for (const j of [-1, 1]) {
      p.line(x, y, x + 12 * j, y - 13 * t, flame, 3);
      p.dot(x + 12 * j, y - 13 * t, 4, gold);
    }
  });
  p.oval(140, 99, 60, 7, ice, 0, 1);
};
export const paintConfidenceHalo: Art = (p, t) => {
  p.sky("#11233a", "#1b5960");
  repeat(36, (i, u) => {
    const a = pi * 0.75 + u * pi * 1.55;
    p.box(
      140 + 45 * c(a),
      61 + 45 * s(a),
      i % 5 ? 10 : 19,
      4,
      u < t ? mint : "#436275",
      2,
      a,
    );
  });
  p.glyph(Math.round(100 * t) + "", 140, 61, 29, milk);
};
export const paintPromptForge: Art = (p, t, m) => {
  p.sky("#251329", "#84332a");
  p.box(140, 86, 105, 17, flame, 6);
  p.box(140, 99, 58, 14, gold);
  p.box(164, 36 + 26 * m, 83, 10, gold, 4, -0.35 + m * 0.35);
  p.box(127, 43 + 20 * m, 30, 26, milk, 4, -0.35 + m * 0.35);
  repeat(18, (i, u) => {
    const a = pi + pi * u,
      r = 12 + (23 + (i % 5) * 14) * m;
    p.dot(131 + r * c(a), 73 + r * s(a), 2 + (i % 2), gold, 0.45 + 0.55 * m);
  });
};
export const paintGuardrailGate: Art = (p, t) => {
  p.sky("#111932", "#3d526b");
  check(p, t);
  for (const j of [-1, 1]) {
    const x = 140 + j * (43 + 59 * t);
    p.box(x, 58, 81, 79, night, 10);
    p.box(x, 58, 81, 79, ice, 10, 0, 1);
    repeat(5, (i) => p.box(x - 28 + 14 * i, 58, 5, 57, i % 2 ? iris : ice, 2));
  }
};
export const paintModelCarousel: Art = (p, t) => {
  p.sky("#170b38", "#61489c");
  repeat(3, (i, u) => {
    const a = (t * tau * 2) / 3 - u * tau,
      r = 21 + 10 * c(a),
      x = 140 + 91 * s(a),
      y = 53 + 20 * c(a);
    p.box(x, y, 1.55 * r, 1.55 * r, [gold, mint, iris][i], 6, pi / 4 + a);
    p.oval(x, y, r, r, milk, 0, 1);
    p.glyph(["ϟ", "✶", "⌂"][i], x, y, 20, night);
  });
};
export const paintInferencePulse: Art = (p, t) => {
  p.sky("#062824", "#105d49");
  repeat(12, (i) => p.line(8 + 24 * i, 0, 8 + 24 * i, 116, mint, 1, 0.2));
  const f = (i: number) =>
    58 + 45 * t * s(i * 1.4 + t * 7) * Math.exp(-((i - 18) ** 2) / 35);
  repeat(36, (i) => p.line(14 + i * 7, f(i), 21 + i * 7, f(i + 1), mint, 2.5));
  p.dot(266, 58, 4, milk);
};
export const paintCostOrbit: Art = (p, t) => {
  p.sky("#2f1523", "#7c4a27");
  repeat(12, (_, u) =>
    p.dot(140 + 105 * c(tau * u), 58 + 37 * s(tau * u), 2, gold),
  );
  p.oval(140, 58, 105, 37, gold, 0, 1);
  const x = 140 + 105 * c(t * tau),
    y = 58 + 37 * s(t * tau);
  p.dot(x, y, 17, gold);
  p.glyph("$", x, y, 21, night);
  p.dot(140, 58, 23, milk);
  p.oval(140, 58, 34, 11, flame, -0.48, 3);
};
export const paintRetrievalRadar: Art = (p, t) => {
  p.sky("#041d21", "#0f5039");
  repeat(4, (i) => p.oval(140, 58, 12 + i * 13, 12 + i * 13, mint, 0, 1, 0.6));
  repeat(14, (_, u) => {
    const a = (t - 0.5) * 2.5 - u * 0.67;
    p.line(140, 58, 140 + 51 * c(a), 58 + 51 * s(a), mint, 2, 1 - u);
  });
  repeat(3, (i) =>
    p.dot(140 + 39 * c((i - 1) * 1.25), 58 + 39 * s((i - 1) * 1.25), 4, milk),
  );
};
export const paintCitationStack: Art = (p, t) => {
  p.sky("#25173a", "#635199");
  repeat(4, (i) => {
    const x = 140 + (i - 1.5) * (12 + 39 * t),
      a = (i - 1.5) * (0.1 + t * 0.14);
    p.box(x, 57, 54, 76, [iris, ice, pink, milk][i], 5, a);
    p.glyph(String(i + 1), x, 48, 20, night, a);
    p.box(x - 6 * s(a), 71, 30, 2, night, 1, a);
  });
};
export const paintToolChain: Art = (p, t) => {
  p.sky("#101829", "#313961");
  repeat(3, (i) => {
    const k = clamp(3 * t - i),
      x = 140 + (i - 1) * (82 - 23 * k);
    p.box(x, 58, 80, 36, k === 1 ? mint : iris, 18, 0.41 - 0.82 * (i % 2), 5);
    p.dot(x, 58, 6, k === 1 ? milk : night);
  });
};
export const paintTemperatureFlame: Art = (p, t) => {
  p.sky("#270f26", "#982e28");
  repeat(12, (i, u) => {
    const h = 16 + 74 * t * (1 - u * 0.8);
    p.oval(
      140 + 21 * s(i * 2),
      90 - h * 0.5,
      16 - u * 9,
      h * 0.56,
      i < 6 ? flame : gold,
      0.42 * s(i + t),
      0,
      0.88,
    );
  });
  p.oval(140, 83, 11, 10 + 13 * t, milk);
};
export const paintEmbeddingMap: Art = (p, t) => {
  p.sky("#111129", "#373372");
  repeat(3, (i) => {
    const x = 58 + 82 * i,
      d = clamp(1 - abs(i - 2 * t));
    repeat(13, (j, u) =>
      p.dot(
        x + c(j * 9) * u * (22 + d * 23),
        58 + s(j * 9) * u * 42,
        2 + d * 2,
        [mint, iris, pink][i],
      ),
    );
    p.oval(x, 58, 32 + d * 11, 48, milk, 0, 1, d);
  });
};
export const paintStreamRibbon: Art = (p, t) => {
  p.sky("#081a37", "#2a458b");
  for (const j of [-1, 1]) {
    const f = (i: number) => 58 + j * s(i * 0.41 + t * 5) * (5 + 35 * t);
    repeat(24, (i) =>
      p.line(
        8 + i * 11,
        f(i),
        19 + i * 11,
        f(i + 1),
        j === 1 ? ice : pink,
        3 + 3 * s(i * 0.6) ** 2,
      ),
    );
  }
};
export const paintHumanHandoff: Art = (p, t) => {
  p.sky("#201232", "#65447a");
  p.box(54, 58, 52, 44, ice, 11);
  p.box(54, 57, 42, 25, night, 8);
  for (const j of [-1, 1]) p.dot(54 + j * 9, 57, 4, mint);
  p.dot(226, 42, 16, gold);
  p.oval(226, 78, 28, 17, gold);
  p.box(97 + 86 * t, 61 - 26 * s(t * pi), 12, 38, milk, 6, t * pi);
};

export const paintElasticMenu: Art = (p, t, m) => {
  p.sky("#2d0e35", "#993d72");
  const x = 55 + 170 * t,
    y = 73 + 21 * m;
  repeat(3, (i) => {
    p.line(55 + i * 85, 31, x, y, pink, 5);
    p.dot(55 + i * 85, 31, 11, milk);
    p.dot(55 + i * 85, 31, 6, night);
  });
  p.dot(x, y, 17, gold);
};
export const paintMagneticCheckbox: Art = (p, t) => {
  p.sky("#121226", "#463889");
  repeat(28, (i, u) => {
    const x = i < 11 ? 119 + i * 1.6 : 135 + (i - 11) * 1.7,
      y = i < 11 ? 55 + i * 1.6 : 72 - (i - 11) * 2;
    p.box(
      (15 + 249 * u) * (1 - t) + x * t,
      (56 + 40 * s(i * 23)) * (1 - t) + y * t,
      10,
      4,
      i % 3 ? mint : milk,
      2,
      i * (1 - t) + t * (i < 11 ? 0.8 : -0.9),
    );
  });
  p.box(140, 58, 72, 72, ice, 20, 0, 1, 0.5);
};
export const paintInkSwitch: Art = (p, t) => {
  p.sky("#bf9a74", "#fee8b3");
  repeat(25, (i, u) => {
    const r = 17 + (i % 4) * 39 * t,
      a = tau * u;
    p.dot(140 + r * c(a), 58 + r * 0.43 * s(a), 4 + (i % 5) + t * 19, night);
  });
  p.dot(140, 58, 12 + 52 * t, night);
  p.oval(140, 58, 12, 12, milk, 0, 2, t);
};
export const paintOrigamiUpload: Art = (p, t, m) => {
  p.sky("#113865", "#3186ba");
  repeat(4, (i) => p.box(35 + i * 67, 22 + i * 21, 45, 2, milk, 1, 0, 0, 0.25));
  const x = 140 + 53 * m,
    y = 57 - 17 * m;
  repeat(12, (i, u) => {
    p.box(
      x - 33 + 66 * u,
      y + u * 17 * m,
      7,
      71 * (1 - m * u),
      i < 6 ? milk : ice,
      1,
      -m * 0.95,
    );
  });
  p.line(x - 34, y - 35 + 57 * m, x + 33, y + 35 - 70 * m, night, 1.4);
  p.line(x - 16, y + 8, x + 12, y - 15, night, 1.2, 1 - m);
  p.line(x - 11, y + 15, x + 17, y - 8, night, 1.2, 1 - m);
  repeat(3, (i) =>
    p.line(12, 74 + i * 10, x - 57, 74 + i * 10 - 21 * m, milk, 2, m),
  );
};
export const paintGravityGrid: Art = (p, t) => {
  p.sky("#241135", "#59459c");
  repeat(9, (i) => {
    const x = (i % 3) - 1,
      y = Math.floor(i / 3) - 1,
      a = clamp(t * 2),
      b = clamp(t * 2 - 1);
    p.box(
      140 + x * 33 * (a - b) + b * i * 4,
      58 + y * (27 - 14 * b) + x * (1 - a) * 8,
      111 - 84 * a + 48 * b,
      6 + 16 * a,
      [pink, mint, iris][i % 3],
      4,
      b * 0.26 * s(i),
      0,
      0.86,
    );
  });
};
export const paintNewtonCounter: Art = (p, t, m) => {
  p.sky("#061f32", "#285574");
  p.line(54, 16, 226, 16, ice, 3);
  repeat(5, (i) => {
    const a =
        i === 0 ? -0.93 * (1 - t) * (1 - m) : i === 4 ? 0.93 * t + m * 0.65 : 0,
      x = 88 + i * 26;
    p.line(x, 16, x + 62 * s(a), 16 + 62 * c(a), milk);
    glass(p, x + 62 * s(a), 16 + 62 * c(a), 13, i % 2 ? mint : gold);
  });
};
export const paintSpringScale: Art = (p, t) => {
  p.sky("#20192b", "#59445c");
  p.box(140, 10, 88, 6, gold, 3);
  repeat(10, (i) => p.oval(140, 15 + i * (2 + t * 5), 18, 4, milk, 0.1, 1.5));
  p.box(140, 50 + t * 47, 53, 26, gold, 5);
  p.box(138, 45 + t * 47, 40, 3, milk, 1);
};
export const paintDominoRun: Art = (p, t, m) => {
  p.sky("#1a1129", "#573263");
  repeat(9, (i) => {
    const a = 1.21 * clamp(t * 2.5 - i * 0.15) * (1 - clamp(t * 5 - 4)),
      x = 27 + i * 26;
    p.box(x + 28 * s(a), 89 - 28 * c(a), 13, 56, i % 2 ? flame : gold, 3, a);
    p.dot(x + 46 * s(a), 89 - 46 * c(a), 3, night);
  });
  p.line(14, 91, 273, 91, milk, 2);
};
export const paintPendulumTempo: Art = (p, t) => {
  p.sky("#281522", "#83464b");
  p.box(140, 96, 112, 12, gold, 3);
  for (const j of [-1, 1]) p.line(140 + j * 50, 91, 140 + j * 15, 16, milk, 2);
  const a = (t - 0.5) * 2.2;
  p.line(140, 91, 140 + 78 * s(a), 91 - 78 * c(a), milk, 4);
  p.dot(140 + (70 - 31 * t) * s(a), 91 - (70 - 31 * t) * c(a), 12, gold);
};
export const paintGyroLock: Art = (p, t) => {
  p.sky("#10102b", "#4c4681");
  repeat(5, (i, u) =>
    p.oval(
      140,
      58,
      50 - i * 5,
      14 + 12 * t,
      [ice, pink, gold, mint, milk][i],
      pi * u * (1 - t),
      2,
    ),
  );
  p.box(140, 58, 23, 19, milk, 5, t * pi);
  p.dot(140, 58, 4, night);
};
export const paintPressureGauge: Art = (p, t) => {
  p.sky("#251728", "#684051");
  repeat(25, (i, u) => {
    const a = pi + (pi * i) / 24;
    p.box(
      140 + 72 * c(a),
      94 + 72 * s(a),
      i % 4 ? 9 : 21,
      3,
      u > 0.73 ? flame : milk,
      1,
      a,
    );
  });
  p.line(140, 94, 140 - 59 * c(t * pi), 94 - 59 * s(t * pi), gold, 4);
  p.dot(140, 94, 9, milk);
};
export const paintBouncePad: Art = (p, t, m) => {
  p.sky("#201438", "#6532ad");
  const d = 12 * s(t * tau) ** 2;
  for (const j of [-1, 1]) {
    p.line(140 + 76 * j, 79, 140, 82 + d, mint, 5);
    p.line(140 + 76 * j, 79, 140 + 78 * j, 101, milk, 3);
  }
  p.oval(140, 65 + d - 46 * m ** 4, 17 + d * 0.3, 17 - d * 0.23, gold);
};
export const paintPetalPicker: Art = (p, t) => {
  p.sky("#28133a", "#7a315c");
  repeat(14, (i, u) => {
    const a = tau * u,
      r = 7 + 23 * t;
    p.oval(
      140 + r * c(a),
      58 + r * s(a),
      18,
      6 + 5 * t,
      i % 2 ? pink : gold,
      a + t * 0.2,
      0,
      0.86,
    );
  });
  p.dot(140, 58, 11, milk);
};
export const paintFireflyJar: Art = (p, t) => {
  p.sky("#041f24", "#134b51");
  p.box(140, 62, 86, 88, ice, 15, 0, 2);
  p.box(140, 16, 77, 10, gold, 3);
  repeat(15, (i) => {
    const x = 140 + (113 - 82 * t) * s(i * 23 + t),
      y = 62 + 31 * c(i * 52 + t);
    p.dot(x, y, 7, gold, 0.12 + t * 0.2);
    p.dot(x, y, 2, milk);
  });
};
export const paintVineProgress: Art = (p, t) => {
  p.sky("#0c2225", "#28643c");
  const y = (i: number) => 58 + 21 * s(i * 0.52);
  repeat(20, (i) => {
    const x = 20 + 12 * i,
      a = clamp(t * 20 - i);
    p.line(x, y(i), x + 12, y(i + 1), mint, 3, 0.15 + 0.85 * a);
    p.oval(
      x,
      y(i) + (i % 2 ? 10 : -10),
      11 * a,
      5 * a,
      i % 3 ? mint : gold,
      i % 2 ? 0.89 : -0.89,
    );
  });
};
export const paintButterflyFold: Art = (p, t) => {
  p.sky("#160b33", "#653594");
  for (const j of [-1, 1]) {
    const w = 12 + 27 * t;
    p.oval(140 + j * w, 43, w, 23, iris, -0.54 * j);
    p.oval(140 + j * w * 0.78, 77, w * 0.79, 20, pink, 0.56 * j);
    p.dot(140 + j * w, 42, 11, night);
    p.dot(140 + j * w, 42, 6, ice);
    p.line(140, 51, 140 + j * 15, 20, milk, 1.5);
  }
  p.oval(140, 61, 5, 29, night);
};
export const paintRipplePond: Art = (p, t, m) => {
  p.sky("#062536", "#1e6670");
  repeat(7, (_, u) => {
    const r = (u + t) % 1;
    p.oval(140, 72, 131 * r, 38 * r, ice, 0, 2, 1 - r);
  });
  p.oval(140, 26 + 42 * m, 8, 12, milk);
};
export const paintWindGrass: Art = (p, t) => {
  p.sky("#14403e", "#6e9859");
  p.dot(192, 31, 23, gold);
  repeat(29, (i, u) => {
    const x = i * 11 - 29,
      h = 31 + 53 * s(i * 2) ** 2;
    p.line(x, 115, x + t * 27, 115 - h * 0.6, mint, 3);
    p.line(
      x + t * 27,
      115 - h * 0.6,
      x + t * 68,
      115 - h,
      i % 2 ? gold : mint,
      2,
    );
    p.oval(x + t * 68, 115 - h, 3, 10, milk, 0.2 + t);
  });
};
export const paintSeedCounter: Art = (p, t) => {
  p.sky("#172722", "#486837");
  p.oval(140, 58, 119, 29, mint, 0, 2);
  p.oval(140, 58, 113, 24, night);
  repeat(10, (i) => {
    p.dot(42 + i * 22, 58 + 6 * s(i), 10, i < 10 * t ? gold : "#334236");
    p.dot(39 + i * 22, 55 + 6 * s(i), 2, milk, 0.5);
  });
};
export const paintCoralFan: Art = (p, t) => {
  p.sky("#09243c", "#154358");
  function branch(x: number, y: number, a: number, len: number, n: number) {
    const u = x + len * s(a),
      v = y - len * c(a);
    p.line(x, y, u, v, n > 1 ? flame : pink, n + 1);
    if (n)
      for (const j of [-1, 1])
        branch(u, v, a + j * (0.15 + t * 0.74), len * 0.83, n - 1);
    else p.dot(u, v, 3, milk);
  }
  branch(140, 110, 0, 28, 4);
};
export const paintJellyfishPulse: Art = (p, t) => {
  p.sky("#09123a", "#432483");
  repeat(8, (i) => {
    const x = 105 + i * 10;
    p.line(x, 46, x + 11 * s(i + t * 6), 74, pink, 2);
    p.line(
      x + 11 * s(i + t * 6),
      74,
      x + 17 * c(i + t * 6),
      94 + (i % 4) * 4,
      ice,
      2,
    );
  });
  p.oval(140, 39, 37 + t * 22, 30 - 12 * t, pink, 0, 0, 0.75);
  p.oval(140, 49, 37 + t * 22, 9, milk, 0, 2);
};
export const paintFeatherSwitch: Art = (p, t) => {
  p.sky("#180f31", "#513f86");
  p.line(83, 97, 197, 17, gold, 2);
  repeat(17, (i, u) => {
    const x = 100 + u * 90,
      y = 85 - u * 64,
      h = 30 * s(u * pi);
    for (const j of [-1, 1])
      p.line(
        x,
        y,
        x + 12 + j * h * (1 - t * 0.6),
        y - 9 + j * h,
        milk,
        4,
        0.5 + u * 0.5,
      );
  });
};

function letters(
  text: string,
  fn: (letter: string, x: number, i: number, z: number, u: number) => void,
) {
  const list = Array.from(text).slice(0, 16),
    z = Math.min(39, 230 / list.length);
  list.forEach((letter, i) =>
    fn(letter, 140 + z * (i - (list.length - 1) / 2), i, z, i / list.length),
  );
}
export const paintTidalType: Art = (p, t, m, text) => {
  p.sky("#072b52", "#188980");
  letters(text, (ch, x, i, z, u) => {
    const a = u * tau + t * tau;
    p.glyph(ch, x, 58 + (12 + 12 * m) * s(a), z, milk, 0.31 * c(a));
    p.oval(x, 88 + 9 * s(a), z / 3, 2, ice);
  });
};
export const paintSplitFlap: Art = (p, t, m, text) => {
  p.sky("#22192b", "#624159");
  letters(text, (ch, x, i, z, u) => {
    const d = abs(c(clamp(t * 2 - u) * pi));
    p.box(x, 58, z - 3, z * 1.6, night, 4);
    p.glyph(ch, x, 58, z * 0.85 * d + 0.1, gold);
    p.box(x, 58, z - 3, 2, "#070610");
  });
};
export const paintGravityType: Art = (p, t, m, text) => {
  p.sky("#301620", "#ad4026");
  letters(text, (ch, x, i, z, u) => {
    const h = m * 53 * abs(s(u * 3 + t * 6));
    p.glyph(ch, x, 78 - h, z, milk, m * s(i) * 0.5);
    p.oval(x, 97, z * 0.43 - h * 0.08, 2, gold);
  });
};
export const paintOrbitType: Art = (p, t, m, text) => {
  p.sky("#120b2d", "#674795");
  p.oval(140, 58, 34, 34, pink, 0, 1);
  p.glyph("✶", 140, 58, 34, gold, t * tau);
  letters(text, (ch, x, i, z, u) => {
    const a = (u + t) * tau;
    p.glyph(ch, 140 + 43 * s(a), 58 - 43 * c(a), Math.min(22, z), milk, a);
  });
};
export const paintRibbonType: Art = (p, t, m, text) => {
  p.sky("#430d2b", "#b53b66");
  letters(text, (ch, x, i, z, u) => {
    const a = t * tau + u * 5,
      y = 58 + 16 * s(a);
    p.box(x, y, z + 6, z * 1.54, i % 2 ? gold : milk, 2, 0.32 * c(a));
    p.glyph(ch, x, y, z * 0.76, night, 0.32 * c(a));
  });
};
export const paintEchoType: Art = (p, t, m, text) => {
  p.sky("#0c163c", "#3a3382");
  letters(text, (ch, x, i, z, u) =>
    repeat(4, (j) =>
      p.glyph(
        ch,
        x + (j - 3) * (5 + m * 4),
        58 + (3 - j) * 8 * s(u * 6 + t * tau),
        z,
        [iris, ice, pink, milk][j],
        0,
        (j + 1) / 4,
      ),
    ),
  );
};
export const paintStencilType: Art = (p, t, m, text) => {
  p.sky("#6a2a13", "#da6a2e");
  letters(text, (ch, x, i, z, u) => {
    const y = 58 - 33 * m * s(u * 3 + t * 6);
    p.box(x, y, z - 2, z * 1.25, milk, 2, (i % 2 ? 1 : -1) * 0.07);
    p.glyph(ch, x, y, z * 0.85, night);
    p.box(x, y, 2, z, milk);
  });
};
export const paintConstellationType: Art = (p, t, m, text) => {
  p.sky("#040e28", "#2c3b6d");
  stars(p);
  let X = 18,
    Y = 32;
  letters(text, (ch, x, i, z, u) => {
    const y = 53 + 24 * s(i * 2 + t * tau);
    p.line(X, Y, x, y, ice);
    p.dot(x, y, 17, night);
    p.oval(x, y, 18, 18, ice, 0, 1);
    p.glyph(ch, x, y, z * 0.65, milk);
    X = x;
    Y = y;
  });
};
export const paintHoloDeck: Art = (p, t) => {
  p.sky("#041c39", "#22517a");
  repeat(5, (i, u) => {
    const x = 140 + u * 47 * t,
      y = 83 - i * 12;
    p.oval(x, y, 58, 23 - 18 * s(pi * t), i === 4 ? mint : ice, -t * 0.26, 2);
    p.oval(x, y, 56, 20 - 18 * s(pi * t), ice, -t * 0.26, 0, 0.13);
  });
};
export const paintTunnelZoom: Art = (p, t) => {
  p.sky("#120e35", "#4c2580");
  repeat(10, (i, u) => {
    const k = (t * 2 + u) % 1;
    p.box(
      95 + t * 90 + (45 - t * 90) * k,
      58,
      15 + 260 * k * k,
      8 + 105 * k * k,
      i % 2 ? pink : ice,
      2,
      0.2 * t,
      1.2,
    );
  });
};
export const paintParallaxAtlas: Art = (p, t) => {
  p.sky("#15344e", "#e37e45");
  p.dot(180 - t * 100, 28, 18, milk);
  repeat(3, (i) => {
    const y = 52 + i * 26;
    repeat(17, (j, u) =>
      p.box(
        j * 18,
        y + 40 + 16 * s(u * 8 + t * (i + 1) * 3),
        20,
        80,
        [iris, mint, ice][i],
        4,
        0,
        0,
        0.65,
      ),
    );
  });
};
export const paintCubeNavigator: Art = (p, t) => {
  p.sky("#111532", "#37318b");
  const nodes = Array.from({ length: 8 }, (_, i) => {
    const a = 0.36 + t * pi * 0.55,
      x = i & 1 ? 29 : -29,
      y = i & 2 ? 29 : -29,
      z = i & 4 ? 29 : -29,
      b = 0.24 + t * 1.12;
    return [
      140 + x * c(a) - z * s(a),
      58 + y * c(b) + (x * s(a) + z * c(a)) * s(b),
    ];
  });
  nodes.forEach(([x, y], i) => {
    for (const j of [1, 2, 4])
      if (!(i & j)) {
        const [u, v] = nodes[i + j];
        p.line(x, y, u, v, j === 4 ? pink : ice, 2);
      }
    p.dot(x, y, 3, milk);
  });
};
export const paintStackElevator: Art = (p, t) => {
  p.sky("#15113c", "#3a3870");
  repeat(11, (i) => {
    p.box(140, 103 - i * 9, 118, 6, iris, 2, 0, 1, 0.6);
    p.dot(62, 103 - i * 9, 2, i <= t * 10 ? gold : night);
  });
  p.box(140, 103 - 90 * t, 80, 11, gold, 3);
  p.box(140, 101 - 90 * t, 52, 2, milk);
};
export const paintFoldSpace: Art = (p, t) => {
  p.sky("#22112a", "#9d3854");
  const faces = [
    [0, 0],
    [-1, 0],
    [1, 0],
    [2, 0],
    [0, -1],
    [0, 1],
  ];
  faces.forEach(([x, y], i) => {
    const X = 140 - 16 * t + x * 33 * t + ((i % 3) - 1) * 18 * (1 - t),
      Y = 58 + y * 33 * t + (i < 3 ? -12 : 12) * (1 - t);
    p.box(
      X,
      Y,
      31,
      31,
      [gold, flame, iris, ice, milk, pink][i],
      3,
      pi * 0.25 * (1 - t),
      0,
      0.92,
    );
    p.dot(X, Y, 3, night);
  });
};
