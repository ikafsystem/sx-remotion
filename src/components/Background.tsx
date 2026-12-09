import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const GOLD = "rgba(245, 197, 66, 0.55)";
const ACCENT = "#E10600";

const NOTES = [
  { glyph: "♪", x: 90, y: 1470, size: 96, phase: 0 },
  { glyph: "♫", x: 930, y: 1210, size: 118, phase: 1.7 },
  { glyph: "♬", x: 700, y: 1660, size: 88, phase: 3.1 },
  { glyph: "♪", x: 220, y: 1800, size: 74, phase: 4.4 },
];

const DUST_COUNT = 26;

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 18%, #2A0400 0%, #120101 42%, #000000 78%), linear-gradient(180deg, #000000 0%, #1A0200 62%, #000000 100%)",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 46%, rgba(225,6,0,0.16) 0%, rgba(225,6,0,0.05) 32%, rgba(0,0,0,0) 62%)",
        }}
      />

      {NOTES.map((note, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: note.x,
            top: note.y,
            fontSize: note.size,
            color: ACCENT,
            opacity: interpolate(
              Math.sin((frame + i * 40) / 90),
              [-1, 1],
              [0.06, 0.16],
            ),
            translate: `0px ${interpolate(
              Math.sin((frame + note.phase * 30) / 70),
              [-1, 1],
              [18, -18],
            )}px`,
            rotate: `${interpolate(
              Math.sin((frame + i * 50) / 110),
              [-1, 1],
              [-6, 6],
            )}deg`,
          }}
        >
          {note.glyph}
        </div>
      ))}

      {Array.from({ length: DUST_COUNT }).map((_, i) => {
        const x = (i * 173 + 41) % 1040;
        const baseY = (i * 311 + 90) % 1860;
        const drift = ((frame * (0.5 + (i % 5) * 0.12) + i * 37) % 80) - 40;
        const size = 3 + (i % 4);
        return (
          <div
            key={`dust-${i}`}
            style={{
              position: "absolute",
              left: x,
              top: baseY,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: GOLD,
              boxShadow: "0 0 8px rgba(245,197,66,0.5)",
              opacity: interpolate(
                Math.sin((frame + i * 23) / 60),
                [-1, 1],
                [0.15, 0.55],
              ),
              translate: `0px ${drift}px`,
            }}
          />
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          bottom: 40,
          height: 90,
          display: "flex",
          alignItems: "flex-end",
          gap: 8,
          opacity: 0.14,
        }}
      >
        {Array.from({ length: 48 }).map((_, i) => (
          <div
            key={`eq-${i}`}
            style={{
              flex: 1,
              height:
                12 +
                Math.abs(Math.sin(frame * 0.06 + i * 0.72)) *
                  (34 + (i % 4) * 10),
              backgroundColor: ACCENT,
              borderRadius: 2,
            }}
          />
        ))}
      </div>

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
