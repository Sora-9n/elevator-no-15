import React from 'react';
import type { HairArchetype } from '../../types/game';

interface VisitorHairProps {
  hairType: HairArchetype;
}

/**
 * 背面長髪レイヤー（首・肩の後ろに落ちる髪の塊）
 */
export const VisitorBackHair: React.FC<VisitorHairProps> = React.memo(({ hairType }) => {
  return (
    <>
      {hairType === 'KEY_WOMAN_LONG' && (
        <g>
          {/* 背後に広がる柔らかな黒髪のベース塊 */}
          <path
            d="M 96 66 C 80 96, 73 152, 68 232 C 84 224, 96 198, 105 166 L 175 166 C 184 198, 196 224, 212 232 C 207 152, 200 96, 184 66 Z"
            fill="#09090c"
            stroke="#27272a"
            strokeWidth="1"
          />
          <path
            d="M 92 84 C 82 122, 78 168, 74 214 C 81 188, 88 148, 96 112 Z"
            fill="#23242b"
          />
          <path
            d="M 188 84 C 196 122, 200 168, 204 212 C 195 184, 190 145, 183 112 Z"
            fill="#1a1b20"
          />
        </g>
      )}

      {hairType === 'ANOMALY_WET_LONG' && (
        <path
          d="M 94 64 C 78 104, 72 175, 66 262 L 82 245 L 92 185 L 188 185 L 198 248 L 214 262 C 208 175, 202 104, 186 64 Z"
          fill="#050507"
          stroke="#18181b"
          strokeWidth="1"
        />
      )}

      {hairType === 'FEMALE_COAT_BOB' && (
        <path
          d="M 95 66 C 83 94, 81 132, 88 158 C 98 164, 182 164, 192 158 C 199 132, 197 94, 185 66 Z"
          fill="#0c0a09"
          stroke="#292524"
          strokeWidth="1"
        />
      )}

      {hairType === 'SHOULDER_LONG' && (
        <path
          d="M 96 68 C 85 98, 82 138, 80 176 L 98 168 L 106 146 L 174 146 L 182 168 L 200 176 C 198 138, 195 98, 184 68 Z"
          fill="#0c0c0f"
          stroke="#27272a"
          strokeWidth="1"
        />
      )}

      {hairType === 'HOODED_HUNCH' && (
        <path
          d="M 84 148 C 78 96, 98 34, 140 32 C 182 34, 202 96, 196 148 Z"
          fill="#141416"
          stroke="#3f3f46"
          strokeWidth="1.4"
        />
      )}
    </>
  );
});

/**
 * 訪問者ごとの有機的な髪型シルエット（ベジェ曲線による自然な毛束＋逆光リムライト）
 */
