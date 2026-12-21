import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { VisitorAppearance, VisitorData, GameState } from '../types/game';
import {
  resolveClothingPalette,
  resolveGarmentArchetype,
  resolveHairArchetype,
  resolveHasGlasses,
  resolvePoseArchetype,
} from './visitor/palettes';
import {
  CorridorBackdrop,
  NormalEndingBackdrop,
  TrueEndingStaticScene,
} from './visitor/Backdrops';
import { VisitorBackHair, VisitorFrontHair } from './visitor/VisitorHair';
import { VisitorGarment } from './visitor/VisitorGarment';
import { VisitorFace } from './visitor/VisitorFace';
import { VisitorHeadgear } from './visitor/VisitorHeadgear';

interface VisitorViewProps {
  visitor: VisitorData | null;
  floor: number;
  gameState: GameState;
  doorOpenPercent: number;
  closeClicksRemaining?: number;
  isHoldingOpen?: boolean;
}

interface VisitorIllustrationProps {
  visitorId: string;
  appearance: VisitorAppearance;
  isKeyWoman: boolean;
  isOvertAnomaly: boolean;
  enableBlink: boolean;
  enableHeadSway: boolean;
  gazeOffsetX: number;
  gazeOffsetY: number;
}

/**
 * ハイコントラスト・キアロスクーロ（版画・逆光シルエット調）訪問者ベクターイラスト
 * - 重いSVG filter（feGaussianBlur等）やCSS drop-shadowを一切排除
 * - 顔内部の鼻筋・頬骨・シワ・厚い唇を廃止し、廊下の天井灯による逆光シルエット（#0c0c0e〜#141418）＋暗がりから覗く目元のみで表現
 * - 訪問者ごとに異なる髪型・眼鏡・服装の徹底描き込みと、胸ポケット付近に安全ピンで直接留めた名札
 */
