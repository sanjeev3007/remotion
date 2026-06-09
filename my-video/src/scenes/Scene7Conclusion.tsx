import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const Scene7Conclusion: React.FC = () => {
  const frame = useCurrentFrame();

  const zoomScale = interpolate(frame, [0, 60], [1, 1.1], { extrapolateRight: "clamp" });

  const text1Opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const text2Opacity = interpolate(frame, [15, 30], [0, 1], { extrapolateRight: "clamp" });
  const equationOpacity = interpolate(frame, [30, 45], [0, 1], { extrapolateRight: "clamp" });

  const fadeOutOpacity = interpolate(frame, [50, 60], [1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "transparent",
      transform: `scale(${zoomScale})`,
      opacity: fadeOutOpacity,
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "40px" }}>
        <h2
          style={{
            fontSize: "70px",
            color: "#1F2937",
            fontWeight: 800,
            margin: 0,
            opacity: text1Opacity,
          }}
        >
          Every Agent uses an LLM
        </h2>

        <h2
          style={{
            fontSize: "70px",
            color: "#E85D75",
            fontWeight: 800,
            margin: 0,
            opacity: text2Opacity,
          }}
        >
          Not every LLM is an Agent
        </h2>

        <div
          style={{
            fontSize: "40px",
            color: "#10B981",
            fontWeight: 700,
            marginTop: "40px",
            opacity: equationOpacity,
            backgroundColor: "white",
            padding: "20px 40px",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            border: "2px solid #10B981"
          }}
        >
          LLM + Tools + Memory + Planning = Agent
        </div>
      </div>
    </AbsoluteFill>
  );
};
