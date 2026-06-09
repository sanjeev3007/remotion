import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene1Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({
    fps,
    frame: Math.max(0, frame - 10),
    config: { damping: 14 },
  });

  const subtitleOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const titleY = interpolate(titleProgress, [0, 1], [50, 0]);
  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ position: "relative" }}>
        <h1
          style={{
            fontSize: "120px",
            color: "#1F2937",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 900,
            margin: 0,
            transform: `translateY(${titleY}px)`,
            opacity: titleOpacity,
            textShadow: "4px 4px 0px rgba(0,0,0,0.05)",
          }}
        >
          LLM vs AI Agent
        </h1>

        {/* Doodles */}
        {frame > 30 && (
          <div
            style={{
              position: "absolute",
              top: "-40px",
              right: "-60px",
              fontSize: "60px",
              transform: `scale(${spring({ fps, frame: frame - 30, config: { damping: 10 } })}) rotate(15deg)`,
            }}
          >
            ✨
          </div>
        )}
        {frame > 45 && (
          <div
            style={{
              position: "absolute",
              bottom: "-20px",
              left: "-80px",
              fontSize: "60px",
              transform: `scale(${spring({ fps, frame: frame - 45, config: { damping: 10 } })}) rotate(-15deg)`,
            }}
          >
            🤖
          </div>
        )}
      </div>

      <h2
        style={{
          fontSize: "48px",
          color: "#E85D75",
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          marginTop: "40px",
          opacity: subtitleOpacity,
          fontStyle: "italic",
        }}
      >
        Why Agents Are More Than Just Chatbots
      </h2>
    </AbsoluteFill>
  );
};
