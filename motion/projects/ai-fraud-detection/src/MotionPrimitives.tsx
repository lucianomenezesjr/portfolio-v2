import React from 'react';

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bezier = (x1: number, y1: number, x2: number, y2: number) => {
  const ax = 1 - 3 * x2 + 3 * x1, bx = 3 * x2 - 6 * x1, cx = 3 * x1;
  const ay = 1 - 3 * y2 + 3 * y1, by = 3 * y2 - 6 * y1, cy = 3 * y1;
  const sx = (u: number) => ((ax * u + bx) * u + cx) * u;
  const sy = (u: number) => ((ay * u + by) * u + cy) * u;
  const dx = (u: number) => (3 * ax * u + 2 * bx) * u + cx;
  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let u = t;
    for (let i = 0; i < 8; i += 1) {
      const d = dx(u);
      if (Math.abs(d) < 1e-6) break;
      u -= (sx(u) - t) / d;
    }
    return sy(Math.max(0, Math.min(1, u)));
  };
};

export const EASE = {
  linear: (t: number) => clamp01(t),
  out: bezier(0.22, 1, 0.36, 1),
  snappy: bezier(0.16, 1, 0.3, 1),
  smooth: bezier(0.65, 0, 0.35, 1),
  in: bezier(0.7, 0, 0.84, 0),
  overshoot: bezier(0.34, 1.45, 0.64, 1),
};

export const ramp = (frame: number, start: number, duration: number, ease = EASE.out) =>
  ease(clamp01((frame - start) / Math.max(1, duration)));

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export const SpeedBlur: React.FC<{vx: number; vy?: number; amount?: number; max?: number; children: React.ReactNode}> = ({vx, vy = 0, amount = 0.32, max = 18, children}) => {
  const speed = Math.hypot(vx, vy);
  const blur = Math.min(max, speed * amount);
  if (blur < 0.35) return <>{children}</>;
  const angle = (Math.atan2(vy, vx) * 180) / Math.PI;
  return <div style={{filter: `blur(${blur.toFixed(2)}px)`, transform: `rotate(${angle}deg)`, transformOrigin: 'center'}}>{children}</div>;
};

export const Grid: React.FC<{opacity?: number}> = ({opacity = 0.5}) => (
  <div style={{position: 'absolute', inset: 0, opacity, pointerEvents: 'none', backgroundImage: 'linear-gradient(rgba(117,151,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(117,151,255,.12) 1px, transparent 1px)', backgroundSize: '48px 48px'}} />
);
