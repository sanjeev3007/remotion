import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ComparisonTable } from "../components/ComparisonTable";

export const Scene6Comparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    fps,
    frame: Math.max(0, frame - 10),
    config: { damping: 12 },
  });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", backgroundColor: "transparent" }}>
      <h2
        style={{
          fontSize: "60px",
          color: "#1F2937",
          fontFamily: "'Inter', sans-serif",
          fontWeight: 800,
          margin: 0,
          marginBottom: "60px",
          transform: `scale(${titleScale})`,
        }}
      >
        Final Comparison
      </h2>

      <ComparisonTable delay={20} />
    </AbsoluteFill>
  );
};
