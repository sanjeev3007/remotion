import "./index.css";
import { Composition } from "remotion";
import { LLMVsAgent } from "./LLMVsAgent";
import { EmployeeVsTeam } from "./EmployeeVsTeam";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LLMVsAgent"
        component={LLMVsAgent}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EmployeeVsTeam"
        component={EmployeeVsTeam}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
