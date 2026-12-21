import React from 'react';
import type { ColorPalette } from './palettes';

interface VisitorHeadgearProps {
  isRedCoat: boolean;
  isBlueGuardOrCoat: boolean;
  palette: ColorPalette;
}

/**
 * 帽子・制帽・作業帽（通達④「青服＋制帽」、通達⑤「赤いコート＋帽子」の重要識別パーツ）
 */
export const VisitorHeadgear: React.FC<VisitorHeadgearProps> = React.memo(
  ({ isRedCoat, isBlueGuardOrCoat, palette }) => {
    return (
      <g>
        {/* 帽子のツバが額〜目元上部に落とす漆黒のバイザーシャドウ */}
        <path
          d="M 100 56 Q 140 72 180 56 L 178 74 Q 140 66 102 74 Z"
          fill="#050507"
          opacity="0.92"
        />
        {/* こめかみから覗くサイドの短髪 */}
        <path
          d="M 99 56 L 98 76 L 105 74 L 105 56 Z M 181 56 L 182 76 L 175 74 L 175 56 Z"
          fill="#141417"
        />

        {isRedCoat ? (
          /* 赤いコートの偽物（通達⑤）：シルエットが一目で分かるつば広フェドラハット（中折れ帽） */
          <g>
            {/* クラウン（中折れ帽の山） */}
            <path
              d="M 98 52 L 106 20 C 118 14, 132 22, 140 22 C 148 22, 162 14, 174 20 L 182 52 Z"
              fill="#291212"
              stroke="#09090b"
              strokeWidth="1.8"
            />
            {/* クラウンの明部 */}
            <path
              d="M 100 50 L 107 22 C 118 17, 130 23, 138 23 L 136 50 Z"
              fill="#421a1c"
            />
            {/* 赤いリボン帯 */}
            <path
              d="M 98 44 Q 140 50 182 44 L 183 51 Q 140 57 97 51 Z"
              fill="#6e1d20"
              stroke="#09090b"
              strokeWidth="1"
            />
            {/* 左右へ大きく張り出したつば広ブリム（隙間からでも確実に視認可能） */}
            <path
              d="M 74 52 Q 140 42 206 52 Q 140 64 74 52 Z"
              fill="#171414"
              stroke="#524a4a"
              strokeWidth="1.5"
            />
            {/* 天井灯を受けるブリム前縁のハイライト */}
            <path
              d="M 80 51 Q 140 44 200 51"
              fill="none"
              stroke="#9a5a5c"
              strokeWidth="0.95"
              opacity="0.38"
            />
            {/* クラウン上縁の逆光リム */}
            <path
              d="M 108 22 C 119 16, 133 23, 140 23 C 147 23, 161 16, 172 22"
              fill="none"
              stroke="#78716c"
              strokeWidth="1.1"
              opacity="0.38"
            />
          </g>
        ) : isBlueGuardOrCoat ? (
          /* 夜間警備員の八角制帽（通達④：青いクラウン＋くすんだ真鍮帽章＋黒エナメルバイザー） */
          <g>
            {/* 八角制帽の張ったクラウン上部 */}
            <polygon
              points="88,32 110,16 170,16 192,32 182,52 98,52"
              fill={palette.mid}
              stroke="#09090b"
              strokeWidth="1.8"
            />
            {/* クラウン左側の控えめなハイライト面 */}
            <polygon
              points="90,32 110,17 140,17 140,50 99,50"
              fill={palette.light}
              opacity="0.45"
            />
            {/* 天井灯を受ける八角クラウン上辺のシャープなリムライト */}
            <polyline
              points="90,32 110,17 170,17 190,32"
              fill="none"
              stroke={palette.rim}
              strokeWidth="1.2"
              opacity="0.58"
            />
            {/* 制帽の黒い鉢巻バンドとくすんだ真鍮顎紐 */}
            <rect
              x="97"
              y="43"
              width="86"
              height="9"
              fill="#09090b"
              stroke="#475569"
              strokeWidth="1"
            />
            <line x1="98" y1="49" x2="182" y2="49" stroke="#9c7e3e" strokeWidth="1.9" />
            <line x1="104" y1="48.5" x2="136" y2="48.5" stroke="#c4a964" strokeWidth="0.9" opacity="0.5" />
            {/* 黒く光るエナメルバイザー（つば） */}
            <path
              d="M 92 50 Q 140 64 188 50 L 182 59 Q 140 72 98 59 Z"
              fill="#09090b"
              stroke="#475569"
              strokeWidth="1.35"
            />
            {/* エナメル特有の抑えた光沢グロス線 */}
            <path
              d="M 102 54 Q 134 62 158 56"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.15"
              strokeLinecap="round"
              opacity="0.35"
            />
            {/* くすんだ真鍮の警備帽章（エンブレム） */}
            <polygon
              points="140,24 148,31 145,41 135,41 132,31"
              fill="#9c7e3e"
              stroke="#473314"
              strokeWidth="1.1"
            />
            <polygon
              points="140,26 144,30 140,32 136,30"
              fill="#c4a964"
              opacity="0.55"
            />
            <circle cx="140" cy="33.5" r="2.5" fill="#c4a964" />
          </g>
        ) : (
          /* 配達員のワークキャップ（通達③） */
          <g>
            <path
              d="M 96 52 C 96 24, 114 16, 140 16 C 166 16, 184 24, 184 52 Z"
              fill={palette.mid}
              stroke="#09090b"
              strokeWidth="1.8"
            />
            <path
              d="M 98 50 C 98 26, 114 18, 138 18 L 138 50 Z"
              fill={palette.light}
            />
            {/* 天井灯を受けるキャップ上縁のリムライト */}
            <path
              d="M 101 38 C 106 23, 120 17, 140 17 C 160 17, 174 23, 179 38"
              fill="none"
              stroke={palette.rim}
              strokeWidth="1.2"
              opacity="0.58"
            />
            {/* ワークキャップのカーブした硬いつば */}
            <path
              d="M 90 49 Q 140 61 190 49 L 184 58 Q 140 69 96 58 Z"
              fill="#141413"
              stroke="#57534e"
              strokeWidth="1.3"
            />
            <path
              d="M 100 52 Q 134 60 162 54"
              fill="none"
              stroke="#8a847e"
              strokeWidth="0.9"
              opacity="0.3"
            />
            {/* 帽子正面の配送業者ワッペン */}
            <rect
              x="128"
              y="29"
              width="24"
              height="11"
              rx="2"
              fill="#1c1917"
              stroke="#8a6f3d"
              strokeWidth="1.3"
            />
            <line x1="132" y1="34.5" x2="148" y2="34.5" stroke="#b59a67" strokeWidth="2" />
          </g>
        )}
      </g>
    );
  }
);
