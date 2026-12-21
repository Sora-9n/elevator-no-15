import React, { useMemo } from 'react';

export const NormalEndingBackdrop = React.memo(() => {
  const mirrorLayers = useMemo(
    () =>
      [0, 1, 2, 3, 4, 5].map((depth) => {
        const scale = Math.pow(0.72, depth);
        const w = 380 * scale;
        const h = 470 * scale;
        const x = 200 - w / 2;
        const y = 245 - h / 2;
        const nextScale = Math.pow(0.72, depth + 1);
        const nw = 380 * nextScale;
        const nh = 470 * nextScale;
        const nx = 200 - nw / 2;
        const ny = 245 - nh / 2;
        return { depth, scale, w, h, x, y, nw, nh, nx, ny };
      }),
    []
  );

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#060605]">
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="none"
        className="w-full h-full pointer-events-none"
      >
        <defs>
          <radialGradient id="infiniteMirrorAbyss" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="55%" stopColor="#0c0b09" />
            <stop offset="100%" stopColor="#1c1917" />
          </radialGradient>
        </defs>

        {/* 背景ベース */}
        <rect x="0" y="0" width="400" height="500" fill="url(#infiniteMirrorAbyss)" />

        {/* 入れ子状に奥へ無限に続くエレベーターの箱（合わせ鏡構造 6段階） */}
        {mirrorLayers.map(({ depth, scale, w, h, x, y, nw, nh, nx, ny }) => (
          <g key={depth} opacity={Math.max(0.18, 1 - depth * 0.14)}>
            <line x1={x} y1={y} x2={nx} y2={ny} stroke="#44403c" strokeWidth="1.5" />
            <line x1={x + w} y1={y} x2={nx + nw} y2={ny} stroke="#44403c" strokeWidth="1.5" />
            <line x1={x} y1={y + h} x2={nx} y2={ny + nh} stroke="#292524" strokeWidth="1.5" />
            <line x1={x + w} y1={y + h} x2={nx + nw} y2={ny + nh} stroke="#292524" strokeWidth="1.5" />

            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              fill="none"
              stroke="#57534e"
              strokeWidth={Math.max(1, 3.5 * scale)}
            />

            <rect
              x={200 - 48 * scale}
              y={y + 8 * scale}
              width={96 * scale}
              height={5 * scale}
              rx={2 * scale}
              fill="#fde68a"
              opacity={0.55}
            />

            <rect
              x={200 - 24 * scale}
              y={y + 20 * scale}
              width={48 * scale}
              height={16 * scale}
              fill="#09090b"
              stroke="#78350f"
              strokeWidth={scale}
            />
            <text
              x="200"
              y={y + 32 * scale}
              textAnchor="middle"
              fill={depth % 2 === 0 ? '#f59e0b' : '#ef4444'}
              fontSize={11 * scale}
              fontWeight="bold"
              fontFamily="monospace"
            >
              15F
            </text>

            <rect
              x={x + 6 * scale}
              y={y + h * 0.25}
              width={18 * scale}
              height={h * 0.42}
              fill="#292524"
              stroke="#57534e"
              strokeWidth={0.8 * scale}
            />
            <rect
              x={x + w - 24 * scale}
              y={y + h * 0.25}
              width={18 * scale}
              height={h * 0.42}
              fill="#1c1917"
              stroke="#57534e"
              strokeWidth={0.8 * scale}
            />
            <line
              x1="200"
              y1={y + 42 * scale}
              x2="200"
              y2={y + h}
              stroke="#1c1917"
              strokeWidth={Math.max(0.8, 1.8 * scale)}
              opacity="0.55"
            />
            <circle cx={x + w - 15 * scale} cy={y + h * 0.35} r={2.4 * scale} fill="#a16207" />
            <circle cx={x + w - 15 * scale} cy={y + h * 0.52} r={2.4 * scale} fill="#991b1b" />
          </g>
        ))}

        {/* 最深部にぽつんと立ち尽くす「自分自身（作業員）」の版画調シルエット */}
        <g opacity="0.88">
          <path
            d="M 176 292 L 181 253 L 194 247 L 195 240 L 205 240 L 206 247 L 219 253 L 224 292 Z"
            fill="#070708"
            stroke="#57534e"
            strokeWidth="1"
          />
          <path
            d="M 190 226 C 190 218, 210 218, 210 226 C 211 235, 207 242, 200 243 C 193 242, 189 235, 190 226 Z"
            fill="#09090b"
            stroke="#57534e"
            strokeWidth="1"
          />
          <circle cx="196.5" cy="231" r="1.1" fill="#b45309" opacity="0.8" />
          <circle cx="203.5" cy="231" r="1.1" fill="#b45309" opacity="0.8" />
        </g>
      </svg>

      <div className="absolute top-6 inset-x-0 flex flex-col items-center pointer-events-none select-none">
        <div className="bg-stone-950/90 border border-amber-600/60 text-amber-400/90 px-3 py-1 text-xs font-mincho font-bold tracking-widest shadow-[0_0_20px_rgba(0,0,0,0.9)]">
          第十五號昇降機 ― 同一規格ケージ接続
        </div>
      </div>
    </div>
  );
});

