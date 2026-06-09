import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const SketchCar: React.FC<{
  speed?: number;
}> = ({ speed = 10 }) => {
  const frame = useCurrentFrame();
  const rotation = interpolate(frame % 360, [0, 360], [0, 360 * speed]);

  return (
    <div style={{ position: "relative", width: 200, height: 100 }}>
      <svg
        width="200"
        height="100"
        viewBox="0 0 200 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.1))",
        }}
      >
        <path
          d="M 40 60 L 40 40 Q 40 20 60 20 L 120 20 Q 140 20 150 40 L 180 40 Q 190 40 190 50 L 190 60 Q 190 70 180 70 L 40 70 Z"
          fill="#4B8BF5"
          stroke="#1F2937"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 80 20 L 80 40 M 120 20 L 120 40"
          stroke="#1F2937"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      {/* Front Wheel */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 60,
          width: 30,
          height: 30,
          borderRadius: "50%",
          backgroundColor: "#1F2937",
          border: "3px solid white",
          transform: `rotate(${rotation}deg)`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ width: 10, height: 10, backgroundColor: "white", borderRadius: "50%" }} />
      </div>
      {/* Back Wheel */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 60,
          width: 30,
          height: 30,
          borderRadius: "50%",
          backgroundColor: "#1F2937",
          border: "3px solid white",
          transform: `rotate(${rotation}deg)`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ width: 10, height: 10, backgroundColor: "white", borderRadius: "50%" }} />
      </div>
    </div>
  );
};
