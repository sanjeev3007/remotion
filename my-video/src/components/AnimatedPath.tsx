import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const AnimatedPath: React.FC<{
  d: string;
  delay?: number;
  color?: string;
  width?: number;
  height?: number;
  duration?: number;
  style?: React.CSSProperties;
}> = ({ d, delay = 0, color = "#00F0FF", width = 200, height = 200, duration = 30, style }) => {
  const frame = useCurrentFrame();
  
  const animationFrame = Math.max(0, frame - delay);
  
  const progress = interpolate(animationFrame, [0, duration], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp"
  });

  const packetPos = interpolate((animationFrame % 60), [0, 60], [1, 0]);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", ...style }}>
      <path d={d} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" strokeLinecap="round" />
      <path
        d={d} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeDasharray="1000"
        strokeDashoffset={progress * 1000} style={{ filter: `drop-shadow(0 0 8px ${color})` }}
      />
      {animationFrame > duration && (
        <path
          d={d} fill="none" stroke="white" strokeWidth="6" strokeLinecap="round"
          strokeDasharray="10 1000" strokeDashoffset={packetPos * 1000} style={{ filter: `drop-shadow(0 0 10px white)` }}
        />
      )}
    </svg>
  );
};
