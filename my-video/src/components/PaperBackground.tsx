import React from "react";
import { AbsoluteFill } from "remotion";

export const PaperBackground: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F7F2E8",
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    >
      {/* Red margin line often found in notebooks */}
      <div
        style={{
          position: "absolute",
          left: "120px",
          top: 0,
          bottom: 0,
          width: "2px",
          backgroundColor: "rgba(232, 93, 117, 0.4)",
        }}
      />
    </AbsoluteFill>
  );
};
