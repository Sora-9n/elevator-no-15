import React from 'react';
import type { GarmentArchetype, PoseArchetype, VisitorAppearance } from '../../types/game';
import type { ColorPalette } from './palettes';

interface VisitorGarmentProps {
  appearance: VisitorAppearance;
  garmentType: GarmentArchetype;
  pose: PoseArchetype;
  isRedCoat: boolean;
  isKeyWoman: boolean;
  isOvertAnomaly?: boolean;
  gradPrefix: string;
  palette: ColorPalette;
  faceSilhouetteBase: string;
  faceSilhouetteDeep: string;
  faceRimLight: string;
}

/**
 * 傘（1番）・首と鎖骨（2番）・分離した胴体と腕・服装ディテール（3-D）・名札（3-F）・ポーズ別腕/手元と荷物（3-G）
 */
export const VisitorGarment: React.FC<VisitorGarmentProps> = React.memo(
  ({
    appearance,
    garmentType,
    pose,
    isRedCoat,
    isKeyWoman,
    isOvertAnomaly = false,
    gradPrefix,
    palette,
    faceSilhouetteBase,
    faceSilhouetteDeep,
    faceRimLight,
  }) => {
    const isDistortedAnomaly = isOvertAnomaly && appearance.silhouetteType === 'TALL_DISTORTED';
    const torsoAsymmetryTransform = isOvertAnomaly ? 'matrix(1, 0.022, 0, 1, 0, -2)' : undefined;

    // 胴体メインシルエット（肩〜胸郭〜自然な腰の張り〜安定した裾幅。腕とは別パスで分離）
    const torsoPathD =
      'M 104 144 C 90 148, 80 151, 70 157 C 69 178, 70 200, 71 218 C 72 248, 73 272, 73 292 C 73 312, 69 328, 66 340 C 63 356, 62 374, 61 390 L 219 390 C 218 374, 217 356, 214 340 C 211 328, 207 312, 207 292 C 207 272, 208 248, 209 218 C 210 200, 211 178, 210 157 C 200 151, 190 148, 176 144 C 158 160, 122 160, 104 144 Z';

    const isLongCoat = garmentType === 'OVERCOAT_CARDIGAN' || isRedCoat;
    const isCarrying = pose === 'CARRYING_PACKAGE';
    const isHandsInPockets = pose === 'HANDS_IN_POCKETS';
    const isClaspedLow = pose === 'CLASPED_LOW';
    const isPaperBag = appearance.packageStyle === 'PAPER_BAG';

    const torsoGradUrl = `url(#torsoGrad-${gradPrefix})`;
    const leftArmGradUrl = `url(#leftArmGrad-${gradPrefix})`;
    const rightArmGradUrl = `url(#rightArmGrad-${gradPrefix})`;
    const topLightUrl = `url(#corridorTopLightGrad-${gradPrefix})`;
    const nameTagCardUrl = `url(#nameTagCardGrad-${gradPrefix})`;
    const boxFrontUrl = `url(#boxFrontGrad-${gradPrefix})`;
    const boxTopUrl = `url(#boxTopGrad-${gradPrefix})`;
    const paperBagFrontUrl = `url(#paperBagFrontGrad-${gradPrefix})`;

    return (
      <>
        {/* ============================================================
            1. 傘（長身怪異などの肩越し小道具：閉じた黒いビニール傘を右肩後ろに自然に配置）
            ============================================================ */}
        {appearance.hasUmbrella && (
          <g transform="translate(208, 132) rotate(12)">
            {/* 傘の柄（J字ハンドル） */}
            <path
              d="M -2 -34 C -2 -48, 14 -48, 14 -34 L 14 -24"
              fill="none"
              stroke="#52525b"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* 中棒（金属シャフト） */}
            <line x1="-2" y1="-34" x2="-2" y2="235" stroke="#3a3a42" strokeWidth="2.8" />
            {/* 閉じて巻かれた黒いビニール傘の生地 */}
            <path
              d="M -8 10 L 4 10 L 9 195 L -2 225 L -13 195 Z"
              fill="#0b0c10"
              stroke="#27272a"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* 生地の折り目と微かなリム反射 */}
            <line x1="-4" y1="16" x2="-6" y2="195" stroke="#1f2024" strokeWidth="1" />
            <line x1="2" y1="16" x2="3" y2="195" stroke="#3f3f46" strokeWidth="0.9" opacity="0.45" />
            {/* 傘を留めるスナップバンド */}
            <rect x="-10" y="96" width="16" height="5" rx="1" fill="#18181b" stroke="#3f3f46" strokeWidth="0.9" />
          </g>
        )}

        {/* ============================================================
            2. 首・鎖骨の逆光シルエット接続レイヤー
            ============================================================ */}
        <g>
          {/* 襟元の奥の深い闇 */}
          <path d="M 103 142 L 177 142 L 171 218 L 109 218 Z" fill="#050507" />

          {/* 首柱ベース（自然な太さで僧帽筋・襟元へ接続） */}
          <path
            d={
              isDistortedAnomaly
                ? 'M 121 86 C 122 112, 117 136, 100 158 L 180 158 C 163 136, 158 112, 159 86 Z'
                : appearance.silhouetteType === 'TALL_DISTORTED'
                ? 'M 117 98 C 118 119, 112 139, 98 156 L 182 156 C 168 139, 162 119, 163 98 Z'
                : 'M 113 102 C 114 123, 108 139, 95 153 L 185 153 C 172 139, 166 123, 167 102 Z'
            }
            fill={faceSilhouetteBase}
            stroke="#050507"
            strokeWidth="1.4"
          />

          {/* 顎下〜首右半分の落ち影 */}
          <path
            d={
              isDistortedAnomaly
                ? 'M 122 92 C 133 116, 148 118, 159 92 C 161 118, 167 139, 179 156 L 136 160 C 136 132, 131 112, 122 92 Z'
                : 'M 116 105 C 130 124, 150 125, 165 106 C 167 125, 173 140, 183 152 L 134 159 C 135 137, 128 122, 116 105 Z'
            }
            fill={faceSilhouetteDeep}
            opacity="0.92"
          />

          {/* 首左縁の逆光リムハイライトと胸鎖乳突筋のわずかな陰影 */}
          <path
            d="M 114 110 C 115 126, 110 139, 100 150"
            fill="none"
            stroke={faceRimLight}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.62"
          />
          <path
            d="M 123 118 L 136 152 M 157 118 L 144 152"
            stroke="#050507"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M 109 148 Q 126 153 137 156 M 171 148 Q 154 153 143 156"
            fill="none"
            stroke={faceRimLight}
            strokeWidth="1.15"
            opacity={isKeyWoman ? 0.65 : 0.36}
          />

          {/* 異常個体：首の関節がズレた断層ライン */}
          {(appearance.headTiltDeg ?? 0) !== 0 && (
            <path
              d="M 114 124 L 166 131 L 162 136 L 116 129 Z"
              fill="#050507"
              stroke="#7f1d1d"
              strokeWidth="0.9"
            />
          )}
        </g>

        {/* ============================================================
            3. 胴体・分離した左右の腕・服装・名札・ポーズ別手元/荷物
            ============================================================ */}
        <g transform={torsoAsymmetryTransform}>
          {/* 3-A. 通常立ちポーズ（ARMS_DOWN）の左右の腕（わずかな非対称性を付与） */}
          {pose === 'ARMS_DOWN' && (
            <g>
              {/* 左腕（肩三角筋〜上腕〜肘〜前腕） */}
              <path
                d="M 74 155 C 59 159, 48 169, 44 185 C 39 208, 38 238, 38 272 C 37 308, 36 348, 35 390 L 55 390 C 57 352, 60 318, 63 292 C 65 266, 68 238, 72 214 Z"
                fill={leftArmGradUrl}
                stroke={palette.deep}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* 左腕の肘シワ・外縁リムライト */}
              <path
                d="M 42 256 Q 51 264 60 268 M 40 274 Q 50 282 61 285"
                fill="none"
                stroke={palette.deep}
                strokeWidth="1.25"
                strokeLinecap="round"
                opacity="0.55"
              />
              <path
                d="M 71 157 C 58 161, 49 170, 45 186 C 41 208, 39 238, 39 272 C 38 306, 37 346, 36 384"
                fill="none"
                stroke={palette.rim}
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.52"
              />

              {/* 右腕（わずかに肘を外へ・下げ気味にして完全な左右対称を回避） */}
              <path
                d="M 206 155 C 221 160, 232 170, 237 187 C 242 211, 244 242, 244 276 C 244 312, 243 350, 242 390 L 223 390 C 221 352, 219 318, 216 293 C 214 268, 212 240, 208 215 Z"
                fill={rightArmGradUrl}
                stroke={palette.deep}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M 240 262 Q 231 270 221 273 M 241 280 Q 231 287 220 290"
                fill="none"
                stroke="#050507"
                strokeWidth="1.25"
                strokeLinecap="round"
                opacity="0.65"
              />
              <path
                d="M 210 158 C 222 162, 231 172, 236 188 C 241 210, 242 240, 242 273"
                fill="none"
                stroke={palette.mid}
                strokeWidth="1.05"
                strokeLinecap="round"
                opacity="0.34"
              />

              {/* 腕と胴体の間の脇下〜腰脇シャドウ強調（立体分離） */}
              <path
                d="M 71 214 C 67 244, 65 270, 63 292 C 60 320, 57 354, 55 390 L 62 390 C 63 364, 64 348, 67 336 C 70 324, 73 310, 73 292 C 73 272, 72 246, 72 214 Z"
                fill="#030405"
                opacity="0.88"
              />
              <path
                d="M 209 214 C 213 244, 215 270, 216 293 C 219 320, 221 354, 223 390 L 218 390 C 217 364, 216 348, 213 336 C 210 324, 207 310, 207 292 C 207 272, 208 246, 208 214 Z"
                fill="#030405"
                opacity="0.92"
              />
            </g>
          )}

          {/* 3-A'. ポケット手入れ（HANDS_IN_POCKETS）の上腕（肘を外へ軽く張る） */}
          {isHandsInPockets && (
            <g>
              {/* 左上腕（肩→軽く外へ張った肘） */}
              <path
                d="M 74 155 C 58 160, 46 172, 41 190 C 35 215, 33 246, 36 274 C 38 288, 46 296, 56 298 L 70 284 C 66 262, 68 238, 72 212 Z"
                fill={leftArmGradUrl}
                stroke={palette.deep}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M 71 157 C 57 162, 47 173, 42 191 C 37 215, 35 245, 38 272"
                fill="none"
                stroke={palette.rim}
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.54"
              />
              {/* 右上腕（わずかに左右差） */}
              <path
                d="M 206 155 C 222 160, 234 173, 239 191 C 245 216, 247 248, 244 276 C 242 290, 234 298, 224 300 L 210 286 C 214 264, 212 240, 208 213 Z"
                fill={rightArmGradUrl}
                stroke={palette.deep}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M 209 158 C 223 163, 233 174, 238 192 C 243 216, 245 247, 242 274"
                fill="none"
                stroke={palette.mid}
                strokeWidth="1.05"
                strokeLinecap="round"
                opacity="0.34"
              />
              {/* 脇下シャドウ */}
              <path
                d="M 71 212 C 66 236, 63 260, 62 282 L 72 284 C 72 262, 71 238, 71 212 Z"
                fill="#030405"
                opacity="0.86"
              />
              <path
                d="M 209 213 C 214 238, 217 262, 218 284 L 208 286 C 208 264, 209 240, 209 213 Z"
                fill="#030405"
                opacity="0.9"
              />
            </g>
          )}

          {/* 3-A''. 前で手を組む（CLASPED_LOW）の上腕（肩から自然に肘へ下ろす） */}
          {isClaspedLow && (
            <g>
              {/* 左上腕 */}
              <path
                d="M 74 155 C 59 160, 48 171, 45 188 C 40 214, 39 248, 43 282 C 45 296, 52 304, 62 308 L 73 292 C 68 270, 68 242, 72 214 Z"
                fill={leftArmGradUrl}
                stroke={palette.deep}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M 71 157 C 58 162, 49 172, 46 189 C 42 214, 41 246, 44 279"
                fill="none"
                stroke={palette.rim}
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.54"
              />
              {/* 右上腕 */}
              <path
                d="M 206 155 C 221 160, 232 171, 235 188 C 240 214, 241 248, 237 282 C 235 296, 228 304, 218 308 L 207 292 C 212 270, 212 242, 208 214 Z"
                fill={rightArmGradUrl}
                stroke={palette.deep}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M 209 158 C 222 163, 231 173, 234 189 C 238 214, 239 246, 236 279"
                fill="none"
                stroke={palette.mid}
                strokeWidth="1.05"
                strokeLinecap="round"
                opacity="0.34"
              />
              {/* 脇下シャドウ */}
              <path
                d="M 71 214 C 67 240, 65 266, 65 290 L 73 292 C 72 268, 71 242, 71 214 Z"
                fill="#030405"
                opacity="0.86"
              />
              <path
                d="M 209 214 C 213 240, 215 266, 215 290 L 207 292 C 208 268, 209 242, 209 214 Z"
                fill="#030405"
                opacity="0.9"
              />
            </g>
          )}

          {/* 3-A'''. 荷物持ちポーズ（CARRYING_PACKAGE）の「上腕」（箱・紙袋の背後で肩から肘へ自然に降りる） */}
          {isCarrying && (
            <g>
              {/* 左上腕（肩→三角筋→曲がった肘の外側） */}
              <path
                d="M 74 155 C 59 160, 48 171, 44 188 C 39 212, 39 246, 42 278 C 44 292, 52 300, 64 300 L 76 286 C 71 268, 69 242, 73 214 Z"
                fill={leftArmGradUrl}
                stroke={palette.deep}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M 71 157 C 57 162, 49 172, 45 189 C 41 212, 40 244, 43 275"
                fill="none"
                stroke={palette.rim}
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.54"
              />

              {/* 右上腕（肩→三角筋→曲がった肘の外側） */}
              <path
                d="M 206 155 C 221 160, 232 171, 236 188 C 241 212, 241 246, 238 278 C 236 292, 228 300, 216 300 L 204 286 C 209 268, 211 242, 207 214 Z"
                fill={rightArmGradUrl}
                stroke={palette.deep}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M 209 158 C 223 163, 231 173, 235 189 C 239 212, 240 244, 237 275"
                fill="none"
                stroke={palette.mid}
                strokeWidth="1.05"
                strokeLinecap="round"
                opacity="0.34"
              />
            </g>
          )}

          {/* 3-B. 胴体（身頃）メイン：滑らかな斜めグラデーションで中央縦割れを廃止 */}
          <path
            d={torsoPathD}
            fill={torsoGradUrl}
            stroke={palette.deep}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* 3-C. 僧帽筋（左肩口）の上面リムライトと左腰〜裾の微かな輪郭光 */}
          <path
            d="M 103 145 C 90 149, 80 152, 70 157"
            fill="none"
            stroke={palette.rim}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path
            d="M 71 162 C 70 184, 71 206, 72 226 C 73 252, 74 274, 74 292 C 74 312, 70 328, 67 340 C 64 356, 63 374, 62 388"
            fill="none"
            stroke={palette.deep}
            strokeWidth="1.4"
            opacity="0.52"
          />
          <path
            d="M 72 296 C 72 314, 68 329, 65 341 C 62 356, 61 373, 60 388"
            fill="none"
            stroke={palette.rim}
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.34"
          />

          {/* 3-D. 服装タイプ別の仕立て・ラペル・ポケット・ドレープ描き込み（新胴体幅 x=72..208 に整合） */}
          {garmentType === 'FORMER_INSPECTOR_UNIFORM' ? (
            /* ★ 2F「元検閲官の女性」専用：擦り切れ汚れた検閲官制服 */
            <g>
              <polygon
                points="114,148 166,148 140,236"
                fill="#9ca3af"
                stroke="#09090b"
                strokeWidth="1.2"
              />
              <polygon points="140,148 166,148 140,236" fill="#4b5563" />
              <polygon
                points="112,144 137,166 123,181 107,155"
                fill="#cbd5e1"
                stroke="#18181b"
                strokeWidth="1.2"
              />
              <polygon
                points="167,145 142,167 157,183 172,157"
                fill="#64748b"
                stroke="#09090b"
                strokeWidth="1.2"
              />
              <polygon
                points="135,165 146,165 142,178 136,178"
                fill={palette.tie ?? '#1e1919'}
                stroke="#09090b"
                strokeWidth="1.1"
              />
              <polygon
                points="136,178 142,178 141,238 134,249 129,235"
                fill={palette.tie ?? '#1e1919'}
                stroke="#09090b"
                strokeWidth="1.1"
              />
              <path
                d="M 102 144 L 116 148 L 139 240 L 112 234 C 103 216, 98 198, 96 184 L 105 173 L 98 160 Z"
                fill={palette.light}
                stroke={palette.deep}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M 104 148 L 114 150 L 134 231 L 114 226 L 100 184 L 108 173"
                fill="none"
                stroke={palette.rim}
                strokeWidth="0.9"
                strokeDasharray="3 1.5"
                opacity="0.72"
              />
              <path
                d="M 178 144 L 164 148 L 141 240 L 167 234 L 175 218 L 180 210 L 175 192 L 182 184 L 175 173 L 181 160 Z"
                fill={palette.collar}
                stroke={palette.deep}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <line x1="140" y1="238" x2="140" y2="390" stroke="#09090b" strokeWidth="2.4" />
              <circle cx="133" cy="256" r="3.1" fill="#0b0c0e" stroke={palette.deep} strokeWidth="0.9" />
              <path d="M 131.2 254.6 A 2 2 0 0 1 134 253.8" fill="none" stroke={palette.rim} strokeWidth="0.75" opacity="0.28" />
              <path d="M 131 291 L 136 296 M 136 291 L 131 296" stroke="#94a3b8" strokeWidth="1.1" opacity="0.85" />
              <circle cx="133" cy="332" r="3.1" fill="#0b0c0e" stroke={palette.deep} strokeWidth="0.9" />
              <path d="M 131.2 330.6 A 2 2 0 0 1 134 329.8" fill="none" stroke={palette.rim} strokeWidth="0.75" opacity="0.28" />
              {/* 左胸フラップポケット（傾き・剥がれ） */}
              <path
                d="M 86 206 L 114 202 L 116 214 L 102 220 L 87 215 Z"
                fill={palette.mid}
                stroke={palette.deep}
                strokeWidth="1.4"
              />
              <rect x="87" y="213" width="29" height="24" fill={palette.shadow} stroke={palette.deep} strokeWidth="1.3" opacity="0.85" />
              {/* 煤汚れ・破れ */}
              <path d="M 86 270 C 98 265, 108 280, 96 296 C 85 293, 81 279, 86 270 Z" fill="#1c1917" opacity="0.65" />
              <path d="M 118 310 C 136 302, 149 324, 130 342 C 115 337, 108 320, 118 310 Z" fill="#0c0a09" opacity="0.72" />
              <path d="M 96 156 Q 108 164 114 176 M 156 266 Q 176 278 190 272" fill="none" stroke={palette.deep} strokeWidth="1.4" opacity="0.75" />
              {/* 袖の破れ（上腕側に揃えて CLASPED_LOW 等のポーズとも整合） */}
              {!isCarrying && (
                <>
                  <path d="M 46 242 L 60 248 L 51 255 L 58 261 L 45 256 Z" fill="#09090b" stroke="#71717a" strokeWidth="0.85" />
                  <path d="M 222 252 L 236 258 L 228 264 L 235 270 L 222 266 Z" fill="#050507" stroke={palette.rim} strokeWidth="0.85" opacity="0.85" />
                </>
              )}
              {/* 引きちぎられた名札跡と空の安全ピン留め具 */}
              <g transform="translate(-10, 0) rotate(-3 195 212)">
                <rect
                  x="178"
                  y="204"
                  width="30"
                  height="21"
                  rx="1.5"
                  fill="#4b5159"
                  stroke="#18181b"
                  strokeWidth="0.9"
                  strokeDasharray="2 1.5"
                  opacity="0.82"
                />
                <path d="M 181 199 L 186 205 L 179 207 M 202 198 L 205 204 L 199 203" fill="none" stroke="#09090b" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="183" y1="201" x2="203" y2="201" stroke="#050507" strokeWidth="2" />
                <circle cx="185" cy="201" r="1.4" fill="#050507" />
                <circle cx="203.5" cy="201" r="2" fill="none" stroke="#a8a8b0" strokeWidth="1.3" />
                <line x1="184" y1="200.5" x2="203" y2="200.5" stroke="#c4c4cc" strokeWidth="1.4" strokeLinecap="round" />
                <line x1="203" y1="201" x2="193" y2="213" stroke="#85858e" strokeWidth="1.2" strokeLinecap="round" />
                <polygon points="188,202 195,202 194,207 189,206" fill="#a8a8b0" stroke="#09090b" strokeWidth="0.8" />
              </g>
            </g>
          ) : garmentType === 'SECURITY_UNIFORM' ? (
            /* 警備制服（通達④対象） */
            <g>
              <polygon points="114,148 166,148 140,236" fill="#8d96a4" stroke="#0f172a" strokeWidth="1.2" />
              <polygon points="140,148 166,148 140,236" fill="#505966" />
              <polygon points="113,144 138,166 124,180 108,154" fill="#9ba4b2" stroke="#1e293b" strokeWidth="1.2" />
              <polygon points="167,144 142,166 156,180 172,154" fill="#626c7a" stroke="#0f172a" strokeWidth="1.2" />
              <polygon points="134,164 146,164 143,177 137,177" fill={palette.tie ?? '#0f172a'} stroke="#09090b" strokeWidth="1" />
              <polygon points="137,177 143,177 147,232 140,244 133,232" fill={palette.tie ?? '#0f172a'} stroke="#09090b" strokeWidth="1" />
              <line x1="140" y1="177" x2="140" y2="205" stroke="#020617" strokeWidth="1.2" />
              <rect x="134" y="198" width="13" height="2.8" fill="#8d96a4" stroke="#09090b" strokeWidth="0.7" />
              <path
                d="M 103 144 L 116 148 L 140 242 L 113 236 C 103 218, 98 198, 95 184 L 105 174 L 98 160 Z"
                fill="#040508"
                opacity="0.45"
              />
              <path
                d="M 103 144 L 116 148 L 140 242 L 111 228 C 103 212, 99 196, 97 184 L 106 174 L 99 160 Z"
                fill={palette.mid}
                stroke={palette.deep}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M 105 148 L 114 150 L 136 232"
                fill="none"
                stroke={palette.rim}
                strokeWidth="0.9"
                opacity="0.45"
              />
              <path
                d="M 177 144 L 164 148 L 140 242 L 169 228 C 177 212, 181 196, 183 184 L 174 174 L 181 160 Z"
                fill={palette.collar}
                stroke={palette.deep}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              {/* エポーレット（肩章：明度を抑えて廊下に馴染ませる） */}
              <polygon points="73,157 101,146 105,154 76,165" fill={palette.mid} stroke="#09090b" strokeWidth="1.3" />
              <circle cx="97" cy="151" r="2.5" fill="#8f7236" stroke="#3d2c12" strokeWidth="0.8" />
              <polygon points="207,157 179,146 175,154 204,165" fill={palette.base} stroke="#09090b" strokeWidth="1.3" />
              <circle cx="183" cy="151" r="2.5" fill="#6e5626" stroke="#09090b" strokeWidth="0.8" />
              {/* 両胸フラップポケット */}
              <rect x="85" y="214" width="32" height="32" rx="1.5" fill={palette.mid} stroke={palette.deep} strokeWidth="1.3" />
              <line x1="101" y1="224" x2="101" y2="246" stroke={palette.deep} strokeWidth="1.3" />
              <polygon points="84,212 118,212 116,225 101,230 86,225" fill={palette.base} stroke={palette.deep} strokeWidth="1.3" />
              <circle cx="101" cy="224" r="2.2" fill="#8f7236" stroke="#09090b" strokeWidth="0.7" />
              <rect x="166" y="214" width="32" height="32" rx="1.5" fill={palette.shadow} stroke={palette.deep} strokeWidth="1.3" />
              <polygon points="165,212 199,212 197,225 182,230 167,225" fill={palette.collar} stroke={palette.deep} strokeWidth="1.3" />
              <line x1="140" y1="242" x2="140" y2="390" stroke="#09090b" strokeWidth="2.5" />
              <circle cx="133" cy="260" r="3.1" fill="#8f7236" stroke="#3d2c12" strokeWidth="1" />
              <circle cx="133" cy="292" r="3.1" fill="#8f7236" stroke="#3d2c12" strokeWidth="1" />
              <circle cx="133" cy="324" r="3.1" fill="#6e5626" stroke="#3d2c12" strokeWidth="1" />
              <path d="M 100 254 C 103 296, 103 340, 101 388 M 180 254 C 177 296, 177 340, 179 388" fill="none" stroke={palette.deep} strokeWidth="1.4" opacity="0.65" />
            </g>
          ) : garmentType === 'TAILORED_SUIT' ? (
            /* テーラードスーツ */
            <g>
              <polygon points="114,148 166,148 140,242" fill="#b6b3ac" stroke="#18181b" strokeWidth="1.2" />
              <polygon points="140,148 166,148 140,242" fill="#66625c" />
              <polygon points="112,148 139,170 122,186 106,158" fill="#09090b" opacity="0.45" />
              <polygon points="113,144 138,166 124,180 108,154" fill="#c8c4bc" stroke="#27272a" strokeWidth="1.2" />
              <polygon points="167,144 142,166 156,180 172,154" fill="#8c8881" stroke="#18181b" strokeWidth="1.2" />
              <polygon points="133,164 147,164 144,178 136,178" fill={palette.tie ?? '#282552'} stroke="#09090b" strokeWidth="1.1" />
              <polygon points="136,178 144,178 148,232 140,245 132,232" fill={palette.tie ?? '#282552'} stroke="#09090b" strokeWidth="1.1" />
              <path d="M 139 178 L 140 198 L 142 178 Z" fill="#09090b" opacity="0.65" />
              <line x1="135" y1="192" x2="145" y2="184" stroke="#e7e5e4" strokeWidth="1" opacity="0.18" />
              <line x1="134" y1="210" x2="146" y2="202" stroke="#e7e5e4" strokeWidth="1" opacity="0.18" />
              <line x1="133" y1="226" x2="147" y2="218" stroke="#e7e5e4" strokeWidth="1" opacity="0.15" />
              {/* 柔らかなロールのあるノッチドラペル */}
              <path
                d="M 101 146 L 140 245 L 109 235 C 100 216, 95 198, 93 185 L 103 174 L 96 160 Z"
                fill="#050507"
                opacity="0.52"
              />
              <path
                d="M 103 144 L 116 148 L 140 242 C 127 235, 117 229, 111 224 C 103 210, 99 196, 97 184 L 106 174 L 99 160 Z"
                fill={palette.mid}
                stroke={palette.deep}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M 105 148 L 114 151 L 136 234 C 124 228, 116 222, 112 219 L 101 184 L 109 174 L 102 160"
                fill="none"
                stroke={palette.rim}
                strokeWidth="0.9"
                opacity="0.45"
              />
              <path
                d="M 179 146 L 140 245 L 171 235 C 180 216, 185 198, 187 185 L 177 174 L 184 160 Z"
                fill="#050507"
                opacity="0.65"
              />
              <path
                d="M 177 144 L 164 148 L 140 242 C 153 235, 163 229, 169 224 C 177 210, 181 196, 183 184 L 174 174 L 181 160 Z"
                fill={palette.collar}
                stroke={palette.deep}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              {/* バルカ胸ポケット（新名札位置と整合） */}
              <polygon points="168,196 198,193 198,198.5 168,201.5" fill={palette.collar} stroke="#09090b" strokeWidth="1.1" />
              <line x1="140" y1="242" x2="140" y2="390" stroke="#09090b" strokeWidth="2.4" />
              <circle cx="133" cy="264" r="3.1" fill="#0b0c0e" stroke={palette.deep} strokeWidth="0.9" />
              <path d="M 131.2 262.6 A 2 2 0 0 1 134 261.8" fill="none" stroke={palette.rim} strokeWidth="0.75" opacity="0.28" />
              <line x1="133" y1="264" x2="139" y2="264" stroke="#09090b" strokeWidth="1.1" />
              <circle cx="133" cy="300" r="3.1" fill="#0b0c0e" stroke={palette.deep} strokeWidth="0.9" />
              <path d="M 131.2 298.6 A 2 2 0 0 1 134 297.8" fill="none" stroke={palette.rim} strokeWidth="0.75" opacity="0.28" />
              <line x1="133" y1="300" x2="139" y2="300" stroke="#09090b" strokeWidth="1.1" />
              <path d="M 103 238 C 106 286, 106 336, 104 388 M 177 238 C 174 286, 174 336, 176 388" fill="none" stroke={palette.deep} strokeWidth="1.3" opacity="0.62" />
              <path d="M 111 252 Q 124 261 133 264 Q 120 272 108 282" fill="none" stroke={palette.deep} strokeWidth="1.25" opacity="0.6" />
            </g>
          ) : isRedCoat ? (
            /* 赤いトレンチコート（通達⑤対象） */
            <g>
              <path d="M 114 146 L 166 146 L 140 212 Z" fill="#09090b" />
              <line x1="132" y1="148" x2="136" y2="196" stroke="#1d1e22" strokeWidth="1" opacity="0.65" />
              <line x1="140" y1="148" x2="140" y2="202" stroke="#1d1e22" strokeWidth="1" opacity="0.65" />
              <line x1="148" y1="148" x2="144" y2="196" stroke="#1d1e22" strokeWidth="1" opacity="0.65" />
              {/* 左胸ガンフラップ */}
              <polygon points="82,167 116,161 125,229 86,218" fill={palette.mid} stroke={palette.deep} strokeWidth="1.5" />
              <circle cx="96" cy="208" r="2.6" fill="#0b0c0e" stroke={palette.deep} strokeWidth="0.9" />
              <path d="M 94.5 206.8 A 1.7 1.7 0 0 1 97 206.2" fill="none" stroke={palette.rim} strokeWidth="0.7" opacity="0.28" />
              {/* 襟下に落ちる柔らかい影 */}
              <path
                d="M 97 142 L 140 232 L 103 216 C 95 200, 91 186, 90 175 L 99 162 Z"
                fill="#050507"
                opacity="0.48"
              />
              <path
                d="M 183 142 L 136 232 L 175 216 C 182 200, 186 186, 188 175 L 178 162 Z"
                fill="#050507"
                opacity="0.56"
              />
              {/* 立ち上がった赤い左・右襟 */}
              <path
                d="M 98 139 L 116 145 L 140 228 C 122 222, 110 216, 104 212 C 97 198, 93 185, 92 174 L 101 162 Z"
                fill={palette.mid}
                stroke={palette.deep}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path d="M 101 143 L 114 147 L 136 220 L 106 208 L 95 174 L 103 162" fill="none" stroke={palette.rim} strokeWidth="1" opacity="0.45" />
              <rect x="100" y="152" width="20" height="7" rx="1" fill={palette.collar} stroke="#09090b" strokeWidth="1.1" />
              <rect x="112" y="151" width="5" height="9" fill="none" stroke="#8a847e" strokeWidth="1.1" />
              <path
                d="M 181 139 L 164 145 L 135 228 C 154 222, 167 216, 173 212 C 180 198, 184 185, 186 174 L 176 162 Z"
                fill={palette.collar}
                stroke={palette.deep}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* 厚手のウール生地らしい胸〜腰の陰影ドレープ */}
              <path d="M 94 246 Q 112 258 126 254 M 156 262 Q 174 274 188 268 M 90 306 Q 108 320 121 316" fill="none" stroke={palette.deep} strokeWidth="1.4" opacity="0.55" />
              {/* ダブルブレスト前立て */}
              <path d="M 132 226 L 122 390 L 128 390 L 138 226 Z" fill="#09090b" />
              {[
                { cx: 115, cy: 248 },
                { cx: 113, cy: 284 },
                { cx: 111, cy: 320 },
                { cx: 151, cy: 248 },
                { cx: 149, cy: 284 },
                { cx: 147, cy: 320 },
              ].map((b) => (
                <g key={`${b.cx}-${b.cy}`}>
                  <circle cx={b.cx} cy={b.cy} r="3.4" fill="#0b0c0e" stroke={palette.deep} strokeWidth="0.95" />
                  <path d={`M ${b.cx - 2} ${b.cy - 1.4} A 2.2 2.2 0 0 1 ${b.cx + 1} ${b.cy - 2.2}`} fill="none" stroke={palette.rim} strokeWidth="0.8" opacity="0.28" />
                </g>
              ))}
            </g>
          ) : garmentType === 'DELIVERY_JACKET' ? (
            /* 作業ブルゾン・配達員ジャケット（通達③等） */
            <g>
              <path d="M 114 148 Q 140 168 166 148 L 154 196 L 126 196 Z" fill="#1c1917" stroke="#09090b" strokeWidth="1.2" />
              <path d="M 117 151 Q 140 171 163 151" fill="none" stroke="#3c3834" strokeWidth="2" />
              {/* ヨーク切替線と反射パイピング */}
              <path d="M 75 184 L 120 194 M 160 194 L 205 184" stroke={palette.deep} strokeWidth="2" />
              <path d="M 75 186 L 120 196 M 160 196 L 205 186" stroke={palette.rim} strokeWidth="1" opacity="0.5" />
              {/* 折り返し作業襟 */}
              <path d="M 98 140 L 116 146 L 136 204 C 122 199, 110 194, 102 188 L 91 162 Z" fill={palette.light} stroke={palette.deep} strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M 182 140 L 164 146 L 144 204 C 158 199, 170 194, 178 188 L 189 162 Z" fill={palette.collar} stroke={palette.deep} strokeWidth="1.7" strokeLinejoin="round" />
              {/* 右胸ポケット（向かって左） */}
              <polygon points="84,204 117,208 117,238 84,234" fill={palette.mid} stroke={palette.deep} strokeWidth="1.3" />
              <polygon points="82,202 119,206 117,217 84,213" fill={palette.light} stroke={palette.deep} strokeWidth="1.3" />
              <circle cx="100" cy="212" r="2" fill="#827c75" stroke="#09090b" strokeWidth="0.7" />
              {/* 左胸ポケット（向かって右） */}
              <polygon points="164,208 197,204 197,234 164,238" fill={palette.shadow} stroke={palette.deep} strokeWidth="1.3" />
              <polygon points="162,206 199,202 197,213 164,217" fill={palette.collar} stroke={palette.deep} strokeWidth="1.3" />
              {/* 比翼ジッパー＆金属スライダー */}
              <rect x="134" y="192" width="12" height="198" fill={palette.mid} stroke={palette.deep} strokeWidth="1.4" />
              <line x1="140" y1="192" x2="140" y2="390" stroke="#09090b" strokeWidth="2.3" />
              <rect x="137" y="200" width="6" height="10" rx="1" fill="#9c968e" stroke="#09090b" strokeWidth="0.9" />
            </g>
          ) : garmentType === 'LOUNGE_HOODIE' ? (
            /* スウェットパーカー・部屋着 */
            <g>
              <path d="M 112 146 Q 140 172 168 146 L 158 202 L 122 202 Z" fill="#09090b" />
              <path d="M 103 150 C 92 174, 83 196, 76 218 M 177 150 C 188 174, 197 196, 204 218" fill="none" stroke={palette.deep} strokeWidth="1.4" strokeLinecap="round" opacity="0.52" />
              <path d="M 88 142 C 95 176, 118 198, 140 202 C 122 184, 112 164, 108 144 Z" fill={palette.light} stroke={palette.deep} strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M 192 142 C 185 176, 162 198, 140 202 C 158 184, 168 164, 172 144 Z" fill={palette.collar} stroke={palette.deep} strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M 92 156 Q 112 182 136 192 M 188 156 Q 168 182 144 192" fill="none" stroke={palette.deep} strokeWidth="1.4" />
              <circle cx="122" cy="186" r="2.4" fill="#18181b" stroke="#78736c" strokeWidth="1.1" />
              <circle cx="158" cy="186" r="2.4" fill="#18181b" stroke="#5c5954" strokeWidth="1.1" />
              <path d="M 122 188 C 120 212, 123 232, 121 254" fill="none" stroke="#9c968e" strokeWidth="2.1" strokeLinecap="round" />
              <path d="M 158 188 C 160 210, 157 228, 159 246" fill="none" stroke="#78736c" strokeWidth="2.1" strokeLinecap="round" />
              <line x1="140" y1="202" x2="140" y2="390" stroke="#09090b" strokeWidth="2.3" />
              <path d="M 96 226 Q 118 242 136 236 M 100 260 Q 120 274 138 268 M 184 228 Q 162 244 144 238" fill="none" stroke={palette.deep} strokeWidth="1.4" strokeLinecap="round" opacity="0.62" />
            </g>
          ) : (
            /* ★ オーバーコート・チェスター（OVERCOAT_CARDIGAN） */
            <g>
              <path d="M 112 144 Q 140 164 168 144 L 154 218 L 126 218 Z" fill="#131417" stroke="#09090b" strokeWidth="1.2" />
              <line x1="130" y1="154" x2="133" y2="206" stroke="#1d1e22" strokeWidth="1.1" opacity="0.65" />
              <line x1="140" y1="156" x2="140" y2="212" stroke="#1d1e22" strokeWidth="1.1" opacity="0.65" />
              <line x1="150" y1="154" x2="147" y2="206" stroke="#1d1e22" strokeWidth="1.1" opacity="0.65" />
              {/* 襟下に落ちる柔らかい影 */}
              <path
                d="M 95 144 L 140 236 L 103 216 C 95 199, 91 186, 90 175 L 99 161 Z"
                fill="#050507"
                opacity="0.48"
              />
              <path
                d="M 185 144 L 140 236 L 177 216 C 184 199, 188 186, 189 175 L 180 161 Z"
                fill="#050507"
                opacity="0.56"
              />
              {/* 重厚なバルマカーン襟 */}
              <path
                d="M 96 141 L 116 146 L 140 232 C 122 224, 110 217, 104 212 C 97 196, 93 184, 92 174 L 101 160 Z"
                fill={palette.mid}
                stroke={palette.deep}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path d="M 99 145 L 113 149 L 135 224 L 107 208 L 96 174 L 104 160" fill="none" stroke={palette.rim} strokeWidth="0.95" opacity="0.45" />
              <path
                d="M 184 141 L 164 146 L 140 232 C 158 224, 170 217, 176 212 C 183 196, 187 184, 188 174 L 179 160 Z"
                fill={palette.collar}
                stroke={palette.deep}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* 胸〜腰の控えめな布地ドレープ陰影 */}
              <path d="M 92 248 Q 112 260 130 256 M 150 264 Q 170 276 188 270" fill="none" stroke={palette.deep} strokeWidth="1.35" opacity="0.5" />
              <line x1="140" y1="228" x2="140" y2="390" stroke="#09090b" strokeWidth="2.6" />
              {[252, 292, 332].map((cy) => (
                <g key={cy}>
                  <circle cx="132" cy={cy} r="3.2" fill="#0b0c0e" stroke={palette.deep} strokeWidth="0.95" />
                  <path d={`M 130.1 ${cy - 1.4} A 2.1 2.1 0 0 1 133 ${cy - 2.2}`} fill="none" stroke={palette.rim} strokeWidth="0.75" opacity="0.28" />
                </g>
              ))}
              <path d="M 101 224 C 103 276, 98 332, 91 388 M 179 224 C 177 276, 182 332, 189 388" fill="none" stroke={palette.deep} strokeWidth="1.5" opacity="0.65" />
            </g>
          )}

          {/* 3-D'. ジャケット系の下半身（腰裾ライン＋暗色スラックス／作業ズボン＋控えめな股下陰影） */}
          {!isLongCoat && (
            <g>
              {/* ズボン本体（落ち着いたチャコール系で下半身の幅と太ももの厚みを視認可能に） */}
              <path
                d="M 66 340 C 63 356, 62 374, 61 390 L 219 390 C 218 374, 217 356, 214 340 Z"
                fill={palette.shadow}
                stroke={palette.deep}
                strokeWidth="1.6"
              />
              {/* 左太もも側のほのかな立体ハイライト */}
              <path
                d="M 68 342 C 65 358, 64 374, 63 389 L 136 389 L 136 342 Z"
                fill={palette.base}
                opacity="0.45"
              />
              {/* 中央の控えめな股下陰影（左右の脚の分離感） */}
              <path
                d="M 138 360 C 139 370, 140 380, 140 390 M 142 360 C 141 370, 140 380, 140 390"
                fill="none"
                stroke="#050608"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.9"
              />
              {/* 左右太もものセンタープレス風陰影 */}
              <path
                d="M 99 346 L 97 388 M 181 346 L 183 388"
                fill="none"
                stroke={palette.deep}
                strokeWidth="1.15"
                opacity="0.42"
              />
              {/* ジャケット裾の下に落ちる影＋裾ステッチ境界 */}
              <path
                d="M 65 340 L 215 340 L 215 346 L 65 346 Z"
                fill="#040507"
                opacity="0.62"
              />
              <line x1="66" y1="339.5" x2="214" y2="339.5" stroke={palette.deep} strokeWidth="2.2" />
              <line x1="68" y1="337.5" x2="132" y2="337.5" stroke={palette.rim} strokeWidth="0.9" opacity="0.38" />
            </g>
          )}

          {/* 3-E. 全員共通：胴体の縦方向天井灯減衰オーバーレイ */}
          <path d={torsoPathD} fill={topLightUrl} pointerEvents="none" />

          {/* 3-F. 胸元の名札・IDカード（x=170..200, y=204..225：12%開扉時は右扉裏で遮蔽、開扉時に露出） */}
          {appearance.hasNameTag && (
            <g transform="translate(-8, 0) rotate(-2 192 214)">
              <path d="M 180 198 Q 193 202.5 206 198" fill="none" stroke="#050507" strokeWidth="2" opacity="0.85" />
              <rect x="180" y="207.5" width="30" height="21" rx="1.6" fill="#050507" />
              <rect x="178" y="205" width="30" height="21" rx="1.6" fill={nameTagCardUrl} stroke="#8f6b2e" strokeWidth="1.5" />
              <path d="M 179.5 224 L 179.5 206.5 L 206.5 206.5" fill="none" stroke="#d6d3d1" strokeWidth="0.7" opacity="0.28" />
              <rect x="179" y="206" width="28" height="4.2" fill="#7a4519" />
              <line x1="179.5" y1="206.6" x2="206.5" y2="206.6" stroke="#b59a6a" strokeWidth="0.6" opacity="0.45" />
              <rect x="181" y="212" width="7.5" height="10.5" fill="#1c1917" />
              <circle cx="184.75" cy="215.5" r="1.8" fill="#6b655f" />
              <path d="M 181.8 222 C 182.5 218.8, 187 218.8, 187.7 222 Z" fill="#4a4642" />
              <line x1="191" y1="214.2" x2="205" y2="214.2" stroke="#1c1917" strokeWidth="2" />
              <line x1="191" y1="218" x2="202.5" y2="218" stroke="#4a4642" strokeWidth="1.5" />
              <line x1="191" y1="221.5" x2="204.5" y2="221.5" stroke="#6b655f" strokeWidth="1.3" />
              <line x1="181" y1="224" x2="189" y2="207" stroke="#e7e5e4" strokeWidth="1.2" opacity="0.12" />
              {/* 薄暗い廊下光へ馴染ませる極薄の影ベール */}
              <rect x="178" y="205" width="30" height="21" rx="1.6" fill="rgba(8, 10, 9, 0.14)" pointerEvents="none" />
              {/* 安全ピン */}
              <circle cx="185" cy="201" r="1.4" fill="#050507" />
              <circle cx="201" cy="201" r="1.4" fill="#050507" />
              <circle cx="203.5" cy="201.5" r="2.1" fill="none" stroke="#09090b" strokeWidth="2.2" />
              <circle cx="203.5" cy="201.5" r="2.1" fill="none" stroke="#a8a8b0" strokeWidth="1.2" />
              <line x1="182.5" y1="200.5" x2="202.5" y2="200.5" stroke="#09090b" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="182.5" y1="200.5" x2="202.5" y2="200.5" stroke="#c4c4cc" strokeWidth="1.4" strokeLinecap="round" />
              <rect x="189.5" y="201" width="7" height="5" rx="1" fill="#a8a8b0" stroke="#09090b" strokeWidth="0.9" />
              <circle cx="193" cy="203.5" r="1" fill="#27272a" />
              <path d="M 180 198.8 C 180 197.8, 184.5 197.8, 184.5 199.6 L 184.5 202.2 C 184.5 203.4, 180 203.4, 180 201.8 Z" fill="#a8a8b0" stroke="#09090b" strokeWidth="1" />
              <line x1="181" y1="199.6" x2="183.5" y2="199.6" stroke="#d4d4d8" strokeWidth="0.75" opacity="0.65" />
            </g>
          )}

          {/* ============================================================
              3-G-1. ポケット手入れポーズ（HANDS_IN_POCKETS）：明確な玉縁ポケット口＋自然な前腕の引き込み
              ============================================================ */}
          {isHandsInPockets && (
            <g>
              {/* 左前腕（肘からポケット口へ丸みを保って自然に引き込む） */}
              <g>
                {/* 前腕が腰へ落とす控えめな落ち影 */}
                <path
                  d="M 56 292 C 62 308, 72 323, 85 335 L 92 320 L 76 294 Z"
                  fill="#040507"
                  opacity="0.42"
                />
                <path
                  d="M 36 258 C 35 288, 49 313, 73 329 L 86 336 L 91 317 L 75 297 C 64 285, 55 270, 47 255 Z"
                  fill={leftArmGradUrl}
                  stroke={palette.deep}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* 肘の継ぎ目馴染ませ */}
                <path d="M 37 248 L 51 254 L 44 274 L 36 268 Z" fill={leftArmGradUrl} />
                <path d="M 46 276 Q 58 289 72 300 M 52 267 Q 63 278 75 288" fill="none" stroke={palette.deep} strokeWidth="1.2" strokeLinecap="round" opacity="0.52" />
                <path d="M 40 264 C 44 286, 56 306, 75 320" fill="none" stroke={palette.rim} strokeWidth="1.3" strokeLinecap="round" opacity="0.54" />
                {/* 明確な袖口（カフ）とポケット奥への引き込み影 */}
                <path d="M 80 316 L 90 314 L 87 338 L 78 334 Z" fill={palette.shadow} stroke={palette.deep} strokeWidth="1.2" />
                {/* ポケット口の玉縁スリット（布の重なり唇＋わずかな上縁ハイライト） */}
                <path d="M 82 310 C 89 319, 93 330, 96 342" fill="none" stroke="#040507" strokeWidth="4.4" strokeLinecap="round" />
                <path d="M 84 309 C 91 318, 95 330, 98 342 L 103 341 C 100 328, 96 317, 90 308 Z" fill={palette.base} opacity="0.92" />
                <path d="M 84 309 C 91 318, 95 330, 98 342" fill="none" stroke={palette.rim} strokeWidth="1.15" strokeLinecap="round" opacity="0.46" />
              </g>

              {/* 右前腕（わずかに左右差を持たせて自然に見せる） */}
              <g>
                <path
                  d="M 224 294 C 218 310, 208 325, 195 337 L 188 322 L 204 296 Z"
                  fill="#040507"
                  opacity="0.48"
                />
                <path
                  d="M 244 260 C 245 290, 231 315, 207 331 L 194 338 L 189 319 L 205 299 C 216 287, 225 272, 233 257 Z"
                  fill={rightArmGradUrl}
                  stroke={palette.deep}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M 243 250 L 229 256 L 236 276 L 244 270 Z" fill={rightArmGradUrl} />
                <path d="M 234 278 Q 222 291 208 302 M 228 269 Q 217 280 205 290" fill="none" stroke="#050507" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
                <path d="M 240 266 C 236 288, 224 308, 205 322" fill="none" stroke={palette.mid} strokeWidth="1.1" strokeLinecap="round" opacity="0.38" />
                <path d="M 200 318 L 190 316 L 193 340 L 202 336 Z" fill={palette.deep} stroke="#050507" strokeWidth="1.2" />
                <path d="M 198 312 C 191 321, 187 332, 184 344" fill="none" stroke="#040507" strokeWidth="4.4" strokeLinecap="round" />
                <path d="M 196 311 C 189 320, 185 332, 182 344 L 177 343 C 180 330, 184 319, 190 310 Z" fill={palette.shadow} opacity="0.95" />
                <path d="M 196 311 C 189 320, 185 332, 182 344" fill="none" stroke={palette.mid} strokeWidth="1.05" strokeLinecap="round" opacity="0.34" />
              </g>
            </g>
          )}

          {/* ============================================================
              3-G-2. 前で手を組むポーズ（CLASPED_LOW）：腰前で自然に重ねた手元
              ============================================================ */}
          {isClaspedLow && (
            <g>
              {/* 前腕・組んだ手が胴体へ落とす柔らかい影 */}
              <path
                d="M 58 294 C 82 308, 114 316, 140 316 C 166 316, 198 308, 222 294 L 220 330 C 192 340, 166 342, 140 342 C 114 342, 88 340, 60 330 Z"
                fill="#030405"
                opacity="0.46"
              />

              {/* 左前腕（肘から腰中央へ穏やかに内側へ下ろす） */}
              <g>
                <path
                  d="M 43 272 C 42 295, 52 313, 74 321 L 122 327 L 124 303 L 82 291 C 70 286, 59 276, 52 266 Z"
                  fill={leftArmGradUrl}
                  stroke={palette.deep}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M 43 262 L 56 266 L 49 286 L 42 280 Z" fill={leftArmGradUrl} />
                <path d="M 52 286 Q 63 298 76 306 M 58 279 Q 71 288 83 295" fill="none" stroke={palette.deep} strokeWidth="1.2" strokeLinecap="round" opacity="0.52" />
                <path d="M 46 276 C 48 295, 59 309, 77 316" fill="none" stroke={palette.rim} strokeWidth="1.15" strokeLinecap="round" opacity="0.46" />
                {/* 左袖口（カフ） */}
                <path d="M 119 302 L 125 302.5 L 123 328 L 117 327.5 Z" fill={palette.shadow} stroke={palette.deep} strokeWidth="1.2" />
              </g>

              {/* 右前腕（肘から腰中央へ） */}
              <g>
                <path
                  d="M 237 272 C 238 295, 228 313, 206 321 L 158 327 L 156 303 L 198 291 C 210 286, 221 276, 228 266 Z"
                  fill={rightArmGradUrl}
                  stroke={palette.deep}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M 237 262 L 224 266 L 231 286 L 238 280 Z" fill={rightArmGradUrl} />
                <path d="M 228 286 Q 217 298 204 306 M 222 279 Q 209 288 197 295" fill="none" stroke="#050507" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
                <path d="M 234 276 C 232 295, 221 309, 203 316" fill="none" stroke={palette.mid} strokeWidth="1.0" strokeLinecap="round" opacity="0.32" />
                {/* 右袖口（カフ） */}
                <path d="M 161 302 L 155 302.5 L 157 328 L 163 327.5 Z" fill={palette.deep} stroke="#050507" strokeWidth="1.2" />
              </g>

              {/* 中央で軽く重ねた両手（暗色シルエット＋控えめな指の境界線） */}
              <g>
                {/* 奥側の右手 */}
                <path
                  d="M 157 303 C 149 300, 138 300, 131 304 C 125 307, 123 316, 127 324 C 132 330, 144 331, 157 327 Z"
                  fill="#1e1a18"
                  stroke="#050507"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />
                {/* 手前側に重なる左手（親指・甲・指先） */}
                <path
                  d="M 122 303 C 131 299, 143 301, 150 307 C 155 312, 156 320, 152 325 C 146 330, 133 331, 122 327 Z"
                  fill="#2a2523"
                  stroke="#09090b"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />
                {/* 左手甲の極控えめな光と指筋 */}
                <path d="M 125 305 C 133 302, 142 303, 148 308" fill="none" stroke="#6a6058" strokeWidth="1.1" strokeLinecap="round" opacity="0.52" />
                <path d="M 134 311 L 151 312 M 134 316.5 L 152 317.5 M 132 322 L 149 322.5" stroke="#0c0a09" strokeWidth="1.05" strokeLinecap="round" />
                <path d="M 124 307 C 129 307, 134 309, 137 312" fill="none" stroke="#09090b" strokeWidth="1.1" strokeLinecap="round" />
              </g>
            </g>
          )}

          {/* ============================================================
              3-G-3. 荷物持ちポーズ（CARRYING_PACKAGE）：クラフト紙袋 または 段ボール箱
              ============================================================ */}
          {isCarrying && (
            <g>
              {isPaperBag ? (
                /* 買い物帰りのクラフト紙袋（低彩度・くたびれた折り目・垂れた持ち手紐） */
                <g>
                  {/* 紙袋が胴体へ落とす接触シャドウ */}
                  <rect x="86" y="242" width="108" height="92" rx="3" fill="#030405" opacity="0.58" />
                  {/* 袋の奥の暗い内側 */}
                  <path
                    d="M 91 241 L 100 232 L 180 232 L 189 241 Z"
                    fill="#1a140f"
                    stroke="#120e0a"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  {/* 手前にわずかに垂れる2本の紙紐ハンドル */}
                  <path
                    d="M 122 238 C 124 221, 156 221, 158 238"
                    fill="none"
                    stroke="#3a3026"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                  <path
                    d="M 118 242 C 121 227, 159 227, 162 242"
                    fill="none"
                    stroke="#6b5c49"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    opacity="0.9"
                  />
                  {/* 紙袋本体（わずかにしわ寄った上縁と台形の厚み） */}
                  <path
                    d="M 90 242 L 101 240 L 114 242.5 L 128 240 L 140 242 L 154 240 L 168 242.5 L 180 240.5 L 190 242 L 188 330 L 92 330 Z"
                    fill={paperBagFrontUrl}
                    stroke="#1c1612"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  {/* 折り返した上縁の陰影バンド */}
                  <path
                    d="M 90 242 L 101 240 L 114 242.5 L 128 240 L 140 242 L 154 240 L 168 242.5 L 180 240.5 L 190 242 L 190 248 L 90 248 Z"
                    fill="#786853"
                    opacity="0.45"
                  />
                  <line x1="91" y1="248.5" x2="189" y2="248.5" stroke="#241c15" strokeWidth="1" opacity="0.65" />
                  {/* 紙袋の縦折り目・しわ・側面陰影 */}
                  <path
                    d="M 103 250 L 101 328 M 176 250 L 178 328"
                    fill="none"
                    stroke="#241c15"
                    strokeWidth="1.15"
                    opacity="0.58"
                  />
                  <path
                    d="M 122 256 L 125 288 L 120 318 M 156 260 L 152 292 L 158 320"
                    fill="none"
                    stroke="#2e251c"
                    strokeWidth="1"
                    opacity="0.46"
                  />
                  <rect x="176" y="243" width="12" height="86" fill="#18120c" opacity="0.34" />
                  {/* 左縁の控えめな光と底部の落ち影 */}
                  <line x1="92" y1="245" x2="93.5" y2="328" stroke="#9b8971" strokeWidth="1" opacity="0.28" />
                  <rect x="92" y="314" width="96" height="16" fill="rgba(6, 5, 4, 0.36)" pointerEvents="none" />
                </g>
              ) : (
                /* 配達員の段ボール箱（低彩度の湿ったクラフト段ボール調） */
                <g>
                  {/* 箱が胴体へ落とす柔らかな接触シャドウ */}
                  <rect x="82" y="246" width="116" height="82" rx="4" fill="#030405" opacity="0.62" />

                  {/* 奥行きのある上面フラップ */}
                  <polygon
                    points="86,248 97,236 183,236 194,248"
                    fill={boxTopUrl}
                    stroke="#1c1917"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  {/* 上面のセンター合わせ目とガムテープ */}
                  <line x1="92" y1="242" x2="188" y2="242" stroke="#3d2b1a" strokeWidth="1.1" opacity="0.7" />
                  <polygon points="130,236 150,236 152,248 128,248" fill="#8a6948" opacity="0.88" />

                  {/* 正面パネル */}
                  <rect
                    x="86"
                    y="248"
                    width="108"
                    height="70"
                    rx="1"
                    fill={boxFrontUrl}
                    stroke="#1c1917"
                    strokeWidth="1.8"
                  />
                  {/* 正面の横ガムテープ＆控えめなハイライト */}
                  <rect x="86" y="278" width="108" height="9" fill="#7c5e3f" opacity="0.92" />
                  <line x1="87" y1="278.5" x2="193" y2="278.5" stroke="#9e7e5b" strokeWidth="0.9" opacity="0.35" />
                  {/* 縦テープ垂れ */}
                  <rect x="128" y="248" width="24" height="16" fill="#7c5e3f" opacity="0.88" />
                  {/* 左縁のわずかなハイライト・右縁の落ち影 */}
                  <line x1="88" y1="250" x2="88" y2="316" stroke="#9e7e5b" strokeWidth="1" opacity="0.25" />
                  <rect x="184" y="249" width="9" height="68" fill="#171009" opacity="0.38" />
                  {/* 配送伝票ラベル */}
                  <rect x="98" y="256" width="27" height="16" rx="1" fill="#bfbab0" stroke="#292524" strokeWidth="0.9" />
                  <line x1="101" y1="260.5" x2="120" y2="260.5" stroke="#1c1917" strokeWidth="1.6" />
                  <line x1="101" y1="264.5" x2="115" y2="264.5" stroke="#8c3737" strokeWidth="1.3" />
                  <line x1="101" y1="268.2" x2="121" y2="268.2" stroke="#57534e" strokeWidth="1" />
                  {/* ケアマーク（天地無用・ワレモノ風の極小アイコン線） */}
                  <rect x="166" y="256" width="10" height="10" fill="none" stroke="#2e1f11" strokeWidth="1" opacity="0.65" />
                  <line x1="169" y1="263" x2="169" y2="258.5" stroke="#2e1f11" strokeWidth="1" opacity="0.65" />
                  <line x1="173" y1="263" x2="173" y2="258.5" stroke="#2e1f11" strokeWidth="1" opacity="0.65" />
                  {/* 廊下の暗がりへ沈ませる底部シャドウ */}
                  <rect x="86" y="302" width="108" height="16" fill="rgba(6, 5, 4, 0.32)" pointerEvents="none" />
                </g>
              )}

              {/* 手前を回り込む左前腕・袖口・左手の指（肩〜肘から連続して荷物を掴む） */}
              <g>
                {/* 手が荷物に落とす影 */}
                <path d="M 86 271 C 95 271, 102 278, 101 289 C 100 298, 93 303, 86 303 Z" fill="#090503" opacity="0.52" />
                {/* 左前腕（肘の外側を丸く繋ぎ、不自然な横線が出ないように統合） */}
                <path
                  d="M 42 264 C 42 287, 52 301, 69 302 L 82 300 L 82 272 C 72 268, 61 262, 51 255 Z"
                  fill={leftArmGradUrl}
                  stroke={palette.deep}
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                {/* 肘関節の継ぎ目を自然に馴染ませる当て塗り */}
                <path d="M 43 255 L 55 256 L 47 272 L 42 270 Z" fill={leftArmGradUrl} />
                {/* 肘の曲げシワと前腕ハイライト */}
                <path d="M 52 274 Q 62 282 70 288 M 56 265 Q 67 271 75 276" fill="none" stroke={palette.deep} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
                <path d="M 47 264 C 50 270, 62 275, 78 276" fill="none" stroke={palette.rim} strokeWidth="1.15" strokeLinecap="round" opacity="0.5" />
                {/* 袖口（カフ）の暗い縁取り */}
                <path d="M 79 271 L 83 271 L 83 301 L 79 301 Z" fill={palette.shadow} stroke={palette.deep} strokeWidth="1.2" />
                {/* 左手（掌と親指・正面へ回り込む指先） */}
                <path
                  d="M 81 273 C 87 271, 94 272, 97 276 C 99 279, 99 284, 97 287 C 98 290, 96 294, 94 297 C 91 300, 86 301, 81 299 Z"
                  fill="#292422"
                  stroke="#09090b"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />
                <path d="M 83 274.5 C 88 273, 93 274, 95.5 277.5" fill="none" stroke="#6c625a" strokeWidth="1.15" strokeLinecap="round" opacity="0.6" />
                <line x1="88" y1="280.8" x2="96.5" y2="280.8" stroke="#0c0a09" strokeWidth="1.05" />
                <line x1="88" y1="286.8" x2="96" y2="286.8" stroke="#0c0a09" strokeWidth="1.05" />
                <line x1="87" y1="292.8" x2="94.5" y2="292.8" stroke="#0c0a09" strokeWidth="1.05" />
              </g>

              {/* 手前を回り込む右前腕・袖口・右手の指 */}
              <g>
                <path d="M 194 271 C 185 271, 178 278, 179 289 C 180 298, 187 303, 194 303 Z" fill="#090503" opacity="0.58" />
                {/* 右前腕 */}
                <path
                  d="M 238 264 C 238 287, 228 301, 211 302 L 198 300 L 198 272 C 208 268, 219 262, 229 255 Z"
                  fill={rightArmGradUrl}
                  stroke={palette.deep}
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path d="M 237 255 L 225 256 L 233 272 L 238 270 Z" fill={rightArmGradUrl} />
                <path d="M 228 274 Q 218 282 210 288 M 224 265 Q 213 271 205 276" fill="none" stroke="#050507" strokeWidth="1.2" strokeLinecap="round" opacity="0.62" />
                <path d="M 233 264 C 230 270, 218 275, 202 276" fill="none" stroke={palette.mid} strokeWidth="1" strokeLinecap="round" opacity="0.38" />
                {/* 右袖口（カフ） */}
                <path d="M 197 271 L 201 271 L 201 301 L 197 301 Z" fill={palette.deep} stroke="#050507" strokeWidth="1.2" />
                {/* 右手（掌と指） */}
                <path
                  d="M 199 273 C 193 271, 186 272, 183 276 C 181 279, 181 284, 183 287 C 182 290, 184 294, 186 297 C 189 300, 194 301, 199 299 Z"
                  fill="#221e1c"
                  stroke="#050507"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />
                <path d="M 197 274.5 C 192 273, 187 274, 184.5 277.5" fill="none" stroke="#595049" strokeWidth="1.15" strokeLinecap="round" opacity="0.54" />
                <line x1="183.5" y1="280.8" x2="192" y2="280.8" stroke="#050507" strokeWidth="1.05" />
                <line x1="184" y1="286.8" x2="192" y2="286.8" stroke="#050507" strokeWidth="1.05" />
                <line x1="185.5" y1="292.8" x2="193" y2="292.8" stroke="#050507" strokeWidth="1.05" />
              </g>
            </g>
          )}
        </g>
      </>
    );
  }
);