const VisitorIllustrationSvg = React.memo<VisitorIllustrationProps>(
  ({
    visitorId,
    appearance,
    isKeyWoman,
    isOvertAnomaly,
    enableBlink,
    enableHeadSway,
    gazeOffsetX,
    gazeOffsetY,
  }) => {
    const palette = useMemo(
      () => resolveClothingPalette(appearance.clothingColor, isKeyWoman),
      [appearance.clothingColor, isKeyWoman]
    );

    const hairType = useMemo(
      () => resolveHairArchetype(visitorId, appearance, isKeyWoman),
      [visitorId, appearance, isKeyWoman]
    );

    const garmentType = useMemo(
      () => resolveGarmentArchetype(visitorId, appearance, isKeyWoman),
      [visitorId, appearance, isKeyWoman]
    );

    const hasGlasses = useMemo(
      () => resolveHasGlasses(visitorId, appearance),
      [visitorId, appearance]
    );

    const pose = useMemo(
      () => resolvePoseArchetype(appearance),
      [appearance]
    );

    const isRedCoat = garmentType === 'RED_TRENCH_COAT';
    const isBlueGuardOrCoat =
      garmentType === 'SECURITY_UNIFORM' ||
      appearance.clothingColor.toLowerCase() === '#1d4ed8';

    const bodyTransform = useMemo(() => {
      switch (appearance.silhouetteType) {
        case 'BROAD':
          return 'translate(-12, 6) scale(1.08, 0.98)';
        case 'HUNCHED':
          return 'translate(4, 24) rotate(4 140 240) scale(1.03, 0.93)';
        case 'TALL_DISTORTED':
          return 'translate(8, -22) scale(0.94, 1.09)';
        default:
          return undefined;
      }
    }, [appearance.silhouetteType]);

    const headTransform = useMemo(() => {
      const tilt = appearance.headTiltDeg ?? 0;
      const crouchY = appearance.silhouetteType === 'HUNCHED' ? 8 : 0;
      return `translate(0, ${crouchY}) rotate(${tilt} 140 120)`;
    }, [appearance.headTiltDeg, appearance.silhouetteType]);

    // 逆光シルエット用の顔・首トーン（顔全体が暗い影 #0c0c0e〜#141418 に沈み、輪郭縁のみ微かな逆光ハイライト）
    const faceSilhouetteBase = isKeyWoman ? '#131318' : '#101014';
    const faceSilhouetteDeep = '#09090c';
    const faceRimLight = isKeyWoman ? '#64748b' : '#3f3f46';

    const safeId = useMemo(
      () => visitorId.replace(/[^a-zA-Z0-9_-]/g, ''),
      [visitorId]
    );
    const bodyGroupId = `visitor-body-${safeId}`;
    const showChromaticGhost = appearance.glitchLevel === 'HEAVY';

    return (
      <svg
        viewBox="0 0 280 390"
        className="w-full h-full overflow-visible select-none"
      >
        <defs>
          {/* 2F「鍵となる彼女」背後の淡い月光オーラ（ブラーなしの軽量グラデーション） */}
          <radialGradient id={`keyWomanBacklight-${safeId}`} cx="50%" cy="34%" r="52%">
            <stop offset="0%" stopColor="rgba(226, 232, 240, 0.28)" />
            <stop offset="55%" stopColor="rgba(148, 163, 184, 0.09)" />
            <stop offset="100%" stopColor="rgba(9, 9, 11, 0)" />
          </radialGradient>

          {/* 怪異出現時の不穏な赤黒い背面ビネット */}
          <radialGradient id={`anomalyBacklight-${safeId}`} cx="50%" cy="32%" r="50%">
            <stop offset="0%" stopColor="rgba(185, 28, 28, 0.26)" />
            <stop offset="60%" stopColor="rgba(69, 10, 10, 0.08)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>

          {/* 胴体の滑らかな斜め立体グラデーション（中央線での縦割れを完全解消） */}
          <linearGradient id={`torsoGrad-${safeId}`} x1="68" y1="148" x2="214" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.light} />
            <stop offset="28%" stopColor={palette.mid} />
            <stop offset="58%" stopColor={palette.base} />
            <stop offset="84%" stopColor={palette.shadow} />
            <stop offset="100%" stopColor={palette.deep} />
          </linearGradient>

          {/* 左腕の円筒グラデーション（廊下光を受ける外縁→内側の影） */}
          <linearGradient id={`leftArmGrad-${safeId}`} x1="36" y1="200" x2="82" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.light} />
            <stop offset="32%" stopColor={palette.mid} />
            <stop offset="72%" stopColor={palette.base} />
            <stop offset="100%" stopColor={palette.shadow} />
          </linearGradient>

          {/* 右腕の暗部円筒グラデーション（内側濃陰→中央暗部→外縁微光） */}
          <linearGradient id={`rightArmGrad-${safeId}`} x1="198" y1="200" x2="244" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.deep} />
            <stop offset="42%" stopColor={palette.shadow} />
            <stop offset="84%" stopColor={palette.base} />
            <stop offset="100%" stopColor={palette.mid} />
          </linearGradient>

          {/* 逆光顔の滑らかな立体放射グラデーション */}
          <radialGradient id={`faceGrad-${safeId}`} cx="36%" cy="34%" r="72%">
            <stop offset="0%" stopColor={isKeyWoman ? '#22242d' : '#1b1c22'} />
            <stop offset="48%" stopColor={faceSilhouetteBase} />
            <stop offset="86%" stopColor={faceSilhouetteDeep} />
            <stop offset="100%" stopColor="#060609" />
          </radialGradient>

          {/* 全訪問者共通：廊下の天井灯から下へ減衰するライティング（軽量グラデーション） */}
          <linearGradient id={`corridorTopLightGrad-${safeId}`} x1="0" y1="142" x2="0" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(206, 214, 194, 0.11)" />
            <stop offset="28%" stopColor="rgba(130, 142, 128, 0.03)" />
            <stop offset="68%" stopColor="rgba(8, 10, 9, 0.25)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0.48)" />
          </linearGradient>

          {/* 全訪問者共通：頭部シルエットの天井灯リム＆顎下落ち影 */}
          <linearGradient id={`corridorFaceLightGrad-${safeId}`} x1="0" y1="32" x2="0" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(226, 232, 224, 0.16)" />
            <stop offset="42%" stopColor="rgba(15, 17, 20, 0.02)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0.50)" />
          </linearGradient>

          {/* 全訪問者共通：名札カードの薄暗い廊下光に合わせた紙質・ラミネート調 */}
          <linearGradient id={`nameTagCardGrad-${safeId}`} x1="170" y1="204" x2="200" y2="225" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ccc8be" />
            <stop offset="55%" stopColor="#b0aaa0" />
            <stop offset="100%" stopColor="#928c82" />
          </linearGradient>

          {/* 段ボール正面・側面グラデーション（低彩度の湿ったクラフト段ボール調） */}
          <linearGradient id={`boxFrontGrad-${safeId}`} x1="0" y1="0" x2="0" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6e5237" />
            <stop offset="52%" stopColor="#563f2a" />
            <stop offset="100%" stopColor="#352618" />
          </linearGradient>
          <linearGradient id={`boxTopGrad-${safeId}`} x1="0" y1="0" x2="108" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#846546" />
            <stop offset="100%" stopColor="#543e29" />
          </linearGradient>

          {/* クラフト紙袋グラデーション（買い物帰り住人用） */}
          <linearGradient id={`paperBagFrontGrad-${safeId}`} x1="0" y1="240" x2="0" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6c5d49" />
            <stop offset="55%" stopColor="#524535" />
            <stop offset="100%" stopColor="#332b21" />
          </linearGradient>

          {/* 怪異の眼光用：小面積の軽量発光ハロー（feGaussianBlur不使用） */}
          <radialGradient id={`redEyeHaloGrad-${safeId}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(239, 68, 68, 0.85)" />
            <stop offset="45%" stopColor="rgba(185, 28, 28, 0.35)" />
            <stop offset="100%" stopColor="rgba(127, 29, 29, 0)" />
          </radialGradient>

          {/* HEAVY怪異・誤乗確定後専用：軽量色ずれ用チャネル分離マトリクス（ブラー不使用） */}
          {showChromaticGhost && (
            <>
              <filter id={`chromaRedFilter-${safeId}`} colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="1.9 0.4 0.2 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                />
              </filter>
              <filter id={`chromaCyanFilter-${safeId}`} colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0  0.3 1.5 0.5 0 0  0.3 0.5 1.8 0 0  0 0 0 1 0"
                />
              </filter>
            </>
          )}
        </defs>

        {/* 背面オーラ（2Fの彼女 または 異常個体） */}
        {isKeyWoman && (
          <ellipse cx="140" cy="148" rx="115" ry="145" fill={`url(#keyWomanBacklight-${safeId})`} />
        )}
        {(appearance.glitchLevel === 'HEAVY' ||
          appearance.eyeStyle === 'GLOWING_RED') && (
          <ellipse cx="140" cy="145" rx="118" ry="150" fill={`url(#anomalyBacklight-${safeId})`} />
        )}

        {/* 本体シルエット（<use> による色ずれゴーストが参照） */}
        <g id={bodyGroupId} transform={bodyTransform}>
          {/* 0. 背面長髪レイヤー */}
          <VisitorBackHair hairType={hairType} />

          {/* 1〜3. 傘・首・胴体・分離した腕・服装・名札・ポーズ別手元/荷物 */}
          <VisitorGarment
            appearance={appearance}
            garmentType={garmentType}
            pose={pose}
            isRedCoat={isRedCoat}
            isKeyWoman={isKeyWoman}
            isOvertAnomaly={isOvertAnomaly}
            gradPrefix={safeId}
            palette={palette}
            faceSilhouetteBase={faceSilhouetteBase}
            faceSilhouetteDeep={faceSilhouetteDeep}
            faceRimLight={faceRimLight}
          />

          {/* 4. 頭部：逆光シルエット・目元・眼鏡・口元・前髪・帽子 */}
          <g transform={headTransform}>
            <g className={enableHeadSway ? 'visitor-head-sway' : undefined}>
              <VisitorFace
                appearance={appearance}
                isKeyWoman={isKeyWoman}
                hasGlasses={hasGlasses}
                gradPrefix={safeId}
                faceSilhouetteBase={faceSilhouetteBase}
                faceSilhouetteDeep={faceSilhouetteDeep}
                faceRimLight={faceRimLight}
                enableBlink={enableBlink}
                gazeOffsetX={gazeOffsetX}
                gazeOffsetY={gazeOffsetY}
                isOvertAnomaly={isOvertAnomaly}
              />

              {!appearance.hasCap && <VisitorFrontHair hairType={hairType} />}

              {appearance.hasCap && (
                <VisitorHeadgear
                  isRedCoat={isRedCoat}
                  isBlueGuardOrCoat={isBlueGuardOrCoat}
                  palette={palette}
                />
              )}
            </g>
          </g>
        </g>

        {/* HEAVY怪異・誤乗確定後専用：本物の軽量RGB色ずれゴースト（<use>重ね描画） */}
        {showChromaticGhost && (
          <>
            <use
              href={`#${bodyGroupId}`}
              className="chromatic-ghost-red"
              filter={`url(#chromaRedFilter-${safeId})`}
              style={{ mixBlendMode: 'screen' }}
              pointerEvents="none"
            />
            <use
              href={`#${bodyGroupId}`}
              className="chromatic-ghost-cyan"
              filter={`url(#chromaCyanFilter-${safeId})`}
              style={{ mixBlendMode: 'screen' }}
              pointerEvents="none"
            />
          </>
        )}
      </svg>
    );
  }
);

