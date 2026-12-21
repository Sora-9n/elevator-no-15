import React from 'react';
import { motion } from 'framer-motion';
import { Fan, BellRing, Play } from 'lucide-react';
import type { ActivePassenger, GameState, MovingCabinEvent } from '../types/game';
import { STORY_TEXTS } from '../data/storyTexts';

interface ControlPanelProps {
  gameState: GameState;
  unreadNoticeCount: number;
  doorOpenPercent: number;
  isHoldingOpen: boolean;
  isKeyWomanAlertActive: boolean;
  onStartDescent: () => void;
  onStartHoldOpen: () => void;
  onStopHoldOpen: () => void;
  onPressClose: () => void;
  closeClicksRemaining: number;
  requiredCloseClicks: number;
  isFanOn: boolean;
  onToggleFan: () => void;
  onPressBell: () => void;
  activePassengers: ActivePassenger[];
  movingEvent: MovingCabinEvent | null;
  variant?: 'desktop' | 'mobile';
  isAwaiting1FOverride?: boolean;
  isTapDialogueActive?: boolean;
}

const DoorOpenIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 16" className={className} fill="currentColor" aria-hidden="true">
    <polygon points="8,3 2,8 8,13" />
    <rect x="11.2" y="2" width="1.6" height="12" rx="0.3" />
    <polygon points="16,3 22,8 16,13" />
  </svg>
);

const DoorCloseIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 16" className={className} fill="currentColor" aria-hidden="true">
    <polygon points="2,3 8,8 2,13" />
    <rect x="11.2" y="2" width="1.6" height="12" rx="0.3" />
    <polygon points="22,3 16,8 22,13" />
  </svg>
);

