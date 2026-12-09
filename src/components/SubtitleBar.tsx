import React from "react";
import type { ChibiSide } from "../data/guitar";

export type SubtitleBarProps = {
  readonly text: string;
  readonly highlight: string;
  readonly side: ChibiSide;
};

// Long horizontal bar at y=1000..1100. Static: only the text changes per
// scene. Direction follows the chibi: the accent and text align to the side
// the character stands on.
export const SubtitleBar: React.FC<SubtitleBarProps> = ({
  text,
  highlight,
  side,
}) => {
  const highlightIndex = text.indexOf(highlight);
  const before =
    highlightIndex >= 0 ? text.slice(0, highlightIndex) : text;
  const after =
    highlightIndex >= 0 ? text.slice(highlightIndex + highlight.length) : "";

  const accent = (
    <div
      style={{
        flexShrink: 0,
        width: 12,
        height: 64,
        borderRadius: 3,
        backgroundColor: "#E10600",
      }}
    />
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 1000,
        left: 60,
        width: 960,
        height: 100,
        display: "flex",
        flexDirection: side === "left" ? "row" : "row-reverse",
        alignItems: "center",
        gap: 24,
        padding: "0 32px",
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        boxShadow: "0 16px 42px rgba(0,0,0,0.45)",
      }}
    >
      {accent}
      <div
        style={{
          fontSize: 44,
          fontWeight: 800,
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          lineHeight: 1.1,
          letterSpacing: -0.4,
          color: "#0A0A0A",
          textAlign: side === "left" ? "left" : "right",
          width: "100%",
        }}
      >
        {before}
        {highlightIndex >= 0 ? (
          <span style={{ color: "#E10600" }}>{highlight}</span>
        ) : null}
        {after}
      </div>
    </div>
  );
};