export const VisitorView: React.FC<VisitorViewProps> = React.memo(({
  visitor,
  floor,
  gameState,
  doorOpenPercent,
  closeClicksRemaining: _closeClicksRemaining,
  isHoldingOpen = false,
}) => {
  const showVisitor =
    visitor &&
    (gameState === 'ARRIVING' || gameState === 'JUDGING' || gameState === 'EVENT_RESULT') &&
    doorOpenPercent > 2;

  // 扉を初期隙間（12%）から広げて「覗き込んでいる」度合い (0.0 〜 1.0)
  const peekRatio = Math.max(0, Math.min(1, (doorOpenPercent - 12) / 60));

  // 検閲公平性ガード：異形演出は「最初から異形のANOMALY」または「誤乗確定後のEVENT_RESULT」のみに限定
  const isOvertAnomaly = visitor?.category === 'ANOMALY';
  const isPostJudgmentReveal = Boolean(
    visitor && gameState === 'EVENT_RESULT' && visitor.isThreat && doorOpenPercent >= 90
  );
  // NORMAL / RUDE_RESIDENT / RULE_VIOLATOR（擬態型）は判定中に100%同一の挙動・呼吸・まばたき・視線追従を行う
  const isHumanLikeBehavior = !isOvertAnomaly && !isPostJudgmentReveal;

  // 誤乗確定後の正体露出（ARRIVING / JUDGING 中は絶対に発火しない）
  const effectiveAppearance = useMemo<VisitorAppearance | undefined>(() => {
    if (!visitor) return undefined;
    if (!isPostJudgmentReveal) return visitor.appearance;
    const base = visitor.appearance;
    return {
      ...base,
      eyeStyle:
        base.eyeStyle === 'NORMAL' || base.eyeStyle === 'DEAD_DARK'
          ? 'HOLLOW'
          : base.eyeStyle,
      mouthStyle:
        base.mouthStyle === 'NEUTRAL' ||
        base.mouthStyle === 'SMILE' ||
        base.mouthStyle === 'SMIRK'
          ? 'JAGGED_GRIN'
          : base.mouthStyle,
      glitchLevel: 'HEAVY',
    };
  }, [visitor, isPostJudgmentReveal]);

  const gazeOffsetX = isHumanLikeBehavior ? Number(((1 - peekRatio) * 0.85).toFixed(2)) : 0;
  const gazeOffsetY = isHumanLikeBehavior
    ? Number(((1 - peekRatio) * -0.45 + (isHoldingOpen ? 0.3 : 0)).toFixed(2))
    : 0;

  // こじ開け怪異が扉を開くにつれてじわじわ近づいてくる比率 (0.0 〜 1.0)
  const isPryingVisitor = Boolean(visitor && visitor.requiredCloseClicks > 1);
  const pryApproachRatio = Math.max(0, Math.min(1, (doorOpenPercent - 12) / 88));

  const visitorScale = isPostJudgmentReveal
    ? 1.36
    : isPryingVisitor
    ? 1.0 + pryApproachRatio * 0.22
    : 1.0 + peekRatio * 0.05;
  const visitorTranslateY = isPryingVisitor
    ? 8 * pryApproachRatio
    : isHoldingOpen
    ? -3 * peekRatio
    : 0;

  const glitchClass =
    effectiveAppearance?.glitchLevel === 'HEAVY'
      ? 'glitch-heavy cctv-chromatic-heavy'
      : effectiveAppearance?.glitchLevel === 'SUBTLE'
      ? 'glitch-subtle cctv-chromatic-subtle'
      : '';

  const isNormalEndingView =
    floor >= 1 && (gameState === 'FINAL_DOOR' || gameState === 'CLEAR');
  const isTrueEndingView =
    floor <= 0 && (gameState === 'FINAL_DOOR' || gameState === 'CLEAR');

  return (
    <div className="relative w-full h-full bg-[#040504] overflow-hidden flex items-center justify-center">
      {isNormalEndingView ? (
        <NormalEndingBackdrop />
      ) : isTrueEndingView ? (
        /* ★ 最終フロア演出②：B1F 地下搬入口・深夜の外（冷たい夜気と遠方の街灯） */
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#040711]">
          <TrueEndingStaticScene />
          {/* 搬入口シャッターが開くにつれて差し込む、夜の冷気と遠方街灯のほのかな残照 */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-150 will-change-[opacity]"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(148,163,184,0.16) 0%, rgba(245,158,11,0.09) 46%, rgba(15,23,42,0.18) 80%, transparent 100%)',
              opacity: Math.max(0.15, (doorOpenPercent / 100) * 0.72),
            }}
          />
        </div>
      ) : (
        <CorridorBackdrop floor={floor} />
      )}

      {/* 2. 訪問者シルエット＆パーツ描画（GPU transformのみで拡縮・移動、SVG本体はメモ化） */}
      {!isNormalEndingView && !isTrueEndingView && showVisitor && visitor && effectiveAppearance && (
        <div
          key={`${visitor.id}-${floor}`}
          style={{
            transform: `translate3d(0, ${visitorTranslateY}px, 0) scale(${visitorScale})`,
            willChange: 'transform',
            transition: isPryingVisitor ? 'transform 65ms linear' : 'transform 160ms ease-out',
          }}
          className={`relative z-10 flex flex-col items-center justify-end h-[90%] w-[85%] max-w-[330px] md:w-[72%] md:max-w-[600px] pointer-events-none ${glitchClass}`}
        >
          {/* 人間・擬態型は静かな呼吸、ANOMALY・誤乗確定後は異様な静止＋微痙攣 */}
          {isHumanLikeBehavior ? (
            <motion.div
              style={{ willChange: 'transform' }}
              animate={{ y: [0, -2.5, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full flex items-end justify-center"
            >
              <VisitorIllustrationSvg
                visitorId={visitor.id}
                appearance={effectiveAppearance}
                isKeyWoman={Boolean(visitor.isKeyWoman)}
                isOvertAnomaly={false}
                enableBlink={true}
                enableHeadSway={true}
                gazeOffsetX={gazeOffsetX}
                gazeOffsetY={gazeOffsetY}
              />
            </motion.div>
          ) : (
            <div className="w-full h-full flex items-end justify-center anomaly-micro-twitch">
              <VisitorIllustrationSvg
                visitorId={visitor.id}
                appearance={effectiveAppearance}
                isKeyWoman={Boolean(visitor.isKeyWoman)}
                isOvertAnomaly={isOvertAnomaly}
                enableBlink={false}
                enableHeadSway={false}
                gazeOffsetX={0}
                gazeOffsetY={0}
              />
            </div>
          )}
        </div>
      )}

      {/* 2.5. 静的な監視カメラ・フィルム粒子ノイズ（全訪問者共通・負荷ほぼゼロ） */}
      <div className="absolute inset-0 z-[14] cctv-film-grain pointer-events-none" />

      {/* 3. 隙間覗き込みの周辺減光（ビネット） */}
      <div
        className="absolute inset-0 z-15 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, transparent 35%, rgba(0, 0, 0, 0.72) 92%)',
          transform: 'translateZ(0)',
        }}
      />
    </div>
  );
});