export const ControlPanel: React.FC<ControlPanelProps> = React.memo(({
  gameState,
  unreadNoticeCount,
  doorOpenPercent,
  isHoldingOpen,
  isKeyWomanAlertActive,
  onStartDescent,
  onStartHoldOpen,
  onStopHoldOpen,
  onPressClose,
  closeClicksRemaining,
  requiredCloseClicks,
  isFanOn,
  onToggleFan,
  onPressBell,
  activePassengers,
  movingEvent,
  variant = 'desktop',
  isAwaiting1FOverride = false,
  isTapDialogueActive = false,
}) => {
  const isPrepare = gameState === 'PREPARE';
  const hasUnreadNotices = isPrepare && unreadNoticeCount > 0;
  const canStartInspection = isPrepare && unreadNoticeCount === 0 && !isTapDialogueActive;
  const isJudging = gameState === 'JUDGING';
  const isFinalDoor = gameState === 'FINAL_DOOR';
  const isMoving = gameState === 'MOVING';
  const canHoldOpen =
    (isJudging || isFinalDoor) && !isAwaiting1FOverride && !isTapDialogueActive;
  const canPressClose =
    (isJudging || (isFinalDoor && isAwaiting1FOverride)) && !isTapDialogueActive;
  const isUrgentClose =
    (isJudging && requiredCloseClicks > 1 && closeClicksRemaining > 0) ||
    isKeyWomanAlertActive ||
    isAwaiting1FOverride;

  const topActionLabel = isPrepare
    ? hasUnreadNotices
      ? '未読通達を確認しろ'
      : '検問開始（応答）'
    : isMoving || gameState === 'EVENT_RESULT'
    ? '次階へ降下中'
    : isFinalDoor
    ? isAwaiting1FOverride
      ? STORY_TEXTS.controlPanel.floor1OverrideTopBanner
      : '最終階層到達'
    : '検問実施中';

  // 12% → 100% までの長押し進捗率（FINAL_DOOR時は 0% → 100%）
  const openHoldProgress = isFinalDoor
    ? Math.max(0, Math.min(100, doorOpenPercent))
    : isJudging
    ? Math.max(0, Math.min(100, ((doorOpenPercent - 12) / 88) * 100))
    : doorOpenPercent >= 100
    ? 100
    : 0;

  // 現在未達成の車内リクエストがあるか確認
  const pendingRequest = activePassengers.find(
    (p) => p.pendingRequest && !p.requestFulfilled
  )?.pendingRequest;

  const isActiveEvent = isMoving && movingEvent?.status === 'ACTIVE';
  const needFanAction =
    (isActiveEvent && movingEvent?.requiredAction === 'FAN') ||
    (isMoving && pendingRequest?.requiredAction === 'FAN');
  const needBellAction = isActiveEvent && movingEvent?.requiredAction === 'BELL';

  const closeSubLabel =
    isAwaiting1FOverride
      ? STORY_TEXTS.controlPanel.floor1OverrideCloseSubLabel
      : isJudging && requiredCloseClicks > 1
      ? `連打抵抗 残${closeClicksRemaining}回`
      : isKeyWomanAlertActive
      ? '警告：扉開放禁止・閉鎖'
      : '押下：強制閉扉 / 遮断';

  if (variant === 'mobile') {
    return (
      <div className="w-full h-full flex flex-col justify-between gap-1 select-none min-w-0">
        {/* 1段目：通達確認中 / 検問開始（応答） / 降下中 */}
        <motion.button
          id="mobile-btn-start-descent"
          type="button"
          disabled={!canStartInspection}
          onClick={onStartDescent}
          whileTap={canStartInspection ? { scale: 0.97 } : undefined}
          className={`w-full py-1.5 px-2 rounded-[2px] border flex items-center justify-center gap-1.5 font-mincho font-bold text-xs tracking-wider transition-colors whitespace-nowrap ${
            canStartInspection
              ? 'elevator-push-btn bg-amber-600/90 hover:bg-amber-500 border-amber-300/80 text-stone-950 font-black cursor-pointer'
              : hasUnreadNotices
              ? 'bg-stone-950/95 border-red-900/75 text-amber-300/85 cursor-not-allowed shadow-inner'
              : 'bg-black/55 border-stone-800/80 text-stone-500 cursor-not-allowed shadow-inner'
          }`}
        >
          {canStartInspection && (
            <Play className="w-3.5 h-3.5 fill-current rotate-90 shrink-0" />
          )}
          <span>{topActionLabel}</span>
        </motion.button>

        {/* 2段目：大きく押しやすい「開扉（長押し）」＆「閉扉」 */}
        <div className="grid grid-cols-2 gap-1.5 flex-1 min-h-0">
          <div className="flex flex-col gap-1 min-w-0">
            <motion.button
              id="mobile-btn-door-open"
              type="button"
              disabled={!canHoldOpen}
              onPointerDown={(e) => {
                e.preventDefault();
                if (canHoldOpen) onStartHoldOpen();
              }}
              onPointerUp={onStopHoldOpen}
              onPointerLeave={onStopHoldOpen}
              onPointerCancel={onStopHoldOpen}
              onContextMenu={(e) => e.preventDefault()}
              style={{ willChange: 'transform' }}
              animate={
                canHoldOpen && isFinalDoor && !isHoldingOpen && doorOpenPercent < 100
                  ? { scale: [1, 1.02, 1] }
                  : { scale: 1 }
              }
              transition={
                canHoldOpen && isFinalDoor && !isHoldingOpen && doorOpenPercent < 100
                  ? { duration: 1.0, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.15 }
              }
              className={`relative flex-1 py-1.5 px-1.5 rounded-[2px] border flex flex-col items-center justify-center gap-0.5 transition-colors overflow-hidden touch-hold-btn select-none ${
                !canHoldOpen
                  ? 'bg-stone-950/65 border-stone-800/80 text-stone-600 cursor-not-allowed shadow-inner'
                  : isHoldingOpen
                  ? 'elevator-push-btn bg-amber-950/85 border-amber-400/80 text-amber-100 cursor-pointer'
                  : isFinalDoor
                  ? 'elevator-push-btn bg-[#1c1b18] border-amber-500/80 text-amber-100 cursor-pointer ring-1 ring-amber-500/45'
                  : 'elevator-push-btn bg-[#1a1b19] border-stone-600/90 text-stone-100 cursor-pointer'
              }`}
            >
              <div
                className="absolute inset-0 bg-amber-500/20 origin-left will-change-transform transition-transform duration-75 pointer-events-none"
                style={{ transform: `scaleX(${openHoldProgress / 100})` }}
              />
              <span className="relative z-10 flex items-center gap-1.5 text-xs sm:text-sm font-mincho font-black tracking-wider">
                <DoorOpenIcon className="w-4 h-3.5 opacity-90 shrink-0" />
                <span>開扉</span>
              </span>
              <span className="relative z-10 text-[9px] text-stone-400 leading-tight text-center">
                {isAwaiting1FOverride
                  ? '使用禁止（閉扉を押せ）'
                  : isFinalDoor
                  ? `長押し (${Math.floor(openHoldProgress)}%)`
                  : '長押しで開く'}
              </span>
            </motion.button>
            {/* タングステン琥珀色の目盛り付きプログレスバー */}
            <div className="relative w-full bg-black/90 border border-stone-800 h-2 rounded-[1px] overflow-hidden p-[1px] shrink-0">
              <div
                className={`h-full w-full origin-left will-change-transform transition-transform duration-75 ${
                  isHoldingOpen ? 'bg-amber-400/90' : 'bg-amber-600/80'
                }`}
                style={{ transform: `scaleX(${openHoldProgress / 100})` }}
              />
              <div className="pointer-events-none absolute inset-0 flex justify-evenly" aria-hidden="true">
                <span className="w-px h-full bg-black/60" />
                <span className="w-px h-full bg-black/60" />
                <span className="w-px h-full bg-black/60" />
              </div>
            </div>
          </div>

          <motion.button
            id="mobile-btn-door-close"
            type="button"
            disabled={!canPressClose}
            onClick={onPressClose}
            whileTap={canPressClose ? { scale: 0.96 } : undefined}
            className={`relative h-full py-1.5 px-1.5 rounded-[2px] border flex flex-col items-center justify-center gap-0.5 transition-colors overflow-hidden ${
              !canPressClose
                ? 'bg-stone-950/65 border-stone-800/80 text-stone-600 cursor-not-allowed shadow-inner'
                : isAwaiting1FOverride
                ? 'elevator-push-btn bg-amber-950/90 border-amber-400/85 text-amber-100 cursor-pointer ring-1 ring-amber-400/50'
                : isUrgentClose
                ? 'elevator-push-btn bg-[#2c0e0e] border-red-600/85 text-red-100 cursor-pointer ring-1 ring-red-600/50'
                : 'elevator-push-btn bg-[#1a1b19] border-stone-600/90 text-stone-200 cursor-pointer'
            }`}
          >
            {canPressClose && isUrgentClose && (
              <span
                className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full pointer-events-none ${
                  isAwaiting1FOverride ? 'bg-amber-400' : 'bg-red-500'
                }`}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5 text-xs sm:text-sm font-mincho font-black tracking-wider">
              <DoorCloseIcon className="w-4 h-3.5 opacity-90 shrink-0" />
              <span>閉扉</span>
            </span>
            <span
              className={`relative z-10 text-[9px] leading-tight text-center ${
                isUrgentClose ? 'text-amber-200 font-bold' : 'text-stone-400'
              }`}
            >
              {closeSubLabel}
            </span>
          </motion.button>
        </div>

        {/* 3段目：急速換気 & 非常ベル */}
        <div className="grid grid-cols-2 gap-1.5 shrink-0">
          <motion.button
            id="mobile-btn-cabin-fan"
            type="button"
            disabled={isTapDialogueActive}
            onClick={onToggleFan}
            whileTap={!isTapDialogueActive ? { scale: 0.96 } : undefined}
            className={`relative py-1.5 px-1.5 rounded-[2px] border flex items-center justify-center gap-1 transition-colors overflow-hidden ${
              isTapDialogueActive
                ? 'opacity-50 cursor-not-allowed bg-stone-950 border-stone-800 text-stone-500 shadow-inner'
                : needFanAction && !isFanOn
                ? 'elevator-push-btn bg-amber-950/90 border-amber-400/80 text-amber-100 ring-1 ring-amber-400/50 cursor-pointer'
                : isFanOn
                ? 'elevator-push-btn bg-stone-900 border-emerald-700/80 text-emerald-300 cursor-pointer'
                : 'elevator-push-btn bg-[#181917] border-stone-700 text-stone-300 cursor-pointer'
            }`}
          >
            {needFanAction && !isFanOn && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-400 pointer-events-none" />
            )}
            <Fan
              className={`relative z-10 w-3.5 h-3.5 shrink-0 ${
                isFanOn
                  ? 'text-emerald-400 animate-spin'
                  : needFanAction
                  ? 'text-amber-300'
                  : 'text-stone-400'
              }`}
            />
            <span className="relative z-10 text-[11px] font-bold">
              {isFanOn ? '排気中' : '急速換気'}
            </span>
          </motion.button>

          <motion.button
            id="mobile-btn-emergency-bell"
            type="button"
            disabled={isTapDialogueActive}
            onClick={onPressBell}
            whileTap={!isTapDialogueActive ? { scale: 0.96 } : undefined}
            className={`relative py-1.5 px-1.5 rounded-[2px] border flex items-center justify-center gap-1 transition-colors overflow-hidden ${
              isTapDialogueActive
                ? 'opacity-50 cursor-not-allowed bg-stone-950 border-stone-800 text-stone-500 shadow-inner'
                : needBellAction
                ? 'elevator-push-btn bg-[#330d0d] border-red-500/85 text-red-100 ring-1 ring-red-500/55 cursor-pointer'
                : 'elevator-push-btn bg-[#1c1616] border-red-900/60 text-stone-300 cursor-pointer'
            }`}
          >
            {needBellAction && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-500 pointer-events-none" />
            )}
            <BellRing
              className={`relative z-10 w-3.5 h-3.5 shrink-0 ${
                needBellAction ? 'text-amber-200' : 'text-red-400/70'
              }`}
            />
            <span className="relative z-10 text-[11px] font-bold">非常ベル</span>
          </motion.button>
        </div>
      </div>
    );
  }

  /* ============================================================
     デスクトップ・PC横画面用操作盤（右パネル・見切れ防止調整済み）
     ============================================================ */
  return (
    <aside className="w-full h-full flex flex-col justify-between p-3 metal-panel-surface border-l border-stone-800/90 relative z-20 select-none overflow-hidden">
      {/* 操作盤四隅の小さなマイナスネジ頭 */}
      <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-stone-950 border border-stone-700/60 flex items-center justify-center opacity-70">
        <span className="w-1.5 h-[1px] bg-stone-700/80 rotate-[28deg]" />
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-stone-950 border border-stone-700/60 flex items-center justify-center opacity-70">
        <span className="w-1.5 h-[1px] bg-stone-700/80 rotate-[-18deg]" />
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 w-2 h-2 rounded-full bg-stone-950 border border-stone-700/60 flex items-center justify-center opacity-70">
        <span className="w-1.5 h-[1px] bg-stone-700/80 rotate-[-42deg]" />
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 right-1.5 w-2 h-2 rounded-full bg-stone-950 border border-stone-700/60 flex items-center justify-center opacity-70">
        <span className="w-1.5 h-[1px] bg-stone-700/80 rotate-[12deg]" />
      </span>

      {/* 上部：PREPARE（通達確認完了後）に強調表示される「検問開始（応答）」ボタン／動作中は彫り込み表示板 */}
      <div className="shrink-0 pt-1">
        <motion.button
          id="btn-start-descent"
          type="button"
          disabled={!canStartInspection}
          onClick={onStartDescent}
          whileTap={canStartInspection ? { scale: 0.97 } : undefined}
          className={`w-full py-2.5 lg:py-3 px-2 rounded-[2px] border flex items-center justify-center gap-1.5 font-mincho font-bold text-xs lg:text-sm tracking-widest transition-colors whitespace-nowrap ${
            canStartInspection
              ? 'elevator-push-btn bg-amber-600/90 hover:bg-amber-500 border-amber-300/80 text-stone-950 font-black cursor-pointer'
              : hasUnreadNotices
              ? 'bg-stone-950/95 border-red-900/75 text-amber-300/85 cursor-not-allowed shadow-inner'
              : 'bg-black/55 border-stone-800/80 text-stone-500 cursor-not-allowed shadow-inner'
          }`}
        >
          {canStartInspection && (
            <Play className="w-4 h-4 fill-current rotate-90 shrink-0" />
          )}
          <span>{topActionLabel}</span>
        </motion.button>
      </div>

      {/* 中央：開扉 ＆ 閉扉 ボタン */}
      <div className="flex-1 flex flex-col justify-center gap-2.5 lg:gap-3 my-1.5 min-h-0">
        {/* 開扉ボタン（長押しゲージ付き） */}
        <div className="flex flex-col gap-1.5">
          <motion.button
            id="btn-door-open"
            type="button"
            disabled={!canHoldOpen}
            onPointerDown={(e) => {
              e.preventDefault();
              if (canHoldOpen) onStartHoldOpen();
            }}
            onPointerUp={onStopHoldOpen}
            onPointerLeave={onStopHoldOpen}
            onPointerCancel={onStopHoldOpen}
            onContextMenu={(e) => e.preventDefault()}
            style={{ willChange: 'transform' }}
            animate={
              canHoldOpen && isFinalDoor && !isHoldingOpen && doorOpenPercent < 100
                ? { scale: [1, 1.02, 1] }
                : { scale: 1 }
            }
            transition={
              canHoldOpen && isFinalDoor && !isHoldingOpen && doorOpenPercent < 100
                ? { duration: 1.0, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.15 }
            }
            whileTap={canHoldOpen ? { scale: 0.97 } : undefined}
            className={`relative w-full py-3 lg:py-4 px-2 rounded-[2px] border flex flex-col items-center justify-center gap-1 transition-colors overflow-hidden touch-hold-btn select-none ${
              !canHoldOpen
                ? 'bg-stone-950/65 border-stone-800/80 text-stone-600 cursor-not-allowed shadow-inner'
                : isHoldingOpen
                ? 'elevator-push-btn bg-amber-950/85 border-amber-400/80 text-amber-100 cursor-pointer'
                : isFinalDoor
                ? 'elevator-push-btn bg-[#1c1b18] hover:bg-[#25231e] border-amber-500/80 text-amber-100 cursor-pointer ring-1 ring-amber-500/45'
                : 'elevator-push-btn bg-[#1a1b19] hover:bg-[#222421] border-stone-600/90 text-stone-100 cursor-pointer'
            }`}
          >
            {/* 長押し充填プログレス背景 */}
            <div
              className="absolute inset-0 bg-amber-500/20 origin-left will-change-transform transition-transform duration-75 pointer-events-none"
              style={{ transform: `scaleX(${openHoldProgress / 100})` }}
            />

            <span className="relative z-10 flex items-center gap-2 text-sm lg:text-base font-mincho font-black tracking-widest whitespace-nowrap">
              <DoorOpenIcon className="w-5 h-4 opacity-90 shrink-0" />
              <span>開扉</span>
            </span>
            <span className="relative z-10 text-[10px] xl:text-[11px] leading-tight text-center text-stone-400">
              {isAwaiting1FOverride
                ? '使用禁止（閉扉を押せ）'
                : isFinalDoor
                ? `長押し：最終扉を手動開放 (${Math.floor(openHoldProgress)}%)`
                : '長押し：隙間拡大 / 乗車認可'}
            </span>
          </motion.button>

          {/* 長押しゲージバー（タングステン琥珀色・目盛り付き） */}
          <div className="relative w-full bg-black/90 border border-stone-800 h-2.5 rounded-[1px] overflow-hidden p-[1px]">
            <div
              className={`h-full w-full origin-left will-change-transform transition-transform duration-75 ${
                isHoldingOpen ? 'bg-amber-400/90' : 'bg-amber-600/80'
              }`}
              style={{ transform: `scaleX(${openHoldProgress / 100})` }}
            />
            <div className="pointer-events-none absolute inset-0 flex justify-evenly" aria-hidden="true">
              <span className="w-px h-full bg-black/60" />
              <span className="w-px h-full bg-black/60" />
              <span className="w-px h-full bg-black/60" />
            </div>
          </div>
        </div>

        {/* 閉扉ボタン */}
        <motion.button
          id="btn-door-close"
          type="button"
          disabled={!canPressClose}
          onClick={onPressClose}
          whileTap={canPressClose ? { scale: 0.96 } : undefined}
          className={`relative w-full py-3 lg:py-4 px-2 rounded-[2px] border flex flex-col items-center justify-center gap-1 transition-colors overflow-hidden ${
            !canPressClose
              ? 'bg-stone-950/65 border-stone-800/80 text-stone-600 cursor-not-allowed shadow-inner'
              : isAwaiting1FOverride
              ? 'elevator-push-btn bg-amber-950/90 hover:bg-amber-900 border-amber-400/85 text-amber-100 cursor-pointer ring-1 ring-amber-400/50'
              : isUrgentClose
              ? 'elevator-push-btn bg-[#2c0e0e] hover:bg-[#3a1212] border-red-600/85 text-red-100 cursor-pointer ring-1 ring-red-600/50'
              : 'elevator-push-btn bg-[#1a1b19] hover:bg-[#222421] border-stone-600/90 text-stone-200 cursor-pointer'
          }`}
        >
          {canPressClose && isUrgentClose && (
            <span
              className={`absolute top-2 right-2 w-2 h-2 rounded-full pointer-events-none ${
                isAwaiting1FOverride ? 'bg-amber-400' : 'bg-red-500'
              }`}
            />
          )}
          <span className="relative z-10 flex items-center gap-2 text-sm lg:text-base font-mincho font-black tracking-widest whitespace-nowrap">
            <DoorCloseIcon className="w-5 h-4 opacity-90 shrink-0" />
            <span>閉扉</span>
          </span>
          <span
            className={`relative z-10 text-[10px] xl:text-[11px] leading-tight text-center ${
              isUrgentClose
                ? 'text-amber-200 font-bold'
                : 'text-stone-400'
            }`}
          >
            {isAwaiting1FOverride
              ? STORY_TEXTS.controlPanel.floor1OverrideCloseSubLabel
              : isJudging && requiredCloseClicks > 1
              ? `抉開抵抗！残${closeClicksRemaining}回連打`
              : isKeyWomanAlertActive
              ? '警告：扉開放禁止・直ちに閉鎖しろ'
              : '押下：強制閉扉 / 遮断排除'}
          </span>
        </motion.button>
      </div>

      {/* 下部：小さく2列で「急速換気」と「非常ベル」 */}
      <div className="grid grid-cols-2 gap-1.5 lg:gap-2 pt-2.5 pb-1 border-t border-stone-800/90 shrink-0">
        <motion.button
          id="btn-cabin-fan"
          type="button"
          disabled={isTapDialogueActive}
          onClick={onToggleFan}
          whileTap={!isTapDialogueActive ? { scale: 0.96 } : undefined}
          className={`relative py-2 px-1 rounded-[2px] border flex flex-col items-center justify-center gap-0.5 transition-colors overflow-hidden ${
            isTapDialogueActive
              ? 'opacity-50 cursor-not-allowed bg-stone-950 border-stone-800 text-stone-500 shadow-inner'
              : needFanAction && !isFanOn
              ? 'elevator-push-btn bg-amber-950/90 border-amber-400/80 text-amber-100 ring-1 ring-amber-400/50 cursor-pointer'
              : isFanOn
              ? 'elevator-push-btn bg-stone-900 border-emerald-700/80 text-emerald-300 cursor-pointer'
              : 'elevator-push-btn bg-[#181917] hover:bg-[#20221f] border-stone-700 text-stone-300 cursor-pointer'
          }`}
        >
          {needFanAction && !isFanOn && (
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 pointer-events-none" />
          )}
          <div className="relative z-10 flex items-center gap-1">
            <Fan
              className={`w-3.5 h-3.5 shrink-0 ${
                isFanOn
                  ? 'text-emerald-400 animate-spin'
                  : needFanAction
                  ? 'text-amber-300'
                  : 'text-stone-400'
              }`}
              style={{ animationDuration: isFanOn ? '0.35s' : '1.4s' }}
            />
            <span className="text-xs font-bold whitespace-nowrap">急速換気</span>
          </div>
          <span
            className={`relative z-10 text-[9px] xl:text-[10px] font-mono leading-tight text-center ${
              needFanAction && !isFanOn
                ? 'text-amber-200 font-bold'
                : isFanOn
                ? 'text-emerald-300'
                : 'text-stone-400'
            }`}
          >
            {isFanOn
              ? '強制排気中'
              : needFanAction
              ? '急速排気起動'
              : '車内強制排気'}
          </span>
        </motion.button>

        <motion.button
          id="btn-emergency-bell"
          type="button"
          disabled={isTapDialogueActive}
          onClick={onPressBell}
          whileTap={!isTapDialogueActive ? { scale: 0.96 } : undefined}
          className={`relative py-2 px-1 rounded-[2px] border flex flex-col items-center justify-center gap-0.5 transition-colors overflow-hidden ${
            isTapDialogueActive
              ? 'opacity-50 cursor-not-allowed bg-stone-950 border-stone-800 text-stone-500 shadow-inner'
              : needBellAction
              ? 'elevator-push-btn bg-[#330d0d] border-red-500/85 text-red-100 ring-1 ring-red-500/55 cursor-pointer'
              : 'elevator-push-btn bg-[#1c1616] hover:bg-[#261a1a] border-red-900/60 text-stone-300 cursor-pointer'
          }`}
        >
          {needBellAction && (
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500 pointer-events-none" />
          )}
          <div className="relative z-10 flex items-center gap-1">
            <BellRing
              className={`w-3.5 h-3.5 shrink-0 ${
                needBellAction ? 'text-amber-200' : 'text-red-400/70'
              }`}
            />
            <span className="text-xs font-bold whitespace-nowrap">非常ベル</span>
          </div>
          <span
            className={`relative z-10 text-[9px] xl:text-[10px] font-mono leading-tight text-center ${
              needBellAction ? 'text-amber-200 font-bold' : 'text-stone-400'
            }`}
          >
            {needBellAction ? 'レーザー照射' : '防衛レーザー'}
          </span>
        </motion.button>
      </div>
    </aside>
  );
});
