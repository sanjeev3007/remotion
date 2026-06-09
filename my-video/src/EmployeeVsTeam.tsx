import { AbsoluteFill, Sequence } from "remotion";
import React from "react";
import { PaperBackground } from "./components/PaperBackground";
import { Scene1Intro } from "./scenes/concept2/Scene1Intro";
import { Scene2SplitScreen } from "./scenes/concept2/Scene2SplitScreen";
import { Scene4Conclusion } from "./scenes/concept2/Scene4Conclusion";

export const EmployeeVsTeam: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#FAFAFA", fontFamily: "'Kalam', 'Comic Sans MS', cursive" }}>
      <link href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&display=swap" rel="stylesheet" />
      <PaperBackground />
      
      <Sequence from={0} durationInFrames={150}>
        <Scene1Intro />
      </Sequence>
      
      <Sequence from={150} durationInFrames={600}>
        <Scene2SplitScreen />
      </Sequence>
      
      <Sequence from={750} durationInFrames={150}>
        <Scene4Conclusion />
      </Sequence>

    </AbsoluteFill>
  );
};
