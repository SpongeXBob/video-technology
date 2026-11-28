import React from "react";
import { Composition } from "remotion";
import voiceoverData from "./data/voiceover.json";
import { DopamineVideo, DopamineVideoProps } from "./DopamineVideo";
import { VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DopamineSlotMachine"
        component={DopamineVideo}
        durationInFrames={voiceoverData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: false,
        }}
      />
      <Composition
        id="DopamineSlotMachine-SafeZoneCheck"
        component={DopamineVideo}
        durationInFrames={voiceoverData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: true,
        }}
      />
    </>
  );
};
