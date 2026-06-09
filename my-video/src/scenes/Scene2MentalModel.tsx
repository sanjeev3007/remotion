import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SketchCar } from "../components/SketchCar";

export const Scene2MentalModel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    fps,
    frame: Math.max(0, frame - 10),
    config: { damping: 12 },
  });

  const carX = interpolate(frame, [30, 90], [-400, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const driverOpacity = interpolate(frame, [90, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [120, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <h2
        style={{
          fontSize: "80px",
          color: "#1F2937",
          fontFamily: "'Inter', sans-serif",
          fontWeight: 800,
          margin: 0,
          marginBottom: "80px",
          transform: `scale(${titleScale})`,
        }}
      >
        LLM = Manual Driving
      </h2>

      <div style={{ position: "relative", transform: `translateX(${carX}px)` }}>
        <SketchCar speed={frame < 90 ? 10 : 0} />

        {/* Driver */}
        <div
          style={{
            position: "absolute",
            top: "-40px",
            left: "60px",
            fontSize: "50px",
            opacity: driverOpacity,
          }}
        >
          🧑‍✈️
        </div>
      </div>

      <div
        style={{
          fontSize: "40px",
          color: "#E85D75",
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          marginTop: "60px",
          opacity: subtitleOpacity,
          fontStyle: "italic",
        }}
      >
        "You control every step"
      </div>
    </AbsoluteFill>
  );
};