export const VisitorFrontHair: React.FC<VisitorHairProps> = React.memo(({ hairType }) => {
  return (
    <g>
      {hairType === 'KEY_WOMAN_LONG' && (
        <g>
          <path
            d="M 140 24 C 107 24, 93 48, 94 82 C 95 114, 91 146, 86 176 L 102 165 C 104 134, 105 98, 108 72 C 115 61, 124 55, 134 48 C 138 58, 144 63, 150 54 C 159 59, 166 66, 172 74 C 175 98, 176 134, 178 165 L 194 176 C 189 146, 185 114, 186 82 C 187 48, 173 24, 140 24 Z"
            fill="#09090c"
            stroke="#060609"
            strokeWidth="1"
          />
          <path
            d="M 108 42 C 122 30, 156 30, 170 42"
            fill="none"
            stroke="#64748b"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.62"
          />
          <path
            d="M 118 52 C 112 65, 111 78, 114 94 M 164 52 C 170 65, 170 78, 166 94"
            fill="none"
            stroke="#050507"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}

      {hairType === 'ANOMALY_WET_LONG' && (
        <g className="anomaly-wet-hair">
          <path
            d="M 140 25 C 106 25, 94 48, 96 86 L 104 148 L 111 92 L 118 76 L 125 98 L 131 62 L 140 84 L 148 58 L 156 96 L 162 72 L 169 94 L 176 148 L 184 86 C 186 48, 174 25, 140 25 Z"
            fill="#050507"
            stroke="#050507"
            strokeWidth="0.9"
          />
        </g>
      )}

      {hairType === 'FEMALE_COAT_BOB' && (
        <g>
          <path
            d="M 140 25 C 107 25, 94 48, 95 82 C 96 108, 102 128, 114 136 L 110 112 C 106 92, 106 72, 114 60 C 128 52, 152 54, 168 64 C 174 76, 174 96, 170 112 L 166 136 C 178 128, 184 108, 185 82 C 186 48, 173 25, 140 25 Z"
            fill="#100f0d"
            stroke="#060609"
            strokeWidth="1"
          />
          <path
            d="M 111 40 Q 140 29 169 41"
            fill="none"
            stroke="#57534e"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.52"
          />
          {/* 毛流れの柔らかい筋 */}
          <path
            d="M 103 74 C 101 94, 103 114, 108 128 M 177 74 C 179 94, 177 114, 172 128"
            fill="none"
            stroke="#1e1c19"
            strokeWidth="1"
            opacity="0.6"
          />
        </g>
      )}

      {hairType === 'SHOULDER_LONG' && (
        <g>
          <path
            d="M 140 25 C 107 25, 94 48, 95 82 C 96 112, 93 138, 88 158 L 104 152 C 106 124, 106 92, 110 68 C 122 58, 134 50, 140 44 C 146 50, 158 58, 170 68 C 174 92, 174 124, 176 152 L 192 158 C 187 138, 184 112, 185 82 C 186 48, 173 25, 140 25 Z"
            fill="#0f0f13"
            stroke="#060609"
            strokeWidth="1"
          />
          <path
            d="M 113 38 Q 140 29 167 38"
            fill="none"
            stroke="#52525b"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>
      )}

      {hairType === 'PARTED_NEAT' && (
        <g>
          {/* 七三分け・スーツ男性の柔らかな立体ヘア */}
          <path
            d="M 140 24 C 113 24, 96 42, 97 74 C 98 80, 102 82, 104 82 L 106 60 C 112 51, 121 48, 127 52 C 138 45, 156 46, 172 58 L 176 82 C 179 81, 182 78, 183 72 C 185 41, 169 24, 140 24 Z"
            fill="#101116"
            stroke="#060609"
            strokeWidth="1"
          />
          {/* 分け目から流れる自然な光沢（上部クラウンのみ） */}
          <path
            d="M 122 33 C 140 28, 158 31, 171 42"
            fill="none"
            stroke="#52525b"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M 106 44 C 112 38, 118 35, 123 34"
            fill="none"
            stroke="#3f3f46"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>
      )}

      {hairType === 'SLICKED_BACK' && (
        <g>
          <path
            d="M 140 24 C 111 24, 97 42, 98 76 C 100 79, 103 80, 105 78 L 106 54 C 116 42, 164 42, 174 54 L 175 78 C 177 80, 180 79, 182 76 C 183 42, 169 24, 140 24 Z"
            fill="#0f1014"
            stroke="#060609"
            strokeWidth="1"
          />
          <path
            d="M 118 32 C 120 37, 121 41, 122 44 M 132 29 C 133 35, 134 39, 134 42 M 146 29 C 146 35, 145 39, 145 42 M 160 32 C 159 37, 158 41, 157 44"
            stroke="#4b5563"
            strokeWidth="1.05"
            strokeLinecap="round"
            opacity="0.48"
          />
        </g>
      )}

      {hairType === 'HEAVY_BANGS' && (
        <g>
          {/* 非対称に流れる先細りの重め前髪（均等な丸波・雲スカラップを完全廃止） */}
          <path
            d="M 140 23 C 107 23, 94 43, 95 79 C 96 84, 101 86, 104 82 L 105 64 C 108 69, 110 73, 113 75 C 115 68, 117 61, 120 57 C 121 64, 124 71, 129 74 C 131 66, 134 59, 136 55 C 139 63, 144 70, 149 73 C 151 66, 152 60, 155 57 C 158 63, 162 69, 167 72 C 170 67, 172 62, 174 59 L 176 82 C 179 86, 184 84, 185 78 C 186 43, 173 23, 140 23 Z"
            fill="#0e0f14"
            stroke="#060609"
            strokeWidth="1"
          />
          {/* 天井灯を受ける上部クラウンのみの控えめな光沢 */}
          <path
            d="M 110 38 C 124 27, 155 27, 170 38"
            fill="none"
            stroke="#4b5563"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.48"
          />
          {/* 左から右へ流れる毛束の陰影 */}
          <path
            d="M 121 38 C 118 46, 117 55, 119 63 M 138 35 C 137 44, 136 52, 137 59 M 154 37 C 155 46, 156 54, 158 61"
            stroke="#1a1b22"
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>
      )}

      {(hairType === 'MESSY_SHORT' || hairType === 'HOODED_HUNCH') && (
        <g>
          {/* 非対称で先細りなショート毛束（王冠ギザ・均一スカラップを廃止し、額へ自然に溶け込ませる） */}
          <path
            d="M 140 22 C 123 22, 107 28, 99 41 C 94 50, 93 64, 96 79 C 98 84, 102 85, 105 81 L 106 60 C 109 64, 112 67, 116 68 C 117 61, 119 55, 123 51 C 125 57, 129 63, 134 65 C 136 58, 138 52, 141 49 C 145 55, 149 61, 155 63 C 157 57, 159 53, 162 51 C 165 56, 168 62, 173 65 L 176 81 C 179 85, 183 84, 184 78 C 187 62, 186 48, 179 38 C 170 27, 155 22, 140 22 Z"
            fill="#111217"
            stroke="#060609"
            strokeWidth="1"
          />
          {/* 天井灯を受ける上部クラウンの細い逆光ハイライト */}
          <path
            d="M 109 37 C 123 26, 154 26, 169 37"
            fill="none"
            stroke="#52525b"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.48"
          />
          <path
            d="M 118 45 C 122 38, 127 33, 134 31 M 138 44 C 142 37, 146 33, 152 31 M 156 46 C 160 40, 164 37, 168 37"
            fill="none"
            stroke="#24262f"
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.68"
          />
          {/* もみあげの細い陰影 */}
          <path
            d="M 102 68 L 103 83 M 178 68 L 177 83"
            stroke="#060609"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
});
