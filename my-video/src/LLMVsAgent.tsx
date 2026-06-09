import { AbsoluteFill, Sequence } from "remotion";
import React from "react";
import { PaperBackground } from "./components/PaperBackground";
import { Scene1Title } from "./scenes/Scene1Title";
import { Scene2MentalModel } from "./scenes/Scene2MentalModel";
import { Scene3LLMExplanation } from "./scenes/Scene3LLMExplanation";
import { Scene4AgentExplanation } from "./scenes/Scene4AgentExplanation";
import { Scene5RealExample } from "./scenes/Scene5RealExample";
import { Scene6Comparison } from "./scenes/Scene6Comparison";
import { Scene7Conclusion } from "./scenes/Scene7Conclusion";

export const LLMVsAgent: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F7F2E8", fontFamily: "Inter, sans-serif" }}>
      <PaperBackground />
      <Sequence from={0} durationInFrames={150}>
        <Scene1Title />
      </Sequence>
      <Sequence from={150} durationInFrames={210}>
        <Scene2MentalModel />
      </Sequence>
      <Sequence from={360} durationInFrames={300}>
        <Scene3LLMExplanation />
      </Sequence>
      <Sequence from={660} durationInFrames={390}>
        <Scene4AgentExplanation />
      </Sequence>
      <Sequence from={1050} durationInFrames={390}>
        <Scene5RealExample />
      </Sequence>
      <Sequence from={1440} durationInFrames={300}>
        <Scene6Comparison />
      </Sequence>
      <Sequence from={1740} durationInFrames={60}>
        <Scene7Conclusion />
      </Sequence>
    </AbsoluteFill>
  );
};
