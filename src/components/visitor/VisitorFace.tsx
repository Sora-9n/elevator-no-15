import React from 'react';
import type { VisitorAppearance } from '../../types/game';

interface VisitorFaceProps {
  appearance: VisitorAppearance;
  isKeyWoman: boolean;
  hasGlasses: boolean;
  gradPrefix: string;
  faceSilhouetteBase: string;
  faceSilhouetteDeep: string;
  faceRimLight: string;
  enableBlink?: boolean;
  gazeOffsetX?: number;
  gazeOffsetY?: number;
  isOvertAnomaly?: boolean;
}

/**
 * 頭部・顔シルエット・目元・眼鏡・口元（滑らかな逆光キアロスクーロ描画）
 */
export const VisitorFace: React.FC<VisitorFaceProps> = React.memo(
  ({
    appearance,
    isKeyWoman,
    hasGlasses,
    gradPrefix,
    faceSilhouetteBase,
    faceSilhouetteDeep,
    faceRimLight,
    enableBlink = true,
    gazeOffsetX = 0,
    gazeOffsetY = 0,
    isOvertAnomaly = false,
  }) => {
    const gazeTransform =
      gazeOffsetX !== 0 || gazeOffsetY !== 0
        ? `translate(${gazeOffsetX}, ${gazeOffsetY})`
        : undefined;
    // ANOMALY個体のみ：左右の目の高さにわずかな段差をつけて不気味な非対称性を出す
    const leftEyeAnomalyOffset = isOvertAnomaly ? 'translate(0, 1.6)' : undefined;
    const rightEyeAnomalyOffset = isOvertAnomaly ? 'translate(0, -1.8)' : undefined;

    const headPathD = isKeyWoman
      ? 'M 140 33 C 113 33, 102 52, 104 75 C 105 90, 107 101, 113 111 C 120 121, 131 127, 140 128 C 149 127, 160 121, 167 111 C 173 101, 175 90, 176 75 C 178 52, 167 33, 140 33 Z'
      : appearance.silhouetteType === 'BROAD'
      ? 'M 140 33 C 111 33, 100 51, 101 75 C 102 91, 104 104, 111 115 C 119 124, 130 128, 140 128 C 150 128, 161 124, 169 115 C 176 104, 178 91, 179 75 C 180 51, 169 33, 140 33 Z'
      : 'M 140 32 C 112 32, 101 51, 102 75 C 103 90, 105 103, 112 113 C 120 123, 131 128, 140 129 C 149 128, 160 123, 168 113 C 175 103, 177 90, 178 75 C 179 51, 168 32, 140 32 Z';

    const redHaloUrl = `url(#redEyeHaloGrad-${gradPrefix})`;

    return (
      <>
        {/* 4-A. 左右の耳の逆光シルエット（輪郭に沿う自然なサイズ・位置） */}
        <g>
          <path
            d="M 103 75 C 97 73, 95 83, 98 92 C 99 97, 103 99, 106 96 Z"
            fill={faceSilhouetteBase}
            stroke="#050507"
            strokeWidth="1.2"
          />
          <path
            d="M 98 77 C 96 83, 97 89, 100 94"
            fill="none"
            stroke={faceRimLight}
            strokeWidth="0.95"
            opacity="0.52"
          />
          <path
            d="M 177 75 C 183 73, 185 83, 182 92 C 181 97, 177 99, 174 96 Z"
            fill={faceSilhouetteDeep}
            stroke="#050507"
            strokeWidth="1.2"
          />
        </g>

        {/* 4-B. 顔全体の逆光シルエット（滑らかな放射グラデーションで丸みと奥行きを表現） */}
        <path
          d={headPathD}
          fill={`url(#faceGrad-${gradPrefix})`}
          stroke="#050507"
          strokeWidth="1.6"
        />

        {/* 全員共通：廊下の天井灯による上から下への自然な減衰オーバーレイ */}
        <path
          d={headPathD}
          fill={`url(#corridorFaceLightGrad-${gradPrefix})`}
          pointerEvents="none"
        />

        {/* ごく控えめな眉弓の落ち影と鼻梁の暗影（眼窩が影に沈む立体感） */}
        <path
          d="M 111 71 Q 123 68 134 72 M 146 72 Q 157 68 169 71"
          fill="none"
          stroke="#040407"
          strokeWidth="3.4"
          strokeLinecap="round"
          opacity="0.48"
        />
        <path
          d="M 140 76 L 140 94"
          fill="none"
          stroke="#07070a"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.32"
        />
        <ellipse cx="140" cy="96" rx="4.2" ry="1.6" fill="#060609" opacity="0.48" />

        {/* 廊下の天井灯による逆光リムハイライト（左側の輪郭縁・顎ラインにのみうっすら走る細い光線） */}
        <path
          d="M 103 74 C 104 90, 106 102, 112 113 C 120 122, 130 127, 139 128"
          fill="none"
          stroke={faceRimLight}
          strokeWidth={isKeyWoman ? '1.6' : '1.15'}
          strokeLinecap="round"
          opacity={isKeyWoman ? 0.8 : 0.56}
        />
        <path
          d="M 177 82 C 175 96, 171 106, 166 114"
          fill="none"
          stroke={faceRimLight}
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.26"
        />

        {/* 4-C. 暗がりの中からこちらをじっと見据える目元 */}
        <ellipse cx="123" cy="79" rx="11.5" ry="5.6" fill="#050507" opacity="0.92" transform={leftEyeAnomalyOffset} />
        <ellipse cx="157" cy="79" rx="11.5" ry="5.6" fill="#050507" opacity="0.92" transform={rightEyeAnomalyOffset} />

        {/* 2Fの彼女のみ：暗がりの中でわずかに浮かぶ切なげな眉のシルエット */}
        {isKeyWoman && (
          <g opacity="0.85">
            <path
              d="M 113 72 Q 123 69 132 66"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.45"
            />
            <path
              d="M 148 66 Q 157 69 167 72"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.4"
            />
          </g>
        )}

        {appearance.eyeStyle === 'NORMAL' && (
          <g>
            {/* 暗がりの中で鈍く浮かぶ細めの強膜（白目：通常来訪者は廊下光に馴染む控えめトーン） */}
            <path
              d="M 114 79.4 Q 123 76.2 132 79.4 Q 123 82.6 114 79.4 Z"
              fill={isKeyWoman ? '#cfd7e3' : '#6d798b'}
              stroke="#050507"
              strokeWidth="1.1"
            />
            <path
              d="M 148 79.4 Q 157 76.2 166 79.4 Q 157 82.6 148 79.4 Z"
              fill={isKeyWoman ? '#b4bfce' : '#525d6e'}
              stroke="#050507"
              strokeWidth="1.1"
            />
            {/* こちらをじっと見据える暗い虹彩と瞳孔（扉の開き具合に連動した微細な視線追従） */}
            <g transform={gazeTransform}>
              <circle cx="123" cy="79.2" r={isKeyWoman ? 2.9 : 2.5} fill="#09090b" />
              <circle cx="157" cy="79.2" r={isKeyWoman ? 2.9 : 2.5} fill="#09090b" />
              <circle cx="122.1" cy="78.3" r={isKeyWoman ? 1.0 : 0.72} fill={isKeyWoman ? '#dce2ea' : '#bfc8d4'} opacity={isKeyWoman ? 0.85 : 0.62} />
              <circle cx="156.1" cy="78.3" r={isKeyWoman ? 1.0 : 0.72} fill={isKeyWoman ? '#dce2ea' : '#bfc8d4'} opacity={isKeyWoman ? 0.85 : 0.62} />
            </g>
            {/* 上まぶたの落ち着いたフラット寄りのアーチ影（見開いた人形感を軽減） */}
            <path
              d="M 113 78.6 Q 123 74.8 133 78.8 M 147 78.8 Q 157 74.8 167 78.6"
              fill="none"
              stroke="#040406"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* 人間・擬態型共通：自然なまばたき用の暗がりまぶたカバー */}
            {enableBlink && (
              <>
                <rect x="112" y="73" width="22" height="12" rx="4" fill="#050507" className="visitor-blink-lid" />
                <rect x="146" y="73" width="22" height="12" rx="4" fill="#050507" className="visitor-blink-lid" />
              </>
            )}
          </g>
        )}

        {appearance.eyeStyle === 'DEAD_DARK' && (
          <g>
            <path
              d="M 113.5 79.4 Q 123 75.8 132.5 79.4 Q 123 83.2 113.5 79.4 Z"
              fill="#5d6572"
              stroke="#050507"
              strokeWidth="1.2"
            />
            <path
              d="M 147.5 79.4 Q 157 75.8 166.5 79.4 Q 157 83.2 147.5 79.4 Z"
              fill="#424a56"
              stroke="#050507"
              strokeWidth="1.2"
            />
            <g transform={gazeTransform}>
              <circle cx="123" cy="79.2" r="1.35" fill="#000000" />
              <circle cx="157" cy="79.2" r="1.35" fill="#000000" />
            </g>
            <path
              d="M 112 78.6 Q 123 74.2 134 78.8 M 146 78.8 Q 157 74.2 168 78.6"
              fill="none"
              stroke="#040406"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {enableBlink && (
              <>
                <rect x="112" y="73" width="22" height="12" rx="4" fill="#050507" className="visitor-blink-lid" />
                <rect x="146" y="73" width="22" height="12" rx="4" fill="#050507" className="visitor-blink-lid" />
              </>
            )}
          </g>
        )}

        {appearance.eyeStyle === 'HOLLOW' && (
          <g>
            <g transform={leftEyeAnomalyOffset}>
              <ellipse cx="123" cy="79" rx="11" ry="6" fill="#000000" />
              <circle cx="123" cy="79.5" r="1.5" fill="#f5f5f4" />
            </g>
            <g transform={rightEyeAnomalyOffset}>
              <ellipse cx="157" cy="79" rx="11" ry="6" fill="#000000" />
              <circle cx="157" cy="79.5" r="1.5" fill="#f5f5f4" />
            </g>
          </g>
        )}

        {appearance.eyeStyle === 'GLOWING_RED' && (
          <g>
            <g transform={leftEyeAnomalyOffset}>
              <ellipse cx="123" cy="79" rx="15" ry="9.5" fill={redHaloUrl} />
              <ellipse cx="123" cy="79" rx="11" ry="5.5" fill="#000000" />
              <ellipse cx="123" cy="79" rx="6.2" ry="3" fill="#dc2626" />
              <circle cx="123" cy="79" r="1.6" fill="#fef2f2" />
            </g>
            <g transform={rightEyeAnomalyOffset}>
              <ellipse cx="157" cy="79" rx="15" ry="9.5" fill={redHaloUrl} />
              <ellipse cx="157" cy="79" rx="11" ry="5.5" fill="#000000" />
              <ellipse cx="157" cy="79" rx="6.2" ry="3" fill="#dc2626" />
              <circle cx="157" cy="79" r="1.6" fill="#fef2f2" />
            </g>
          </g>
        )}

        {appearance.eyeStyle === 'MULTIPLE' && (
          <g>
            <circle cx="122" cy="76" r="9.5" fill={redHaloUrl} />
            <circle cx="122" cy="76" r="4.5" fill="#000000" />
            <circle cx="122" cy="76" r="2" fill="#ef4444" />
            <circle cx="158" cy="76" r="9.5" fill={redHaloUrl} />
            <circle cx="158" cy="76" r="4.5" fill="#000000" />
            <circle cx="158" cy="76" r="2" fill="#ef4444" />
            <circle cx="140" cy="64" r="10.5" fill={redHaloUrl} />
            <circle cx="140" cy="64" r="5" fill="#000000" />
            <circle cx="140" cy="64" r="2.2" fill="#ef4444" />
            <circle cx="116" cy="87" r="7.5" fill={redHaloUrl} />
            <circle cx="116" cy="87" r="3.5" fill="#000000" />
            <circle cx="116" cy="87" r="1.5" fill="#f87171" />
            <circle cx="164" cy="87" r="7.5" fill={redHaloUrl} />
            <circle cx="164" cy="87" r="3.5" fill="#000000" />
            <circle cx="164" cy="87" r="1.5" fill="#f87171" />
          </g>
        )}

        {/* 4-D. 訪問者固有の眼鏡 */}
        {hasGlasses && (
          <g>
            <rect
              x="110"
              y="72"
              width="25"
              height="14"
              rx="2"
              fill="rgba(203, 213, 225, 0.05)"
              stroke="#788291"
              strokeWidth="1.25"
            />
            <rect
              x="145"
              y="72"
              width="25"
              height="14"
              rx="2"
              fill="rgba(203, 213, 225, 0.035)"
              stroke="#525b68"
              strokeWidth="1.25"
            />
            <line x1="135" y1="77" x2="145" y2="77" stroke="#788291" strokeWidth="1.25" />
            <line x1="103" y1="76" x2="110" y2="77" stroke="#788291" strokeWidth="1.15" />
            <line x1="170" y1="77" x2="177" y2="76" stroke="#525b68" strokeWidth="1.15" />
            <line x1="113" y1="83" x2="120" y2="74" stroke="#cbd5e1" strokeWidth="1.25" opacity="0.28" />
            <line x1="148" y1="83" x2="155" y2="74" stroke="#94a3b8" strokeWidth="1.25" opacity="0.22" />
          </g>
        )}

        {/* 4-E. 口元（自然な影表現＋生々しい不揃いの歯列） */}
        <g>
          {appearance.mouthStyle === 'NEUTRAL' && (
            <g opacity="0.65">
              <path
                d="M 132 108 Q 140 107.2 148 108"
                fill="none"
                stroke="#040406"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M 133 108.6 Q 140 107.9 147 108.6"
                fill="none"
                stroke="#32353f"
                strokeWidth="0.95"
                strokeLinecap="round"
              />
              <path d="M 136 112.5 Q 140 113.5 144 112.5" fill="none" stroke="#060609" strokeWidth="1.1" strokeLinecap="round" opacity="0.6" />
            </g>
          )}

          {appearance.mouthStyle === 'SMILE' && (
            <g opacity="0.72">
              <path
                d="M 129 106.5 Q 140 111.5 151 106.5"
                fill="none"
                stroke="#040406"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M 130 106.5 Q 140 110.8 150 106.5"
                fill="none"
                stroke="#3c404c"
                strokeWidth="1.05"
                strokeLinecap="round"
              />
              {/* 口角の微小な影点と下唇下のくぼみ影 */}
              <circle cx="129" cy="106.2" r="0.9" fill="#040406" />
              <circle cx="151" cy="106.2" r="0.9" fill="#040406" />
              <path d="M 136.5 113.5 Q 140 114.6 143.5 113.5" fill="none" stroke="#050507" strokeWidth="1" opacity="0.55" />
            </g>
          )}

          {appearance.mouthStyle === 'SMIRK' && (
            <g opacity="0.8">
              <path
                d="M 129 109 Q 141 109.5 153 102.5"
                fill="none"
                stroke="#040406"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M 130 108.8 Q 141 109.2 152.5 102.8"
                fill="none"
                stroke="#4a4e5a"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              <path d="M 152 101 Q 154.5 102.5 154 104.8" fill="none" stroke="#040406" strokeWidth="1" opacity="0.65" />
            </g>
          )}

          {appearance.mouthStyle === 'JAGGED_GRIN' && (
            <g>
              {/* 裂けた口角の周囲に走る引きつり皺（赤い漫画調の縁取りは廃止） */}
              <path
                d="M 109 98 C 110 104, 113 111, 117 116 M 171 96 C 170 103, 167 110, 163 115"
                fill="none"
                stroke="#050507"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.72"
              />
              {/* 非対称に引き伸ばされた暗黒の口腔 */}
              <path
                d="M 113 102 C 122 106, 134 104, 142 103 C 151 102, 160 105, 168 99 C 166 113, 155 123, 140 124 C 125 123, 115 115, 113 102 Z"
                fill="#020203"
                stroke="#1c0d0e"
                strokeWidth="1.1"
              />
              {/* 奥に沈む暗い歯茎の帯 */}
              <path
                d="M 116 103 C 128 106, 152 105, 165 101 L 163 106 C 150 109, 128 109, 117 106 Z"
                fill="#220b0c"
                opacity="0.78"
              />
              <path
                d="M 119 116 C 130 120, 150 120, 161 115 L 160 120 C 149 124, 131 124, 121 120 Z"
                fill="#1b090a"
                opacity="0.72"
              />
              {/* 裂け目の端の微かな滲み */}
              <path
                d="M 111 101 L 114 103 M 169 98 L 166 100.5"
                stroke="#450a0a"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.85"
              />
              {/* 上歯列（鈍い骨灰色の細長い不揃いな人の歯） */}
              <g fill="#9e9993" opacity="0.86">
                <rect x="118.5" y="104.2" width="2.4" height="5.2" rx="0.6" />
                <rect x="122.4" y="104.8" width="2.9" height="4.4" rx="0.6" />
                <rect x="126.9" y="104.8" width="2.3" height="6.2" rx="0.6" />
                <rect x="131.1" y="104.5" width="3.0" height="4.9" rx="0.6" />
                <rect x="135.8" y="104.1" width="2.8" height="5.8" rx="0.6" />
                <rect x="140.4" y="103.8" width="2.5" height="4.5" rx="0.6" />
                <rect x="144.6" y="103.7" width="3.0" height="6.1" rx="0.6" />
                <rect x="149.4" y="103.8" width="2.5" height="4.8" rx="0.6" />
                <rect x="153.6" y="103.5" width="2.7" height="5.5" rx="0.6" />
                <rect x="158.1" y="102.9" width="2.3" height="4.2" rx="0.6" />
                <rect x="161.8" y="101.8" width="2.0" height="4.6" rx="0.6" opacity="0.78" />
              </g>
              {/* 下歯列（より暗く不揃いに覗く） */}
              <g fill="#78736d" opacity="0.8">
                <rect x="122.8" y="114.8" width="2.4" height="3.8" rx="0.6" />
                <rect x="127.0" y="114.5" width="2.7" height="4.6" rx="0.6" />
                <rect x="131.6" y="115.2" width="2.4" height="4.1" rx="0.6" />
                <rect x="135.9" y="114.8" width="2.9" height="4.8" rx="0.6" />
                <rect x="140.8" y="115.3" width="2.6" height="4.2" rx="0.6" />
                <rect x="145.3" y="114.6" width="2.5" height="4.5" rx="0.6" />
                <rect x="149.6" y="114.8" width="2.7" height="3.9" rx="0.6" />
                <rect x="154.0" y="114.2" width="2.2" height="3.6" rx="0.6" opacity="0.75" />
              </g>
            </g>
          )}

          {appearance.mouthStyle === 'OPEN_VOID' && (
            <g>
              {/* 顎が外れたように沈み込む暗い口腔 */}
              <path
                d="M 127 101 C 132 95.5, 147 95.5, 153 100.5 C 156 112, 150.5 125.5, 140 127 C 129.5 125.5, 124 113, 127 101 Z"
                fill="#020203"
                stroke="#1c0d0e"
                strokeWidth="1.2"
              />
              <path
                d="M 129 101 C 134 97.5, 146 97.5, 151 101 L 150 105 C 145 102.5, 135 102.5, 130 105 Z"
                fill="#1e0a0b"
                opacity="0.72"
              />
              {/* 不揃いな鈍い上歯のみが闇の縁から覗く */}
              <g fill="#8c867f" opacity="0.82">
                <rect x="130.8" y="98.8" width="2.3" height="4.8" rx="0.6" />
                <rect x="134.8" y="98.0" width="2.6" height="5.5" rx="0.6" />
                <rect x="139.0" y="97.8" width="2.8" height="4.6" rx="0.6" />
                <rect x="143.4" y="98.0" width="2.5" height="5.6" rx="0.6" />
                <rect x="147.6" y="98.7" width="2.2" height="4.4" rx="0.6" />
              </g>
            </g>
          )}
        </g>
      </>
    );
  }
);
