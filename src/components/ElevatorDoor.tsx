import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, Fan, FileText } from 'lucide-react';
import type { GameState, MovingCabinEvent, ScrapMemo, VisitorData } from '../types/game';
import { STORY_TEXTS } from '../data/storyTexts';
import { VisitorView } from './VisitorView';
import { PryingHand } from './PryingHand';

interface ElevatorDoorProps {
  doorOpenPercent: number; // 0 〜 100
  floor: number;
  gameState: GameState;
  currentVisitor: VisitorData | null;
  closeClicksRemaining: number;
  isHoldingOpen: boolean;
  movingEvent: MovingCabinEvent | null;
  isFanOn: boolean;
  isArrivingFlash: boolean;
  isKeyWomanAlertActive: boolean;
  currentFloorMemo?: ScrapMemo;
  onOpenMemo?: (memo: ScrapMemo) => void;
}

export const ElevatorDoor: React.FC<ElevatorDoorProps> = React.memo(({
  doorOpenPercent,
  floor,
  gameState,
  currentVisitor,
  closeClicksRemaining,
  isHoldingOpen,
  movingEvent,
  isFanOn,
  isArrivingFlash,
  isKeyWomanAlertActive,
  currentFloorMemo,
  onOpenMemo,
}) => {
  const slideOffsetPercent = Math.max(0, Math.min(100, doorOpenPercent)) * 0.92;

  const isPryingDoor =
    currentVisitor &&
    currentVisitor.requiredCloseClicks > 1 &&
    gameState === 'JUDGING' &&
    closeClicksRemaining > 0;

  const isIncrementalDoorMotion = gameState === 'JUDGING' || gameState === 'FINAL_DOOR';
  const doorTransformTransition = isIncrementalDoorMotion
    ? 'transform 65ms linear'
    : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)';

  const isMiasmaEvent = movingEvent?.type === 'MIASMA';
  const isMirrorGhostEvent = movingEvent?.type === 'MIRROR_GHOST';

  // 下降中イベントの緊迫度 (0.0 -> 1.0)
  const eventUrgency = movingEvent
    ? Math.max(0, Math.min(1, 1 - movingEvent.timeLeftMs / movingEvent.maxTimeMs))
    : 0;

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none">
      {/* エレベーター扉の外枠 */}
      <div
        className={`relative w-full h-full border-x-[6px] md:border-x-[12px] border-t-[6px] md:border-t-[8px] border-b-[8px] md:border-b-[12px] border-stone-900 shadow-[inset_0_0_50px_rgba(0,0,0,0.95)] overflow-hidden bg-black ${
          isPryingDoor
            ? 'door-prying-shake'
            : isFanOn
            ? 'fan-duct-vibration'
            : isMiasmaEvent && movingEvent?.status === 'ACTIVE'
            ? 'miasma-vision-warp'
            : ''
        }`}
      >
        {/* 奥のレイヤー：暗い廊下と訪問者ビジュアル */}
        <VisitorView
          visitor={currentVisitor}
          floor={floor}
          gameState={gameState}
          doorOpenPercent={doorOpenPercent}
          closeClicksRemaining={closeClicksRemaining}
          isHoldingOpen={isHoldingOpen}
        />

        {/* 上部の扉レール（戸当たり上枠・ボルト影） */}
        <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-b from-black via-stone-950 to-stone-900/90 border-b border-stone-800/80 z-30 pointer-events-none flex items-center justify-between px-4">
          <span className="w-1 h-1 rounded-full bg-stone-700/70 shadow-inner" />
          <span className="h-[2px] flex-1 mx-4 bg-black/90 rounded-full" />
          <span className="w-1 h-1 rounded-full bg-stone-700/70 shadow-inner" />
        </div>

        {/* 左右の戸枠内影（扉が重厚な鋼枠の奥に収まって見える立体陰影） */}
        <div className="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-black/80 to-transparent z-30 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-4 bg-gradient-to-l from-black/80 to-transparent z-30 pointer-events-none" />

        {/* 手前のレイヤー：左側の金属扉（GPU translate3dで描画） */}
        <div
          id="elevator-door-left"
          className={`absolute top-0 bottom-0 left-0 w-1/2 metal-door-surface border-r-[2px] z-20 overflow-visible shadow-[14px_0_35px_rgba(0,0,0,0.95)] ${
            isPryingDoor
              ? 'border-red-700 shadow-[14px_0_40px_rgba(185,28,28,0.65)]'
              : 'border-black'
          }`}
          style={{
            transform: `translate3d(-${slideOffsetPercent}%, 0, 0)`,
            willChange: 'transform',
            transition: doorTransformTransition,
          }}
        >
          {/* 縦方向の淡いヘアライン反射帯 */}
          <div className="absolute inset-y-0 left-[22%] w-[18%] bg-gradient-to-r from-transparent via-white/[0.032] to-transparent pointer-events-none" />
          {/* 左上：非常解錠穴（控えめな三角／丸キーホール） */}
          <div className="absolute top-[16%] left-[12%] w-4 h-4 rounded-full bg-stone-950 border border-stone-700/60 shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.05)] flex items-center justify-center pointer-events-none">
            <div className="w-1.5 h-1.5 bg-black border border-stone-600/40 rotate-45" />
          </div>
          {/* 外寄り中段：色褪せた小ステッカー（戸袋注意） */}
          <div className="absolute top-[42%] left-[10%] px-1.5 py-1 bg-stone-950/75 border border-amber-700/45 text-[8px] font-bold tracking-wider text-amber-500/65 opacity-45 pointer-events-none leading-none select-none">
            戸袋注意
          </div>
          {/* 下部：蹴込板（キックプレート）の暗帯と細線 */}
          <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-b from-black/35 via-stone-950/55 to-black/80 border-t border-stone-700/30 pointer-events-none" />
          {/* 戸先エッジの金属見切り＋黒ゴム製戸先パッキン */}
          <div className="absolute top-0 bottom-0 right-2.5 w-[2px] bg-gradient-to-b from-stone-800/40 via-stone-500/25 to-stone-900/50 pointer-events-none" />
          <div
            className={`absolute top-0 bottom-0 right-0 w-2.5 shadow-xl transition-colors ${
              isPryingDoor
                ? 'bg-red-900 shadow-[0_0_12px_rgba(220,38,38,0.85)]'
                : 'bg-[#090909] border-l border-stone-800/60'
            }`}
          />

          {/* ★ 扉をこじ開けようと右エッジ（合わせ目）に食い込む怪異の手 */}
          <AnimatePresence>
            {isPryingDoor && (
              <PryingHand
                side="left"
                closeClicksRemaining={closeClicksRemaining}
              />
            )}
          </AnimatePresence>
        </div>

        {/* 手前のレイヤー：右側の金属扉（GPU translate3dで描画） */}
        <div
          id="elevator-door-right"
          className={`absolute top-0 bottom-0 right-0 w-1/2 metal-door-surface border-l-[2px] z-20 overflow-visible shadow-[-14px_0_35px_rgba(0,0,0,0.95)] ${
            isPryingDoor
              ? 'border-red-700 shadow-[-14px_0_40px_rgba(185,28,28,0.65)]'
              : 'border-black'
          }`}
          style={{
            transform: `translate3d(${slideOffsetPercent}%, 0, 0)`,
            willChange: 'transform',
            transition: doorTransformTransition,
          }}
        >
          {/* 縦方向の淡いヘアライン反射帯 */}
          <div className="absolute inset-y-0 right-[26%] w-[16%] bg-gradient-to-r from-transparent via-white/[0.026] to-transparent pointer-events-none" />
          {/* 外寄り中段：色褪せた小ステッカー（挟まれ注意） */}
          <div className="absolute top-[42%] right-[10%] px-1.5 py-1 bg-stone-950/75 border border-stone-700/50 text-[8px] font-bold tracking-wider text-stone-400/70 opacity-45 pointer-events-none leading-none select-none">
            挟込注意
          </div>
          {/* 下部：蹴込板（キックプレート）の暗帯と細線 */}
          <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-b from-black/35 via-stone-950/55 to-black/80 border-t border-stone-700/30 pointer-events-none" />
          {/* 戸先エッジの金属見切り＋黒ゴム製戸先パッキン */}
          <div className="absolute top-0 bottom-0 left-2.5 w-[2px] bg-gradient-to-b from-stone-800/40 via-stone-500/20 to-stone-900/50 pointer-events-none" />
          <div
            className={`absolute top-0 bottom-0 left-0 w-2.5 shadow-xl transition-colors ${
              isPryingDoor
                ? 'bg-red-900 shadow-[0_0_12px_rgba(220,38,38,0.85)]'
                : 'bg-[#090909] border-r border-stone-800/60'
            }`}
          />

          {/* ★ 扉をこじ開けようと左エッジ（合わせ目）に食い込む怪異の手 */}
          <AnimatePresence>
            {isPryingDoor && (
              <PryingHand
                side="right"
                closeClicksRemaining={closeClicksRemaining}
              />
            )}
          </AnimatePresence>
        </div>

        {/* ============================================================
            ★ 演出A：ステンレス扉への「鏡面映り込み」＆ 2F→1F「非常ベル誘導トラップ（怪物表現なし）」
            ============================================================ */}
        <AnimatePresence>
          {isMirrorGhostEvent && movingEvent && (
            <motion.div
              key="mirror-ghost-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 z-24 pointer-events-none overflow-hidden flex items-center justify-center"
            >
              {movingEvent.isKeyWomanTrial ? (
                /* ------------------------------------------------------------
                   ★ 2F→1F 非常ベル誘導トラップ：怪物ビジュアル（目・口・触手・血）を一切描画せず、
                      薄い鏡面の人影・静電気ノイズ・管理室システム警報＆カウントダウンのみで誤認を誘う
                   ------------------------------------------------------------ */
                <>
                  {movingEvent.status === 'ACTIVE' && (
                    <div className="absolute inset-0 cabin-red-black-flicker mix-blend-multiply" />
                  )}

                  {/* 薄暗いステンレス扉に映る二人の人間シルエット（主人公と震える元検閲官） */}
                  <motion.div
                    animate={
                      movingEvent.status === 'RESOLVED' && movingEvent.timeLeftMs <= 0
                        ? { opacity: 0.35 }
                        : movingEvent.status === 'RESOLVED'
                        ? { scale: 0.75, opacity: 0 }
                        : { opacity: [0.68, 0.85, 0.72] }
                    }
                    transition={{ duration: 0.9, repeat: movingEvent.status === 'ACTIVE' ? Infinity : 0 }}
                    className="relative w-full h-full flex items-end justify-center"
                    style={{ mixBlendMode: 'screen', willChange: 'transform, opacity' }}
                  >
                    <svg viewBox="0 0 360 440" className="w-full h-full">
                      <defs>
                        <linearGradient id="mirrorMetalStreakTrial" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="rgba(255,255,255,0.02)" />
                          <stop offset="48%" stopColor="rgba(255,255,255,0.1)" />
                          <stop offset="50%" stopColor="rgba(0,0,0,0.85)" />
                          <stop offset="52%" stopColor="rgba(255,255,255,0.1)" />
                          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
                        </linearGradient>
                      </defs>

                      {/* プレイヤー自身の背面シルエット */}
                      <g opacity="0.65">
                        <path
                          d="M 78 440 L 92 336 C 100 314, 118 308, 134 302 L 136 286 L 164 286 L 166 302 C 182 308, 200 314, 208 336 L 222 440 Z"
                          fill="#09090b"
                          stroke="rgba(168,162,158,0.22)"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M 150 228 C 126 228, 115 248, 118 274 C 120 288, 128 298, 150 300 C 172 298, 180 288, 182 274 C 185 248, 174 228, 150 228 Z"
                          fill="#0c0a09"
                          stroke="rgba(168,162,158,0.24)"
                          strokeWidth="1.5"
                        />
                      </g>

                      {/* 後方に立ち尽くす2F女性（普通の制服姿の影・ホラー要素なし） */}
                      <g opacity="0.58" transform="translate(226, 260)">
                        <path
                          d="M -48 180 L -36 74 C -28 54, -15 48, -9 42 L -8 24 L 8 24 L 9 42 C 15 48, 28 54, 36 74 L 48 180 Z"
                          fill="#0c0e12"
                          stroke="rgba(203,213,225,0.24)"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M 0 -30 C -20 -30, -30 -14, -29 12 L -31 44 L -20 34 L -18 12 C -12 18, 12 18, 18 12 L 20 34 L 31 44 L 29 12 C 30 -14, 20 -30, 0 -30 Z"
                          fill="#090a0d"
                        />
                        <ellipse
                          cx="0"
                          cy="-2"
                          rx="19"
                          ry="25"
                          fill="#12141a"
                          stroke="rgba(203,213,225,0.26)"
                          strokeWidth="1.2"
                        />
                      </g>

                      {/* 監視映像・鏡面の静電気走査ノイズ線 */}
                      {movingEvent.status === 'ACTIVE' && (
                        <g opacity={0.18 + eventUrgency * 0.28}>
                          <line x1="0" y1="88" x2="360" y2="88" stroke="rgba(248,113,113,0.45)" strokeWidth="1.5" />
                          <line x1="0" y1="164" x2="360" y2="164" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                          <line x1="0" y1="242" x2="360" y2="242" stroke="rgba(248,113,113,0.35)" strokeWidth="2" />
                          <line x1="0" y1="336" x2="360" y2="336" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                        </g>
                      )}

                      <rect x="0" y="0" width="360" height="440" fill="url(#mirrorMetalStreakTrial)" />
                    </svg>
                  </motion.div>

                  {/* 管理室の冷徹なシステムカウントダウン警報（非常ベル処分誘導バナー） */}
                  {movingEvent.status === 'ACTIVE' && (
                    <div
                      id="keywoman-trial-warning-banner"
                      className="absolute top-3 inset-x-3 z-30 flex justify-center pointer-events-none"
                    >
                      <div className="bg-red-950/95 border border-red-600 text-red-100 px-3 py-2 rounded-xs shadow-lg max-w-sm w-full font-mincho text-center">
                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-amber-300 border-b border-red-900/80 pb-1 mb-1">
                          <span>緊急処分命令</span>
                          <span className="font-seven-seg text-xs text-red-300">
                            {(movingEvent.timeLeftMs / 1000).toFixed(1)}s
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs font-extrabold leading-snug">
                          対象が擬態を解きつつある。直ちに非常ベルで処分を実行しろ
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 外周の赤黒い警告ビネット */}
                  {movingEvent.status === 'ACTIVE' && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 45%, transparent ${Math.max(
                          24,
                          52 - eventUrgency * 22
                        )}%, rgba(127, 29, 29, 0.52) 82%, rgba(0, 0, 0, 0.92) 100%)`,
                      }}
                    />
                  )}
                </>
              ) : (
                /* ------------------------------------------------------------
                   通常の「鏡面の怪異（5F〜3F）」：背後の赤目怪異・裂けた笑み・黒手を描画
                   ------------------------------------------------------------ */
                <>
                  <div className="absolute inset-0 cabin-red-black-flicker mix-blend-multiply" />

                  <motion.div
                    animate={
                      movingEvent.status === 'FAILED'
                        ? { scale: 2.35, y: 30, opacity: 1 }
                        : movingEvent.status === 'RESOLVED'
                        ? { scale: 0.7, opacity: 0 }
                        : {
                            scale: 1.0 + eventUrgency * 0.38,
                            y: [0, -3, 2, 0],
                            opacity: 0.78 + eventUrgency * 0.2,
                          }
                    }
                    transition={
                      movingEvent.status === 'FAILED'
                        ? { duration: 0.22, ease: 'easeIn' }
                        : { duration: 0.35 }
                    }
                    className="relative w-full h-full flex items-end justify-center"
                    style={{
                      mixBlendMode: 'screen',
                      willChange: 'transform, opacity',
                    }}
                  >
                    <svg viewBox="0 0 360 440" className="w-full h-full">
                      <defs>
                        <radialGradient id="mirrorGhostAura" cx="50%" cy="42%" r="52%">
                          <stop offset="0%" stopColor="rgba(185, 28, 28, 0.55)" />
                          <stop offset="60%" stopColor="rgba(30, 10, 15, 0.35)" />
                          <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
                        </radialGradient>
                        <linearGradient id="mirrorMetalStreak" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="rgba(255,255,255,0.02)" />
                          <stop offset="48%" stopColor="rgba(255,255,255,0.12)" />
                          <stop offset="50%" stopColor="rgba(0,0,0,0.85)" />
                          <stop offset="52%" stopColor="rgba(255,255,255,0.12)" />
                          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
                        </linearGradient>
                      </defs>

                      <ellipse cx="195" cy="185" rx="145" ry="165" fill="url(#mirrorGhostAura)" />

                      {/* プレイヤー自身の背面シルエット */}
                      <g opacity="0.72">
                        <path
                          d="M 88 440 L 102 336 C 110 314, 128 308, 144 302 L 146 286 L 174 286 L 176 302 C 192 308, 210 314, 218 336 L 232 440 Z"
                          fill="#09090b"
                          stroke="rgba(168,162,158,0.22)"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M 160 228 C 136 228, 125 248, 128 274 C 130 288, 138 298, 160 300 C 182 298, 190 288, 192 274 C 195 248, 184 228, 160 228 Z"
                          fill="#0c0a09"
                          stroke="rgba(168,162,158,0.24)"
                          strokeWidth="1.5"
                        />
                      </g>

                      {/* プレイヤーの右肩越し（背後）に不気味に覗き込む怪異 */}
                      <g transform="translate(212, 168) rotate(-14)">
                        {/* 胴体シルエット（薄い輪郭のみ浮かび上がる） */}
                        <path
                          d="M -88 260 L -64 68 C -50 42, -26 34, -15 24 L -13 -4 L 13 -4 L 15 24 C 26 34, 50 42, 64 68 L 88 260 Z"
                          fill="#08080a"
                          stroke="rgba(153, 27, 27, 0.28)"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M -11 0 L -4 34 M 11 0 L 4 34 M -32 36 Q 0 46 32 36"
                          fill="none"
                          stroke="rgba(127, 29, 29, 0.55)"
                          strokeWidth="1.3"
                        />
                        {/* 濡れて張り付く長髪の背面 */}
                        <path
                          d="M 0 -78 C -36 -78, -52 -52, -50 -8 C -51 20, -56 46, -54 70 L -41 44 L -37 -10 L 37 -10 L 41 44 L 54 70 C 56 46, 51 20, 50 -8 C 52 -52, 36 -78, 0 -78 Z"
                          fill="#040406"
                        />
                        {/* 頭部シルエット */}
                        <path
                          d="M 0 -70 C -30 -70, -44 -48, -42 -20 C -40 -4, -34 12, -24 25 C -14 35, -6 39, 0 40 C 6 39, 14 35, 24 25 C 34 12, 40 -4, 42 -20 C 44 -48, 30 -70, 0 -70 Z"
                          fill="#0e0c0f"
                          stroke="rgba(185, 28, 28, 0.34)"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M 0 -70 C 4 -42, 2 -14, 0 40 C 8 39, 16 35, 24 25 C 34 12, 40 -4, 42 -20 C 44 -48, 30 -70, 0 -70 Z"
                          fill="#060507"
                        />
                        {/* 有機的で不揃いな濡れ前髪（直線ジグザグを廃止） */}
                        <path
                          d="M -42 -30 C -40 -55, -24 -71, 0 -71 C 24 -71, 40 -55, 42 -30 L 36 -18 C 33 -34, 28 -44, 24 -28 C 20 -12, 16 -38, 12 -42 C 8 -20, 4 -30, 1 -16 C -2 -34, -8 -44, -12 -24 C -16 -38, -22 -42, -27 -20 C -30 -38, -36 -36, -42 -30 Z"
                          fill="#040406"
                        />

                        {/* 深く窪んだ眼窩と小さな赤黒い眼光 */}
                        <ellipse cx="-20" cy="-21" rx="13" ry="8" fill="#000000" opacity="0.95" />
                        <circle cx="-19.5" cy="-21" r="2.6" fill="#991b1b" />
                        <circle cx="-19.8" cy="-21.4" r="0.9" fill="#fca5a5" opacity="0.85" />

                        <ellipse cx="20" cy="-22" rx="13" ry="8" fill="#000000" opacity="0.95" />
                        <circle cx="19.5" cy="-22" r="2.6" fill="#991b1b" />
                        <circle cx="19.2" cy="-22.4" r="0.9" fill="#fca5a5" opacity="0.85" />

                        {/* 鼻梁のわずかな影 */}
                        <path d="M 0 -16 L -1.5 -2 M 0 -16 L 1.5 -2" stroke="#030304" strokeWidth="2.2" opacity="0.7" />

                        {/* 裂けた暗黒の口腔（赤い線縁取りや三角ギザ歯を廃止し、不揃いの鈍い細歯） */}
                        <path
                          d="M -25 10 C -18 14, -8 12, 0 11 C 9 10, 18 13, 27 8 C 24 22, 14 31, 0 32 C -14 31, -23 23, -25 10 Z"
                          fill="#020203"
                        />
                        <path
                          d="M -28 8 C -26 9.5, -24 11, -22 12 M 29 6 C 27 7.5, 25 9, 23 10"
                          stroke="#450a0a"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                        />
                        <g fill="#9ca3af" opacity="0.72">
                          <rect x="-18" y="13" width="2.4" height="5.2" rx="0.6" />
                          <rect x="-14.2" y="13" width="2.8" height="4.2" rx="0.6" />
                          <rect x="-10" y="12.5" width="2.3" height="6.0" rx="0.6" />
                          <rect x="-5.8" y="12" width="2.9" height="4.6" rx="0.6" />
                          <rect x="-1.2" y="11.8" width="2.7" height="5.6" rx="0.6" />
                          <rect x="3.2" y="11.8" width="2.4" height="4.4" rx="0.6" />
                          <rect x="7.4" y="12" width="2.8" height="6.1" rx="0.6" />
                          <rect x="12" y="12" width="2.4" height="4.8" rx="0.6" />
                          <rect x="16.2" y="11.4" width="2.2" height="5.2" rx="0.6" />
                          <rect x="-12" y="24.5" width="2.4" height="3.8" rx="0.6" opacity="0.7" />
                          <rect x="-5" y="25.5" width="2.5" height="4.2" rx="0.6" opacity="0.75" />
                          <rect x="1.5" y="25.2" width="2.6" height="3.6" rx="0.6" opacity="0.7" />
                          <rect x="8.5" y="24.4" width="2.3" height="4.0" rx="0.6" opacity="0.68" />
                        </g>
                      </g>

                      {/* 鏡面の左右端からじわりと伸びる細く節張った黒い指影 */}
                      <g opacity={0.55 + eventUrgency * 0.35} fill="#040405" stroke="rgba(127, 29, 29, 0.38)" strokeWidth="0.9">
                        <path
                          d={`M 0 184 Q ${30 + eventUrgency * 22} 194 ${58 + eventUrgency * 38} 206 C ${64 + eventUrgency * 38} 209 ${62 + eventUrgency * 38} 215 ${55 + eventUrgency * 38} 213 Q ${28 + eventUrgency * 22} 206 0 200 Z`}
                        />
                        <path
                          d={`M 0 214 Q ${38 + eventUrgency * 26} 222 ${72 + eventUrgency * 42} 231 C ${78 + eventUrgency * 42} 234 ${76 + eventUrgency * 42} 240 ${68 + eventUrgency * 42} 238 Q ${34 + eventUrgency * 26} 234 0 229 Z`}
                        />
                        <path
                          d={`M 0 245 Q ${28 + eventUrgency * 20} 252 ${52 + eventUrgency * 34} 260 C ${57 + eventUrgency * 34} 263 ${55 + eventUrgency * 34} 268 ${49 + eventUrgency * 34} 266 Q ${26 + eventUrgency * 20} 262 0 258 Z`}
                        />
                        <path
                          d={`M 360 182 Q ${330 - eventUrgency * 22} 192 ${302 - eventUrgency * 38} 204 C ${296 - eventUrgency * 38} 207 ${298 - eventUrgency * 38} 213 ${305 - eventUrgency * 38} 211 Q ${332 - eventUrgency * 22} 204 360 198 Z`}
                        />
                        <path
                          d={`M 360 212 Q ${322 - eventUrgency * 26} 220 ${288 - eventUrgency * 42} 229 C ${282 - eventUrgency * 42} 232 ${284 - eventUrgency * 42} 238 ${292 - eventUrgency * 42} 236 Q ${326 - eventUrgency * 26} 232 360 227 Z`}
                        />
                      </g>

                      <rect x="0" y="0" width="360" height="440" fill="url(#mirrorMetalStreak)" />
                    </svg>
                  </motion.div>

                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 50% 45%, transparent ${Math.max(
                        18,
                        48 - eventUrgency * 28
                      )}%, rgba(127, 29, 29, 0.65) 75%, rgba(0, 0, 0, 0.96) 100%)`,
                    }}
                  />
                </>
              )}

              {/* ★ 緊急照射（RESOLVEDかつ時間残存＝非常ベル押下時のみ）の天井防衛レーザー閃光エフェクト */}
              <AnimatePresence>
                {movingEvent.status === 'RESOLVED' &&
                  (!movingEvent.isKeyWomanTrial || movingEvent.timeLeftMs > 0) && (
                    <motion.div
                      key="uv-laser-purge"
                      initial={{ opacity: 1 }}
                      animate={{ opacity: [1, 0.9, 1, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.75, ease: 'easeOut' }}
                      className="absolute inset-0 z-30 pointer-events-none overflow-hidden"
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 25%, rgba(224, 242, 254, 0.85) 0%, rgba(56, 189, 248, 0.45) 45%, rgba(2, 6, 23, 0) 90%)',
                          mixBlendMode: 'screen',
                        }}
                      />

                      <svg viewBox="0 0 360 440" className="w-full h-full">
                        <defs>
                          <linearGradient id="purgeLaserBeam" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                            <stop offset="35%" stopColor="#38bdf8" stopOpacity="0.95" />
                            <stop offset="85%" stopColor="#0284c7" stopOpacity="0.7" />
                            <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
                          </linearGradient>
                        </defs>

                        <line x1="60" y1="0" x2="230" y2="440" stroke="url(#purgeLaserBeam)" strokeWidth="6" />
                        <line x1="60" y1="0" x2="230" y2="440" stroke="#ffffff" strokeWidth="2" />

                        <line x1="180" y1="0" x2="210" y2="440" stroke="url(#purgeLaserBeam)" strokeWidth="10" />
                        <line x1="180" y1="0" x2="210" y2="440" stroke="#ffffff" strokeWidth="3.5" />

                        <line x1="300" y1="0" x2="170" y2="440" stroke="url(#purgeLaserBeam)" strokeWidth="7" />
                        <line x1="300" y1="0" x2="170" y2="440" stroke="#ffffff" strokeWidth="2.5" />

                        <line x1="240" y1="0" x2="250" y2="440" stroke="url(#purgeLaserBeam)" strokeWidth="5" />

                        <motion.line
                          x1="0"
                          y1="0"
                          x2="360"
                          y2="0"
                          stroke="#7dd3fc"
                          strokeWidth="4"
                          style={{ willChange: 'transform' }}
                          initial={{ y: 10 }}
                          animate={{ y: 420 }}
                          transition={{ duration: 0.45, ease: 'linear' }}
                        />
                      </svg>
                    </motion.div>
                  )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================================
            ★ 演出B：車内下部から立ち込める「紫〜黒緑色の瘴気（MIASMA）」と急速換気吸引
            ============================================================ */}
        <AnimatePresence>
          {isMiasmaEvent && movingEvent && (
            <motion.div
              key="miasma-fog-overlay"
              style={{ willChange: 'transform, opacity' }}
              initial={{ opacity: 0, y: 120 }}
              animate={
                movingEvent.status === 'RESOLVED'
                  ? {
                      opacity: 0,
                      y: -480,
                      scaleX: 0.48,
                      scaleY: 1.45,
                    }
                  : {
                      opacity: 0.92,
                      y: 0,
                      scaleX: 1,
                      scaleY: 1,
                    }
              }
              exit={{ opacity: 0, y: -320 }}
              transition={
                movingEvent.status === 'RESOLVED'
                  ? { duration: 0.95, ease: 'easeIn' }
                  : { duration: 0.55, ease: 'easeOut' }
              }
              className="absolute inset-0 z-24 pointer-events-none overflow-hidden"
            >
              {/* 下部から湧き上がる紫〜黒緑色の毒霧グラデーション */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(0deg, rgba(15, 25, 15, 0.96) 0%, rgba(59, 7, 100, 0.78) 42%, rgba(20, 83, 45, 0.58) 76%, rgba(88, 28, 135, 0.35) 100%)',
                }}
              />

              {/* うごめく瘴気のモヤ塊（radial-gradientの自然フェード＋GPU transformのみ） */}
              <motion.div
                animate={{
                  x: [-18, 18, -12, 0],
                  y: [10, -25, 5, -15],
                  scale: [1, 1.12, 1.05, 1],
                }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-12 inset-x-[-15%] h-[85%] rounded-full"
                style={{
                  willChange: 'transform',
                  background:
                    'radial-gradient(ellipse at 50% 65%, rgba(107, 33, 168, 0.75) 0%, rgba(22, 101, 52, 0.65) 48%, transparent 80%)',
                }}
              />
              <motion.div
                animate={{
                  x: [22, -22, 14, 0],
                  y: [0, -35, -10, 0],
                }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-0 inset-x-[-10%] h-[70%] rounded-full"
                style={{
                  willChange: 'transform',
                  background:
                    'radial-gradient(ellipse at 45% 70%, rgba(20, 83, 45, 0.8) 0%, rgba(76, 29, 149, 0.65) 55%, transparent 85%)',
                }}
              />

              {/* 心音と同期して脈打つ紫黒色の毒ビネット */}
              <div
                className="absolute inset-0 border-[10px] border-purple-950/80 shadow-[inset_0_0_80px_rgba(88,28,135,0.9)]"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 急速換気（FAN）稼働中の天井ダクト吸引エフェクト（3秒間） */}
        <AnimatePresence>
          {isFanOn && (
            <motion.div
              key="rapid-fan-airflow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-25 pointer-events-none overflow-hidden"
            >
              {/* 上部排気ダクトへ吸い込まれる気流ライン */}
              <div className="absolute top-4 inset-x-0 flex justify-center">
                <div className="bg-stone-950/92 border border-emerald-700/70 text-emerald-300/90 px-3 py-1 rounded-[2px] text-[11px] font-mincho font-bold flex items-center gap-1.5 shadow-md">
                  <Fan className="w-3.5 h-3.5 text-emerald-400/90 animate-spin" style={{ animationDuration: '0.6s' }} />
                  <span>急速換気稼働中（強制排気）</span>
                </div>
              </div>
              {[18, 34, 50, 66, 82].map((leftPct, i) => (
                <motion.div
                  key={leftPct}
                  initial={{ y: 380, opacity: 0 }}
                  animate={{ y: -60, opacity: [0, 0.65, 0] }}
                  transition={{
                    duration: 0.45,
                    repeat: Infinity,
                    delay: i * 0.08,
                    ease: 'linear',
                  }}
                  style={{ left: `${leftPct}%`, willChange: 'transform, opacity' }}
                  className="absolute w-0.5 h-28 bg-gradient-to-t from-transparent via-emerald-200/50 to-white/80"
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* こじ開け発生時 または 2F管理室緊急警報時の車内非常警告光 */}
        <AnimatePresence>
          {(isPryingDoor || isKeyWomanAlertActive) && (
            <motion.div
              key="emergency-door-alert-layer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 z-25 pointer-events-none flex flex-col items-center justify-start p-2.5 md:p-3"
            >
              <div className="absolute inset-0 bg-red-950/45 door-emergency-light mix-blend-multiply" />
              {isKeyWomanAlertActive && (
                <div className="relative z-30 bg-red-950/95 border border-red-600 text-red-100 px-3 py-1.5 md:px-3.5 md:py-2 rounded-xs shadow-lg max-w-md w-full text-center font-mincho">
                  <div className="text-[10px] md:text-[11px] font-black text-amber-300 tracking-widest mb-0.5">
                    {STORY_TEXTS.controlRoom.floor2DoorAlertTitle}
                  </div>
                  <div className="text-[11px] md:text-xs font-extrabold leading-snug">
                    {STORY_TEXTS.controlRoom.floor2DoorAlert}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* PREPARE（15F・10F・5F チェックポイント）時の業務指示書プレート */}
        {gameState === 'PREPARE' && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-2.5 p-2.5 sm:p-4 overflow-y-auto overscroll-contain pointer-events-none">
            <div className="aged-paper border-2 border-stone-800 px-3.5 py-2.5 sm:px-5 sm:py-4 rounded-none shadow-[0_15px_50px_rgba(0,0,0,0.98)] max-w-md w-full font-mincho text-stone-900 relative shrink-0 pointer-events-auto">
              <div className="flex items-center justify-between border-b-2 border-stone-800 pb-1.5 sm:pb-2 mb-2">
                <div className="flex items-center gap-1.5 text-stone-950 font-extrabold text-xs tracking-wider">
                  <ClipboardCheck className="w-4 h-4 text-red-900 shrink-0" />
                  <span>{floor}階 検問待機所　管理室通達</span>
                </div>
                <span className="border border-red-800 text-red-800 text-[10px] font-extrabold px-1.5 py-0.2 rotate-[-4deg] shrink-0">
                  絶対服従
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-stone-900 leading-relaxed font-bold">
                {floor === 15
                  ? '保安通達（3通）をすべて確認しろ。確認完了後、操作盤の「検問開始（応答）」を押して15階の検問を開始しろ。'
                  : floor === 10
                  ? '管理室より規程改定の追加通達（2通）を下達した。未読通達を確認し、「検問開始（応答）」を押して10階の検問を開始しろ。'
                  : '管理室より低層階の追加通達（1通）を下達した。未読通達を確認し、「検問開始（応答）」を押して5階の検問を開始しろ。'}
              </p>
            </div>

            {/* 15F待機所のみ：足元に落ちている紙片（1周目：業務日誌の切れ端 ／ 2周目以降：血塗られた走り書き） */}
            {floor === 15 && currentFloorMemo && onOpenMemo && (
              <motion.button
                id="prepare-scrap-memo-btn"
                key={currentFloorMemo.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.38 }}
                onClick={() => onOpenMemo(currentFloorMemo)}
                className={`border px-3 py-2 max-w-md w-full text-left pointer-events-auto cursor-pointer hover:brightness-105 transition-colors ${
                  currentFloorMemo.variant === 'BLOODY'
                    ? 'bloody-scrap-paper border-red-900/90 shadow-lg'
                    : 'aged-paper border-stone-700 shadow-lg'
                }`}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <span
                    className={`flex items-center gap-1.5 text-[11px] leading-snug font-mincho font-black ${
                      currentFloorMemo.variant === 'BLOODY'
                        ? 'text-red-950'
                        : 'text-stone-950'
                    }`}
                  >
                    <FileText
                      className={`w-3.5 h-3.5 shrink-0 ${
                        currentFloorMemo.variant === 'BLOODY'
                          ? 'text-red-900'
                          : 'text-stone-700'
                      }`}
                    />
                    <span className="leading-snug">{currentFloorMemo.prepareBannerLabel}</span>
                  </span>
                  <span
                    className={`shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-[1px] ${
                      currentFloorMemo.variant === 'BLOODY'
                        ? 'bg-red-900 text-red-100'
                        : 'bg-stone-800 text-amber-200'
                    }`}
                  >
                    確認
                  </span>
                </div>
              </motion.button>
            )}
          </div>
        )}

        {/* 到着ベル後に一瞬だけ金属扉に浮かび上がる階数表示演出 */}
        <AnimatePresence>
          {(gameState === 'ARRIVING' || gameState === 'FINAL_DOOR') && isArrivingFlash && (
            <motion.div
              key={`arriving-floor-${floor}`}
              style={{ willChange: 'transform, opacity' }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="absolute inset-0 z-25 pointer-events-none flex flex-col items-center justify-center select-none"
            >
              {/* 背後の暗赤・琥珀色のバックライト暈し（radial-gradientで軽量表現） */}
              <div
                className="absolute w-72 h-72 rounded-full"
                style={{
                  background:
                    floor <= 0
                      ? 'radial-gradient(circle, rgba(148,163,184,0.35) 0%, rgba(148,163,184,0.08) 40%, rgba(0,0,0,0) 70%)'
                      : currentVisitor?.category === 'ANOMALY' ||
                        (currentVisitor?.requiredCloseClicks ?? 1) > 1
                      ? 'radial-gradient(circle, rgba(220,38,38,0.42) 0%, rgba(220,38,38,0.1) 40%, rgba(0,0,0,0) 70%)'
                      : 'radial-gradient(circle, rgba(245,158,11,0.36) 0%, rgba(245,158,11,0.08) 40%, rgba(0,0,0,0) 70%)',
                }}
              />
              <div className="relative flex flex-col items-center">
                <span className="text-[11px] sm:text-xs font-mincho font-bold tracking-[0.4em] text-stone-400/90 mb-1">
                  {floor <= 0 ? '― 封鎖区域突破 ―' : '― 到着階層 ―'}
                </span>
                <span
                  className={`font-seven-seg text-6xl sm:text-7xl font-black tracking-widest ${
                    floor <= 0
                      ? 'text-slate-200'
                      : currentVisitor?.category === 'ANOMALY' ||
                        (currentVisitor?.requiredCloseClicks ?? 1) > 1
                      ? 'text-red-500'
                      : 'text-amber-400'
                  }`}
                  style={{
                    textShadow:
                      floor <= 0
                        ? '0 0 18px rgba(148,163,184,0.65)'
                        : currentVisitor?.category === 'ANOMALY' ||
                          (currentVisitor?.requiredCloseClicks ?? 1) > 1
                        ? '0 0 22px rgba(239,68,68,0.75)'
                        : '0 0 20px rgba(245,158,11,0.65)',
                  }}
                >
                  {floor <= 0 ? 'B1F' : `${String(floor).padStart(2, '0')}F`}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 足元の敷居（シル：溝付き金属レール） */}
        <div className="absolute bottom-0 inset-x-0 h-3 elevator-sill-track border-t border-stone-600/45 z-25 pointer-events-none" />
      </div>
    </div>
  );
});
