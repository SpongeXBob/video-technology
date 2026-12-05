import React from "react";
import { PolarBearIcon } from "../whitebear/components/CuteVectors";
import { CoverTopicId } from "./coverConfigs";

export const CoverHeroIcon: React.FC<{ topic: CoverTopicId }> = ({ topic }) => {
  switch (topic) {
    case "dopamine":
      return (
        <svg width={360} height={300} viewBox="0 0 360 300">
          {/* Sleek 3-Reel Golden Slot Machine */}
          <rect
            x={20}
            y={46}
            width={320}
            height={216}
            rx={34}
            fill="rgba(14, 30, 44, 0.92)"
            stroke="#FFD166"
            strokeWidth={6}
          />
          {/* Top Crown Pill */}
          <rect x={92} y={24} width={176} height={42} rx={21} fill="#FFD166" />
          <text
            x={180}
            y={53}
            textAnchor="middle"
            fill="#102330"
            fontSize={24}
            fontWeight={900}
            fontFamily='"PingFang SC", sans-serif'
          >
            大脑老虎机
          </text>
          {/* 3 Glowing Reels */}
          {[42, 138, 234].map((x, idx) => (
            <g key={`reel-${idx}`}>
              <rect
                x={x}
                y={88}
                width={84}
                height={146}
                rx={18}
                fill="rgba(255, 209, 102, 0.16)"
                stroke="#FFE899"
                strokeWidth={3.5}
              />
              <text
                x={x + 42}
                y={178}
                textAnchor="middle"
                fill={idx === 1 ? "#00F5A0" : "#FFE899"}
                fontSize={64}
                fontWeight={900}
              >
                {idx === 1 ? "★" : "⚡"}
              </text>
            </g>
          ))}
        </svg>
      );

    case "spotlight":
      return (
        <svg width={360} height={330} viewBox="0 0 360 330">
          <defs>
            <linearGradient id="covSpotCone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF4BD" stopOpacity={0.9} />
              <stop offset="65%" stopColor="#FFD166" stopOpacity={0.34} />
              <stop offset="100%" stopColor="#FFD166" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          {/* Spotlight Cone */}
          <polygon points="152,66 208,66 322,306 38,306" fill="url(#covSpotCone)" />
          {/* Overhead Lamp */}
          <path
            d="M142 22 L218 22 L228 68 L132 68 Z"
            fill="#324F80"
            stroke="#FFF2AA"
            strokeWidth={4}
          />
          <ellipse cx={180} cy={68} rx={44} ry={10} fill="#FFF4BD" />
          {/* Floor Ring */}
          <ellipse
            cx={180}
            cy={304}
            rx={132}
            ry={20}
            fill="rgba(255, 240, 166, 0.25)"
            stroke="#FFE899"
            strokeWidth={3}
            strokeDasharray="10 8"
          />
          {/* Cute Nervous Protagonist */}
          <circle cx={180} cy={176} r={34} fill="#FFFFFF" stroke="#FFE899" strokeWidth={4} />
          <circle cx={169} cy={173} r={4} fill="#1B2E4E" />
          <circle cx={191} cy={173} r={4} fill="#1B2E4E" />
          <path d="M172 189 Q180 184 188 189" fill="none" stroke="#1B2E4E" strokeWidth={3.5} strokeLinecap="round" />
          <path
            d="M126 296 C126 232 148 214 180 214 C212 214 234 232 234 296 Z"
            fill="#DCEBFF"
            stroke="#FFFFFF"
            strokeWidth={3.5}
          />
          {/* Tiny Coral Stain */}
          <circle cx={198} cy={254} r={10} fill="#FF6B8B" />
          {/* Side Eyes */}
          <g transform="translate(56, 178)">
            <ellipse rx={24} ry={14} fill="#213860" stroke="#FF8FA8" strokeWidth={3} />
            <circle cx={5} r={7} fill="#FF8FA8" />
          </g>
          <g transform="translate(304, 178)">
            <ellipse rx={24} ry={14} fill="#213860" stroke="#FF8FA8" strokeWidth={3} />
            <circle cx={-5} r={7} fill="#FF8FA8" />
          </g>
        </svg>
      );

    case "whitebear":
      return (
        <div
          style={{
            position: "relative",
            width: 310,
            height: 310,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PolarBearIcon size={258} />
          <svg
            width={310}
            height={310}
            viewBox="0 0 310 310"
            style={{ position: "absolute", inset: 0 }}
          >
            <circle
              cx={155}
              cy={155}
              r={138}
              fill="none"
              stroke="#FF6B93"
              strokeWidth={14}
              opacity={0.92}
            />
            <line
              x1={60}
              y1={60}
              x2={250}
              y2={250}
              stroke="#FF6B93"
              strokeWidth={14}
              strokeLinecap="round"
              opacity={0.92}
            />
          </svg>
        </div>
      );

    case "barnum":
      return (
        <svg width={360} height={320} viewBox="0 0 360 320">
          {/* Back Identical Stacked Papers */}
          <rect
            x={96}
            y={28}
            width={196}
            height={254}
            rx={24}
            fill="rgba(229, 198, 255, 0.25)"
            stroke="#C084FC"
            strokeWidth={4}
            transform="rotate(8 194 155)"
          />
          <rect
            x={68}
            y={28}
            width={196}
            height={254}
            rx={24}
            fill="rgba(255, 209, 102, 0.22)"
            stroke="#FFD166"
            strokeWidth={4}
            transform="rotate(-8 166 155)"
          />
          {/* Center Front Constellation Report Card */}
          <rect
            x={82}
            y={24}
            width={196}
            height={264}
            rx={26}
            fill="#FAF6FF"
            stroke="#FFD166"
            strokeWidth={6}
          />
          {/* Gold 4-Point Star Emblem */}
          <circle cx={180} cy={92} r={34} fill="#36387C" />
          <path
            d="M180 66 L186 86 L206 92 L186 98 L180 118 L174 98 L154 92 L174 86 Z"
            fill="#FFD166"
          />
          {/* Stylized Report Lines */}
          <rect x={116} y={146} width={128} height={12} rx={6} fill="#B8AEDF" />
          <rect x={126} y={172} width={108} height={12} rx={6} fill="#B8AEDF" />
          {/* 5 Mini Rating Stars */}
          {[116, 148, 180, 212, 244].map((cx, i) => (
            <circle
              key={`cs-${i}`}
              cx={cx}
              cy={218}
              r={11}
              fill={i < 4 ? "#FFD166" : "rgba(255, 209, 102, 0.45)"}
            />
          ))}
          {/* Stamp Pill */}
          <rect x={106} y={244} width={148} height={30} rx={15} fill="#FF6B93" />
          <text
            x={180}
            y={265}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={18}
            fontWeight={900}
            fontFamily='"PingFang SC", sans-serif'
          >
            全班同款
          </text>
        </svg>
      );

    case "doorway":
      return (
        <svg width={360} height={330} viewBox="0 0 360 330">
          <defs>
            <radialGradient id="covDoorGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF2AA" stopOpacity={0.95} />
              <stop offset="60%" stopColor="#FF9F43" stopOpacity={0.40} />
              <stop offset="100%" stopColor="#FF9F43" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={180} cy={168} r={148} fill="url(#covDoorGlow)" />
          {/* Door Frame */}
          <rect
            x={94}
            y={28}
            width={172}
            height={272}
            rx={18}
            fill="#FFF2AA"
            stroke="#FFC885"
            strokeWidth={9}
          />
          {/* Open Door Leaf */}
          <polygon
            points="102,36 184,62 184,274 102,292"
            fill="#24576D"
            stroke="#EAF8FB"
            strokeWidth={4}
          />
          <circle cx={166} cy={168} r={8} fill="#FFD166" />
          {/* Floating Blank Mind Bubble */}
          <rect
            x={182}
            y={114}
            width={126}
            height={66}
            rx={22}
            fill="#FF6B8B"
            stroke="#FFFFFF"
            strokeWidth={4}
          />
          <text
            x={245}
            y={159}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={36}
            fontWeight={900}
            fontFamily='"PingFang SC", sans-serif'
          >
            ？？？
          </text>
          <line
            x1={54}
            y1={300}
            x2={306}
            y2={300}
            stroke="#FFD166"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </svg>
      );

    case "sunkcost":
      return (
        <svg width={360} height={330} viewBox="0 0 360 330">
          <defs>
            <radialGradient id="covSunkGlow" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#FFD166" stopOpacity={0.55} />
              <stop offset="55%" stopColor="#FF6B7A" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#FF6B7A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={180} cy={164} r={150} fill="url(#covSunkGlow)" />

          {/* Underwater Zone */}
          <rect
            x={32}
            y={184}
            width={296}
            height={120}
            rx={28}
            fill="rgba(96, 197, 250, 0.14)"
          />
          <path
            d="M 32 184 Q 88 164 144 184 T 256 184 T 328 184"
            fill="none"
            stroke="#86E8FF"
            strokeWidth={5}
            strokeLinecap="round"
            opacity={0.85}
          />

          {/* Top Golden Cinema Ticket (Tilted Playfully) */}
          <g transform="translate(88, 28) rotate(-6 92 48)">
            <rect
              x={0}
              y={0}
              width={184}
              height={96}
              rx={18}
              fill="#FFBE42"
              stroke="#FFF2AA"
              strokeWidth={5}
            />
            <circle cx={0} cy={48} r={11} fill="#36192C" />
            <circle cx={184} cy={48} r={11} fill="#36192C" />
            <text
              x={92}
              y={46}
              textAnchor="middle"
              fill="#2A1222"
              fontSize={36}
              fontWeight={900}
              fontFamily='"PingFang SC", sans-serif'
            >
              45 元
            </text>
            <rect x={34} y={58} width={116} height={28} rx={10} fill="#2A1222" />
            <text
              x={92}
              y={79}
              textAnchor="middle"
              fill="#FFF2AA"
              fontSize={19}
              fontWeight={900}
              fontFamily='"PingFang SC", sans-serif'
            >
              烂片已核销
            </text>
          </g>

          {/* Heavy Coral Chain Linking Ticket Down Into Water */}
          <line
            x1={180}
            y1={124}
            x2={180}
            y2={216}
            stroke="#FF6B7A"
            strokeWidth={10}
            strokeDasharray="16 10"
            strokeLinecap="round"
          />

          {/* Sunken Coin Weight Under Water */}
          <circle
            cx={180}
            cy={250}
            r={44}
            fill="#FFD166"
            stroke="#FFFFFF"
            strokeWidth={5}
          />
          <text
            x={180}
            y={266}
            textAnchor="middle"
            fill="#2A1222"
            fontSize={46}
            fontWeight={900}
            fontFamily='"PingFang SC", sans-serif'
          >
            ￥
          </text>

          {/* Mint Sparkle Bubbles */}
          <circle cx={108} cy={226} r={8} fill="#86F3CA" opacity={0.8} />
          <circle cx={256} cy={218} r={10} fill="#86E8FF" opacity={0.75} />
          <circle cx={238} cy={266} r={6} fill="#FFF2AA" opacity={0.8} />
        </svg>
      );
  }
};
