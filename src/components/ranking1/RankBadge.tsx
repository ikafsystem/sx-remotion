import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * RankBadge — round rank number badge for the Ranking format (K03).
 * Rendered as Remotion text, never baked into the hero image, so the
 * color stays consistent and can be animated.
 *
 * REVISI 2026-12-10 (Sairen, setelah lihat hasil render): badge lama
 * terlalu lebar (840x190) dan menutupi hero — viewer langsung skip karena
 * banyak alat musik yang bentuknya tidak mereka kenal, jadi pesan tidak
 * tersampaikan. Badge baru BULAT, kecil (200px), di kiri, tepi kirinya
 * sejajar dengan margin kiri subtitle bar (left 60), posisi atas tetap
 * top 220 supaya jauh dari UI bawah YouTube.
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
        width: 200,
        height: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: color,
        border: "8px solid white",
        borderRadius: "50%",
        boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <span
        style={{
          color: "white",
          fontSize: 110,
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
