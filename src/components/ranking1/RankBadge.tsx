import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * RankBadge — big rank number badge for the Ranking format (K03).
 * Rendered as Remotion text, never baked into the hero image, so the
 * color stays consistent and can be animated. Position mirrors the quiz
 * card (top 220) to stay clear of the top YouTube UI.
 *
 * Colors are per-rank (Sairen's decision 2026-12-10): #5 blue, #4 teal,
 * #3 orange, #2 red (brand), #1 gold. White bold text on all of them.
 */
export const RankBadge: React.FC<{
  readonly rank: number;
  readonly color: string;
}> = ({ rank, color }) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 12], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        left: 60,
        width: 840,
        height: 190,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: color,
        border: "8px solid white",
        borderRadius: 48,
        boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <span
        style={{
          color: "white",
          fontSize: 130,
          fontWeight: 900,
          fontFamily: "Arial, sans-serif",
          lineHeight: 1,
        }}
      >
        #{rank}
      </span>
    </div>
  );
};
