import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type {
  ActivePassenger,
  EventOutcome,
  GameState,
  MovingCabinEvent,
  TapDialogueLine,
  VisitorData,
} from '../types/game';
import { STORY_TEXTS } from '../data/storyTexts';
import { Users, CheckCircle2, AlertTriangle } from 'lucide-react';

interface BottomConsoleProps {
  gameState: GameState;
  currentVisitor: VisitorData | null;
  activeSubtitle: string;
  eventOutcome: EventOutcome | null;
  activePassengers: ActivePassenger[];
  movingEvent: MovingCabinEvent | null;
  activeTapLine?: TapDialogueLine | null;
}

export const BottomConsole: React.FC<BottomConsoleProps> = React.memo(({
  gameState,
  activeSubtitle,
  eventOutcome,
  activePassengers,
  movingEvent,
  activeTapLine,
}) => {
  const activeRequester = activePassengers.find(
    (p) => p.pendingRequest && !p.requestFulfilled
  );
  const isDangerMovingEvent =
    gameState === 'MOVING' &&
    movingEvent &&
    movingEvent.status === 'ACTIVE' &&
    (movingEvent.type === 'MIASMA' || movingEvent.type === 'MIRROR_GHOST');

  const isTapActive = Boolean(activeTapLine);
  const displayedSubtitle = activeTapLine ? activeTapLine.text : activeSubtitle;

  return (
    <footer className="relative z-30 w-full px-2.5 md:px-4 py-1 md:py-2.5 mobile-landscape-bottom bg-stone-950/95 border-t border-stone-800 flex flex-col justify-between gap-1 md:gap-2 shrink-0 md:min-h-[112px] md:max-h-[132px]">
      {/* 上段：訪問者のセリフ字幕（名前や属性のネタバレ表記を完全撤廃） */}
      <div className="flex-1 flex flex-col justify-center bg-black/80 border border-stone-800/90 rounded-[2px] px-2.5 md:px-3.5 py-1 md:py-2 overflow-hidden relative shadow-[inset_0_2px_10px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between gap-2 mb-0.5 md:mb-1 whitespace-nowrap">
          <span className="text-[10px] md:text-[11px] font-bold text-stone-400 flex items-center gap-1.5 whitespace-nowrap">
            {/* 小さなインターホン・スピーカースリット */}
            <span className="hidden sm:inline-flex flex-col gap-[2px] mr-0.5 opacity-45" aria-hidden="true">
              <span className="w-2.5 h-[1px] bg-stone-500" />
              <span className="w-2.5 h-[1px] bg-stone-500" />
              <span className="w-2.5 h-[1px] bg-stone-500" />
            </span>
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                isTapActive
                  ? activeTapLine?.speakerType === 'SYSTEM'
                    ? 'bg-red-500'
                    : activeTapLine?.speakerType === 'WOMAN'
                    ? 'bg-amber-400'
                    : 'bg-stone-300'
                  : isDangerMovingEvent
                  ? 'bg-red-500'
                  : gameState === 'JUDGING'
                  ? 'bg-amber-400'
                  : activeRequester && gameState === 'MOVING'
                  ? 'bg-amber-400'
                  : 'bg-stone-600'
              }`}
            />
            {isTapActive && activeTapLine
              ? activeTapLine.speakerLabel
              : gameState === 'JUDGING'
              ? '廊下からの声'
              : gameState === 'FINAL_DOOR'
              ? '最終階層 監視通信'
              : gameState === 'EVENT_RESULT' && eventOutcome
              ? eventOutcome.title
              : isDangerMovingEvent
              ? movingEvent?.type === 'MIASMA'
                ? '管理室 強制排気命令'
                : movingEvent?.isKeyWomanTrial
                ? '管理室 重大警報'
                : '管理室 緊急照射命令'
              : activeRequester && gameState === 'MOVING'
              ? '車内からの要求'
              : '管理室 監視モニター'}
          </span>

          {gameState === 'EVENT_RESULT' && eventOutcome && (
            <span
              className={`text-[10px] md:text-[11px] font-bold px-1.5 md:px-2 py-0.5 rounded-[2px] whitespace-nowrap truncate max-w-[55%] ${
                eventOutcome.type.startsWith('SAFE')
                  ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-700/60'
                  : 'bg-red-950/90 text-red-300 border border-red-700/60'
              }`}
            >
              {eventOutcome.detail}
            </span>
          )}

          {gameState === 'MOVING' && movingEvent && movingEvent.status === 'ACTIVE' && (
            <span className="text-[10px] md:text-[11px] font-bold px-1.5 md:px-2 py-0.5 rounded-[2px] bg-red-950/90 text-red-200 border border-red-600/75 whitespace-nowrap font-seven-seg">
              対処猶予 {(movingEvent.timeLeftMs / 1000).toFixed(1)}s
            </span>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={displayedSubtitle}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16 }}
            id="subtitle-box"
            className={`font-mincho text-xs sm:text-sm md:text-base font-bold leading-snug ${
              isTapActive ? 'line-clamp-2 pr-12' : 'line-clamp-2'
            } ${
              (isTapActive && activeTapLine?.speakerType === 'SYSTEM') ||
              (!isTapActive &&
                (isDangerMovingEvent ||
                  (gameState === 'EVENT_RESULT' &&
                    eventOutcome?.type === 'MISTAKE_BOARDED_THREAT')))
                ? 'text-red-400'
                : isTapActive && activeTapLine?.speakerType === 'WOMAN'
                ? 'text-amber-200'
                : activeRequester && gameState === 'MOVING'
                ? 'text-amber-300'
                : 'text-stone-100'
            }`}
          >
            {displayedSubtitle}
          </motion.div>
        </AnimatePresence>

        {isTapActive && (
          <span
            id="console-tap-indicator"
            className="absolute bottom-1 right-2 text-[10px] font-bold tracking-widest text-amber-400/90 pointer-events-none"
          >
            TAP
          </span>
        )}
      </div>

      {/* 下段：車内収容者ステータス一覧（最大1〜2名・自動降車までの残り階層表示） */}
      <div className="flex items-center justify-between gap-2 md:gap-3 px-0.5 md:px-1 text-[11px] md:text-xs whitespace-nowrap overflow-hidden">
        <div className="flex items-center gap-1 md:gap-1.5 text-stone-400 shrink-0 whitespace-nowrap">
          <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-amber-500 shrink-0" />
          <span className="font-bold">車内 ({activePassengers.length}名):</span>
        </div>

        <div className="flex-1 flex items-center gap-1.5 md:gap-2 overflow-x-auto">
          {activePassengers.length === 0 ? (
            <span className="text-[11px] md:text-xs text-stone-500 whitespace-nowrap">
              同乗者なし
            </span>
          ) : (
            activePassengers.map((p, idx) => {
              const hasUnfulfilled = p.pendingRequest && !p.requestFulfilled;
              return (
                <div
                  key={`${p.visitor.id}-${p.boardedFloor}-${idx}`}
                  className={`px-2 md:px-2.5 py-0.5 rounded text-[11px] md:text-xs font-bold flex items-center gap-1.5 shrink-0 border whitespace-nowrap ${
                    hasUnfulfilled
                      ? 'bg-amber-950/90 border-amber-500 text-amber-200'
                      : p.visitor.isKeyWoman
                      ? 'bg-stone-900 border-amber-600/70 text-amber-200'
                      : 'bg-stone-900 border-stone-700 text-stone-200'
                  }`}
                >
                  <span>
                    {p.visitor.isKeyWoman
                      ? STORY_TEXTS.bottomConsole.keyWomanBadge
                      : `${p.boardedFloor}F収容対象 (残${p.remainingFloors}階で退出)`}
                  </span>
                  {p.pendingRequest && (
                    <span className="flex items-center gap-1 text-[10px] md:text-[11px]">
                      {p.requestFulfilled ? (
                        <span className="text-emerald-400 flex items-center gap-0.5">
                          <CheckCircle2 className="w-3 h-3 md:w-3.5 md:h-3.5" />
                          処置完了
                        </span>
                      ) : (
                        <span className="text-amber-300 flex items-center gap-0.5">
                          <AlertTriangle className="w-3 h-3 md:w-3.5 md:h-3.5" />
                          要求: {p.pendingRequest.actionLabel}
                        </span>
                      )}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </footer>
  );
});