export const TrueEndingStaticScene = React.memo(() => {
  const shutterSlats = useMemo(() => [0, 1, 2, 3, 4], []);
  const stars = useMemo(
    () => [
      { cx: 122, cy: 132, r: 0.9, o: 0.55 },
      { cx: 154, cy: 118, r: 1.1, o: 0.7 },
      { cx: 184, cy: 142, r: 0.8, o: 0.5 },
      { cx: 215, cy: 120, r: 1.0, o: 0.65 },
      { cx: 248, cy: 135, r: 0.9, o: 0.55 },
      { cx: 274, cy: 124, r: 0.8, o: 0.45 },
      { cx: 138, cy: 158, r: 0.7, o: 0.4 },
      { cx: 262, cy: 162, r: 0.8, o: 0.45 },
    ],
    []
  );

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="none"
      className="w-full h-full pointer-events-none"
    >
      <defs>
        <linearGradient id="nightSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#020617" />
          <stop offset="55%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>

        <linearGradient id="loadingWallLeft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#09090b" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>

        <linearGradient id="loadingWallRight" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#09090b" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>

        <linearGradient id="nightRoadGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="40%" stopColor="#1c1917" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>

        <radialGradient id="streetLampLeftGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(253, 224, 71, 0.72)" />
          <stop offset="35%" stopColor="rgba(245, 158, 11, 0.28)" />
          <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
        </radialGradient>

        <radialGradient id="streetLampRightGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(203, 213, 225, 0.45)" />
          <stop offset="40%" stopColor="rgba(148, 163, 184, 0.14)" />
          <stop offset="100%" stopColor="rgba(148, 163, 184, 0)" />
        </radialGradient>

        <linearGradient id="moonWindRay" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="rgba(148, 163, 184, 0.22)" />
          <stop offset="65%" stopColor="rgba(30, 41, 59, 0.12)" />
          <stop offset="100%" stopColor="rgba(9, 9, 11, 0)" />
        </linearGradient>
      </defs>

      {/* 地下搬入口のコンクリート壁面と低い天井 */}
      <polygon points="0,0 85,48 85,360 0,500" fill="url(#loadingWallLeft)" />
      <polygon points="400,0 315,48 315,360 400,500" fill="url(#loadingWallRight)" />
      <polygon points="0,0 400,0 315,48 85,48" fill="#18181b" />

      {/* 左右コンクリート柱の警告ストライプ・配管 */}
      <rect x="64" y="48" width="21" height="312" fill="#27272a" stroke="#09090b" strokeWidth="1.5" />
      <rect x="315" y="48" width="21" height="312" fill="#27272a" stroke="#09090b" strokeWidth="1.5" />
      <line x1="28" y1="0" x2="28" y2="490" stroke="#292524" strokeWidth="6" />
      <line x1="372" y1="0" x2="372" y2="490" stroke="#292524" strokeWidth="6" />

      {/* 開口部（シャッターの先に広がる夜の街と空） */}
      <rect
        x="85"
        y="48"
        width="230"
        height="312"
        fill="url(#nightSkyGrad)"
        stroke="#3f3f46"
        strokeWidth="3"
      />

      {/* 夜空の星と淡い雲影 */}
      {stars.map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#e2e8f0" opacity={s.o} />
      ))}
      <ellipse cx="155" cy="148" rx="48" ry="10" fill="#1e293b" opacity="0.55" />
      <ellipse cx="245" cy="134" rx="52" ry="11" fill="#0f172a" opacity="0.65" />

      {/* 遠景のビル群・電柱・電線シルエット */}
      <path
        d="M 85 268 L 85 186 L 116 186 L 116 205 L 146 205 L 146 175 L 178 175 L 178 216 L 216 216 L 216 190 L 254 190 L 254 210 L 288 210 L 288 182 L 315 182 L 315 268 Z"
        fill="#090d16"
        stroke="#1e293b"
        strokeWidth="0.8"
      />
      {/* 遠景マンションのぽつりとした窓明かり */}
      <rect x="156" y="190" width="4" height="5" fill="#fde68a" opacity="0.55" />
      <rect x="226" y="204" width="4" height="5" fill="#cbd5e1" opacity="0.4" />
      <rect x="262" y="222" width="4" height="4" fill="#fde68a" opacity="0.4" />
      {/* 電線 */}
      <path d="M 85 170 Q 200 198 315 166" fill="none" stroke="#1e293b" strokeWidth="1" />
      <path d="M 85 182 Q 200 212 315 178" fill="none" stroke="#0f172a" strokeWidth="0.9" />

      {/* 搬入口先の夜間アスファルト道路 */}
      <polygon points="85,268 315,268 395,500 5,500" fill="url(#nightRoadGrad)" />
      {/* 道路の薄い白線・路肩線 */}
      <polygon points="196,272 204,272 214,495 186,495" fill="#334155" opacity="0.42" />
      <line x1="92" y1="268" x2="35" y2="500" stroke="#475569" strokeWidth="1.5" opacity="0.45" />
      <line x1="308" y1="268" x2="365" y2="500" stroke="#475569" strokeWidth="1.5" opacity="0.45" />

      {/* 左手前街灯（暖色ナトリウム灯）＋路面反射 */}
      <line x1="128" y1="292" x2="128" y2="196" stroke="#334155" strokeWidth="3" />
      <line x1="128" y1="196" x2="146" y2="196" stroke="#475569" strokeWidth="2.5" />
      <ellipse cx="145" cy="198" rx="5.5" ry="2.8" fill="#fef08a" />
      <circle cx="145" cy="202" r="56" fill="url(#streetLampLeftGlow)" />
      <ellipse cx="142" cy="312" rx="46" ry="14" fill="rgba(245, 158, 11, 0.16)" />

      {/* 右奥街灯（寒色水銀灯）＋路面反射 */}
      <line x1="274" y1="278" x2="274" y2="212" stroke="#334155" strokeWidth="2.4" />
      <line x1="274" y1="212" x2="260" y2="212" stroke="#475569" strokeWidth="2" />
      <ellipse cx="261" cy="214" rx="4.5" ry="2.2" fill="#e2e8f0" />
      <circle cx="261" cy="218" r="46" fill="url(#streetLampRightGlow)" />
      <ellipse cx="256" cy="292" rx="34" ry="10" fill="rgba(148, 163, 184, 0.14)" />

      {/* 半開きで上方に巻き上げられた鋼鉄製スラット・シャッター（地下搬入口らしさ） */}
      <rect x="85" y="48" width="230" height="58" fill="#27272a" stroke="#09090b" strokeWidth="2" />
      {shutterSlats.map((s) => (
        <line
          key={s}
          x1="86"
          y1={56 + s * 11}
          x2="314"
          y2={56 + s * 11}
          stroke="#18181b"
          strokeWidth="2"
        />
      ))}
      <rect x="85" y="102" width="230" height="6" fill="#3f3f46" stroke="#09090b" strokeWidth="1.5" />

      {/* 頭上の「搬入口 / EXIT」消えかけの誘導灯サイン */}
      <rect
        x="156"
        y="24"
        width="88"
        height="16"
        rx="2"
        fill="#0a2e23"
        stroke="#4d7c6b"
        strokeWidth="1.1"
      />
      <text x="200" y="35" textAnchor="middle" fill="#a7c4b8" fontSize="8" fontWeight="bold">
        B1F 搬入口 EXIT
      </text>

      {/* 手前の地下搬入口スロープと敷居の段差影 */}
      <polygon points="0,500 85,360 315,360 400,500" fill="rgba(12, 10, 9, 0.55)" />
      <line x1="85" y1="360" x2="315" y2="360" stroke="#44403c" strokeWidth="2" />

      {/* 夜気と月光の淡い流入ビーム */}
      <polygon
        points="92,108 308,108 380,500 20,500"
        fill="url(#moonWindRay)"
        style={{ mixBlendMode: 'screen' }}
      />
    </svg>
  );
});

