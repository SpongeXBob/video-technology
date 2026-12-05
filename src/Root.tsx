import React from "react";
import { Composition } from "remotion";
import bgmData from "./data/bgm_beats.json";
import voiceoverData from "./data/voiceover.json";
import { DopamineBgmVideo } from "./DopamineBgmVideo";
import { DopamineVideo } from "./DopamineVideo";
import { BarnumVideo } from "./barnum/BarnumVideo";
import { DouyinCover } from "./covers/DouyinCover";
import { DoorwayVideo } from "./doorway/DoorwayVideo";
import { SpotlightVideo } from "./spotlight/SpotlightVideo";
import { SunkCostVideo } from "./sunkcost/SunkCostVideo";
import { WhiteBearVideo } from "./whitebear/WhiteBearVideo";
import { VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DouyinCover"
        component={DouyinCover}
        durationInFrames={1}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          topic: "sunkcost" as const,
        }}
      />
      <Composition
        id="SunkCostEffect"
        component={SunkCostVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: false,
        }}
      />
      <Composition
        id="SunkCostEffect-SafeZoneCheck"
        component={SunkCostVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: true,
        }}
      />
      <Composition
        id="DoorwayEffect"
        component={DoorwayVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: false,
        }}
      />
      <Composition
        id="DoorwayEffect-SafeZoneCheck"
        component={DoorwayVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: true,
        }}
      />
      <Composition
        id="BarnumEffect"
        component={BarnumVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: false,
        }}
      />
      <Composition
        id="BarnumEffect-SafeZoneCheck"
        component={BarnumVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: true,
        }}
      />
      <Composition
        id="WhiteBearEffect"
        component={WhiteBearVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: false,
        }}
      />
      <Composition
        id="WhiteBearEffect-SafeZoneCheck"
        component={WhiteBearVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: true,
        }}
      />
      <Composition
        id="SpotlightEffect"
        component={SpotlightVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: false,
        }}
      />
      <Composition
        id="SpotlightEffect-SafeZoneCheck"
        component={SpotlightVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: true,
        }}
      />
      <Composition
        id="DopamineBgmEdition"
        component={DopamineBgmVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: false,
        }}
      />
      <Composition
        id="DopamineBgmEdition-SafeZoneCheck"
        component={DopamineBgmVideo}
        durationInFrames={bgmData.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showSafeZone: true,
        }}
      />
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
