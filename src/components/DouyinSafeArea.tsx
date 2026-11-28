import React from "react";
import { AbsoluteFill } from "remotion";
import { FONTS, SAFE_AREA } from "../theme";

/**
 * Optional Douyin 9:16 Safe Zone verification overlay.
 * Bottom 280px: Douyin username, video description, music bar, bottom nav.
 * Right 140px: Douyin avatar, like, comment, favorite, share icons.
 */
export const DouyinSafeArea: React.FC<{ visible: boolean }> = ({ visible }) => {
  if (!visible) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 999 }}>
      {/* Top status bar + Dynamic Island / Notch + Douyin top bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: SAFE_AREA.top,
          backgroundColor: "rgba(255, 77, 109, 0.16)",
          borderBottom: "2px dashed rgba(255, 77, 109, 0.7)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 16,
          fontFamily: FONTS.mono,
          fontSize: 20,
          color: "#FF8FA3",
        }}
      >
        {/* Simulated Dynamic Island pill */}
        <div
          style={{
            position: "absolute",
            top: 34,
            width: 310,
            height: 86,
            borderRadius: 999,
            backgroundColor: "rgba(0,0,0,0.85)",
            border: "2px solid rgba(255, 77, 109, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            color: "#FF8FA3",
          }}
        >
          DYNAMIC ISLAND
        </div>
        <span>TOP SAFE MARGIN ({SAFE_AREA.top}px)</span>
      </div>

      {/* True center vertical guide line (x = 540px) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 540,
          width: 1,
          borderLeft: "1px dashed rgba(0, 245, 160, 0.45)",
        }}
      />

      {/* Right Douyin action rail */}
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top,
          right: 0,
          bottom: SAFE_AREA.bottom,
          width: SAFE_AREA.right,
          backgroundColor: "rgba(255, 77, 109, 0.18)",
          borderLeft: "2px dashed rgba(255, 77, 109, 0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          writingMode: "vertical-rl",
          fontFamily: FONTS.mono,
          fontSize: 20,
          color: "#FF8FA3",
        }}
      >
        DOUYIN RIGHT UI ({SAFE_AREA.right}px)
      </div>

      {/* Bottom Douyin caption & nav zone */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: SAFE_AREA.bottom,
          backgroundColor: "rgba(255, 77, 109, 0.22)",
          borderTop: "2px dashed rgba(255, 77, 109, 0.85)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONTS.mono,
          fontSize: 24,
          color: "#FF8FA3",
        }}
      >
        DOUYIN BOTTOM UI EXCLUSION ZONE ({SAFE_AREA.bottom}px)
      </div>
    </AbsoluteFill>
  );
};