export const CorridorBackdrop = React.memo<{ floor: number }>(({ floor }) => (
  <>
    {/* 天井蛍光灯からの淡い拡散光と暗がりへの減衰 */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          'radial-gradient(ellipse at 50% 10%, rgba(162, 174, 146, 0.14) 0%, rgba(20, 23, 19, 0.72) 48%, rgba(4, 5, 4, 0.98) 92%)',
      }}
    />

    {/* 旧式集合住宅／業務ビルの暗い廊下建築パース */}
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <defs>
        <linearGradient id="corridorFarWall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#171916" />
          <stop offset="52%" stopColor="#0f110f" />
          <stop offset="100%" stopColor="#070807" />
        </linearGradient>
        <linearGradient id="corridorSideWallL" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#090a09" />
          <stop offset="100%" stopColor="#141613" />
        </linearGradient>
        <linearGradient id="corridorSideWallR" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#080908" />
          <stop offset="100%" stopColor="#121411" />
        </linearGradient>
        <linearGradient id="corridorFloorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0b0c0a" />
          <stop offset="45%" stopColor="#111310" />
          <stop offset="100%" stopColor="#050605" />
        </linearGradient>
        <radialGradient id="floorLampSheen" cx="50%" cy="28%" r="48%">
          <stop offset="0%" stopColor="rgba(182, 192, 164, 0.08)" />
          <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
        </radialGradient>
      </defs>

      {/* 天井スラブ */}
      <polygon points="0,0 400,0 322,62 78,62" fill="#0d0e0c" />
      <line x1="0" y1="0" x2="78" y2="62" stroke="#1e211c" strokeWidth="1.2" opacity="0.6" />
      <line x1="400" y1="0" x2="322" y2="62" stroke="#1e211c" strokeWidth="1.2" opacity="0.6" />

      {/* 左右の側壁 */}
      <polygon points="0,0 78,62 78,392 0,500" fill="url(#corridorSideWallL)" />
      <polygon points="400,0 322,62 322,392 400,500" fill="url(#corridorSideWallR)" />

      {/* 奥の廊下壁面 */}
      <rect x="78" y="62" width="244" height="330" fill="url(#corridorFarWall)" />

      {/* 縦のコンクリート打継ぎ目地 */}
      <line x1="138" y1="62" x2="138" y2="392" stroke="#080908" strokeWidth="1.1" opacity="0.6" />
      <line x1="262" y1="62" x2="262" y2="392" stroke="#080908" strokeWidth="1.1" opacity="0.6" />

      {/* 腰壁ライン（団地・旧式ビルの塗装切替）と下部暗部 */}
      <rect x="78" y="274" width="244" height="118" fill="#0a0b09" opacity="0.55" />
      <line x1="78" y1="274" x2="322" y2="274" stroke="#222520" strokeWidth="1.3" opacity="0.65" />
      <polygon points="0,312 78,274 78,392 0,500" fill="#060706" opacity="0.48" />
      <polygon points="400,312 322,274 322,392 400,500" fill="#060706" opacity="0.52" />
      <line x1="0" y1="312" x2="78" y2="274" stroke="#1f221d" strokeWidth="1" opacity="0.55" />
      <line x1="400" y1="312" x2="322" y2="274" stroke="#1f221d" strokeWidth="1" opacity="0.55" />

      {/* 巾木（ベースボード） */}
      <rect x="78" y="382" width="244" height="10" fill="#050605" />
      <line x1="78" y1="382" x2="322" y2="382" stroke="#222520" strokeWidth="0.9" opacity="0.5" />

      {/* 右奥壁の暗い防火戸／配管扉シルエット（左右非対称のリアリティ） */}
      <g opacity="0.72">
        <rect x="272" y="168" width="40" height="214" fill="#0b0c0b" stroke="#1d201c" strokeWidth="1" />
        <rect x="276" y="174" width="32" height="202" fill="#090a09" stroke="#151714" strokeWidth="0.8" />
        <circle cx="282" cy="284" r="1.8" fill="#2a2d28" />
      </g>

      {/* 左側壁の消火栓ボックス風の凹みシルエット */}
      <g opacity="0.58">
        <polygon points="22,202 58,196 58,298 22,312" fill="#0c0e0c" stroke="#1e211c" strokeWidth="1" />
        <line x1="40" y1="199" x2="40" y2="305" stroke="#151714" strokeWidth="0.9" />
      </g>

      {/* 奥の床（Pタイル目地と微かな蛍光灯反射） */}
      <polygon points="0,500 78,392 322,392 400,500" fill="url(#corridorFloorGrad)" />
      <polygon points="0,500 78,392 322,392 400,500" fill="url(#floorLampSheen)" />
      <line x1="138" y1="392" x2="96" y2="500" stroke="#1a1d19" strokeWidth="0.9" opacity="0.4" />
      <line x1="200" y1="392" x2="200" y2="500" stroke="#1a1d19" strokeWidth="0.9" opacity="0.35" />
      <line x1="262" y1="392" x2="304" y2="500" stroke="#1a1d19" strokeWidth="0.9" opacity="0.4" />
      <line x1="42" y1="442" x2="358" y2="442" stroke="#181b17" strokeWidth="0.8" opacity="0.35" />

      {/* 天井の埋め込み蛍光灯器具（反射板ケース＋薄い汚れ影） */}
      <ellipse cx="200" cy="40" rx="108" ry="18" fill="rgba(164, 178, 148, 0.08)" />
      <polygon points="122,22 278,22 268,36 132,36" fill="#171916" stroke="#2c302a" strokeWidth="1" />
      <rect x="134" y="30" width="132" height="5" rx="1" fill="#0d0f0d" />
      <rect
        x="138"
        y="31"
        width="124"
        height="3.5"
        rx="1"
        fill="#d7dbc2"
        opacity="0.72"
        className="fluorescent-light"
      />
      <line x1="168" y1="30" x2="168" y2="35" stroke="#1c1f1a" strokeWidth="1.2" opacity="0.6" />
      <line x1="232" y1="30" x2="232" y2="35" stroke="#1c1f1a" strokeWidth="1.2" opacity="0.6" />
    </svg>

    {/* 壁付けのフロア表示プレート（浮遊テキストを廃止し、建物備付のサインに変更） */}
    <div className="absolute inset-x-10 top-12 bottom-10 flex flex-col items-center justify-between pointer-events-none">
      <div className="mt-2 flex flex-col items-center select-none">
        <div className="px-2.5 py-0.5 bg-[#0e100d]/85 border border-stone-700/45 shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
          <span className="font-seven-seg text-sm text-stone-400/75 tracking-[0.22em]">
            {floor <= 0 ? 'B1F' : `${String(floor).padStart(2, '0')}F`}
          </span>
        </div>
        {floor === 12 && (
          <div className="mt-2 bg-stone-950/90 border border-amber-700/55 text-amber-300/85 text-[10px] font-mincho font-bold px-2 py-0.5 tracking-wider rotate-[-1.5deg] whitespace-nowrap shadow">
            12F 全面改装工事中（立入禁止）
          </div>
        )}
      </div>
      <div className="w-full h-14 bg-gradient-to-t from-black via-stone-950/75 to-transparent" />
    </div>
  </>
));
