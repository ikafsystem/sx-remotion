import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChibiSide } from "../../data/angklung";

export type SubtitleCardProps = {
  readonly text: string;
  readonly highlight: string;
  readonly accent: string;
  readonly side: ChibiSide;
};

/**
 * Fixed bar at y=1080..1180, directly above the chibi (top at y=1240).
 * Width 860 (left 60, right edge x=920) — narrowed after real-YouTube
 * layout QC 2026-12-09: at width 960 the right edge (x=1020) touched the
 * right-rail icons. Accent and text direction follow the character's side.
 * Font size steps down once so the longest line still fits in two lines
 * inside the 100px bar.
 */
export const SubtitleCard: React.FC<SubtitleCardProps> = ({
  text,
  highlight,
  accent,
  side,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.5, stiffness: 160 },
    durationInFrames: 12,
  });

  const highlightIndex = text.indexOf(highlight);
  const before = highlightIndex >= 0 ? text.slice(0, highlightIndex) : text;
  const after =
    highlightIndex >= 0 ? text.slice(highlightIndex + highlight.length) : "";

  const fontSize = text.length <= 32 ? 46 : 40;

  return (
    <div
      style={{
        position: "absolute",
        top: 1080,
        left: 60,
        width: 860,
        height: 100,
        zIndex: 7,
        display: "flex",
        flexDirection: side === "left" ? "row" : "row-reverse",
        alignItems: "center",
        gap: 24,
        padding: "0 30px",
        backgroundColor: "rgba(255,255,255,0.96)",
        borderRadius: 12,
        borderBottom: `5px solid ${accent}`,
        boxShadow: "0 18px 44px rgba(0,0,0,0.42)",
        opacity: interpolate(enter, [0, 1], [0, 1]),
        translate: `${interpolate(enter, [0, 1], [side === "left" ? -40 : 40, 0])}px 0px`,
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: 12,
          height: 62,
          borderRadius: 3,
          backgroundColor: accent,
        }}
      />
      <div
        style={{
          width: "100%",
          fontSize,
          fontWeight: 800,
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          lineHeight: 1.08,
          letterSpacing: -0.4,
          color: "#141414",
          textAlign: side === "left" ? "left" : "right",
        }}
      >
        {before}
        {highlightIndex >= 0 ? (
          <span style={{ color: accent, whiteSpace: "nowrap" }}>
            {highlight}
          </span>
        ) : null}
        {after}
      </div>
    </div>
  );
};
