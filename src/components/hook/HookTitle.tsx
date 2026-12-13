import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type HookLine = {
  readonly text: string;
  readonly accent?: boolean;
};

export type HookLogo = "spotify" | "youtube" | "instagram";

/**
 * Big hook title for scene 1 (locked by Sairen 2026-12-12): topic lines in
 * white, the giant-number line in accent gold, optional platform logo above.
 * Animation: pop-in spring + hard shake for ~0.3s that settles; the accent
 * (number) line shakes a little longer to pull the eye. Logo is drawn in
 * code (simple geometric marks), never baked into the AI illustration.
 */
const SpotifyMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="48" fill="#1DB954" />
    <g fill="none" stroke="#0A0A0E" strokeWidth="7" strokeLinecap="round">
      <path d="M 28 38 Q 50 30 72 40" />
      <path d="M 31 52 Q 50 45 69 54" />
      <path d="M 34 65 Q 50 59 66 67" />
    </g>
  </svg>
);

const YoutubeMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 100 72">
    <rect x="2" y="2" width="96" height="68" rx="16" fill="#FF0000" />
    <path d="M 42 22 L 68 36 L 42 50 Z" fill="#FFFFFF" />
  </svg>
);

const InstagramMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <defs>
      <linearGradient id="ig-grad" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#FEDA75" />
        <stop offset="35%" stopColor="#FA7E1E" />
        <stop offset="65%" stopColor="#D62976" />
        <stop offset="100%" stopColor="#4F5BD5" />
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="92" height="92" rx="26" fill="url(#ig-grad)" />
    <rect x="24" y="24" width="52" height="52" rx="15" fill="none" stroke="#FFFFFF" strokeWidth="6" />
    <circle cx="50" cy="50" r="13" fill="none" stroke="#FFFFFF" strokeWidth="6" />
    <circle cx="68" cy="32" r="4.5" fill="#FFFFFF" />
  </svg>
);

const shake = (frame: number, start: number, length: number, amp: number) => {
  const t = frame - start;
  if (t < 0 || t > length) return { x: 0, y: 0 };
  const decay = 1 - t / length;
  return {
    x: Math.sin(t * 2.4) * amp * decay,
    y: Math.cos(t * 3.1) * amp * 0.6 * decay,
  };
};

export const HookTitle: React.FC<{
  lines: readonly HookLine[];
  logo?: HookLogo;
}> = ({ lines, logo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 160 } });
  const scale = interpolate(pop, [0, 1], [0.5, 1]);
  const blockShake = shake(frame, 2, 10, 13);

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: 0,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `translate(${blockShake.x}px, ${blockShake.y}px) scale(${scale})`,
        pointerEvents: "none",
      }}
    >
      {logo ? (
        <div style={{ marginBottom: 16, filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.45))" }}>
          {logo === "spotify" ? (
            <SpotifyMark size={96} />
          ) : logo === "instagram" ? (
            <InstagramMark size={96} />
          ) : (
            <YoutubeMark size={110} />
          )}
        </div>
      ) : null}
      {lines.map((line, i) => {
        const lineShake = line.accent ? shake(frame, 4, 18, 9) : { x: 0, y: 0 };
        return (
          <div
            key={i}
            style={{
              fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
              fontSize: line.accent ? 102 : 92,
              fontWeight: 900,
              letterSpacing: 1,
              lineHeight: 1.08,
              textAlign: "center",
              color: line.accent ? "#F59E0B" : "#FFFFFF",
              WebkitTextStroke: "9px #0A0A0E",
              paintOrder: "stroke fill",
              textShadow: "0 7px 0 rgba(0,0,0,0.45)",
              transform: `translate(${lineShake.x}px, ${lineShake.y}px)`,
            }}
          >
            {line.text}
          </div>
        );
      })}
    </div>
  );
};
