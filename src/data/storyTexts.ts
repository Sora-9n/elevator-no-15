import type { EvaluationRank, ScrapMemo, TapDialogueLine } from '../types/game';

/**
 * ============================================================================
 * 『第十五號昇降機』 ストーリー・演出テキスト集中管理ファイル (storyTexts.ts)
 * ============================================================================
 * 開発者がセリフや演出文面を手作業で微調整しやすいよう、すべてのストーリー関連テキストを
 * 発生シーン・タイミング別のセクションに分けて定義しています。
 *
 * 【世界観の基本設定】
 *  - 主人公  ：今日配属されたばかりの新人検閲官
 *  - 管理室  ：検閲官を精神が壊れるまで使い捨てる冷徹な管理システム
 *  - 2Fの女性：脱出を試みている元検閲官（ボロボロの検閲官制服を着用）
 * ============================================================================
 */

/** シフト表示用フォーマット（例: 1 → "SHIFT 01"） */
export function formatShiftCode(shiftCount: number): string {
  return `SHIFT ${String(Math.max(1, shiftCount)).padStart(2, '0')}`;
}

/**
 * ============================================================================
 * 1. 15F待機所の紙片（周回数 shiftCount による切り替え・途中追加なし）
 * ============================================================================
 * 紙片はゲーム開始時（15F待機所）に落ちている1枚のみ。
 * 1周目（SHIFT 01）と2周目以降（SHIFT 02以上）で別定義として管理する。
 */

/** 1周目（SHIFT 01）の15F待機所：不穏な世界観補填のみの短い業務日誌の切れ端 */
export const FIRST_SHIFT_SCRAP_MEMO: ScrapMemo = {
  id: 'memo-shift1-predecessor-log',
  variant: 'LOG',
  buttonLabel: '業務日誌の切れ端',
  prepareBannerLabel: '足元に、古びた業務日誌の切れ端が落ちている',
  sourceLabel: '※15階待機所の隅に落ちていた、古い業務日誌の切れ端',
  title: '引きちぎられた業務日誌',
  content:
    '配属初日。\n監視室からの指示に従い、第十五號昇降機の夜間検問を引き継いだ。\n\n……待機所の隅に、前の係員の私物と、引きちぎられた名札の留め具だけが残っている。\n名札本体は見当たらない。引継ぎ簿も、前任者の氏名欄だけが黒く塗り潰されていた。',
};

/** 2周目以降（SHIFT 02以上）の15F待機所：1Fループ・2F元検閲官・B1F脱出を示唆する血塗られた走り書き */
export const LOOP_SHIFT_SCRAP_MEMO: ScrapMemo = {
  id: 'memo-shift2-bloody-note',
  variant: 'BLOODY',
  buttonLabel: '血塗られた走り書き',
  prepareBannerLabel: '足元に、血塗られた走り書きが落ちている',
  sourceLabel: '※15階待機所の足元に落ちていた、血と油に汚れた走り書き',
  title: '血塗られた走り書き',
  content:
    'また15階。\n1階は外じゃない。開けるな。消されて戻される。\n\n2階の同じ制服の女。管理室の警報は嘘だ。非常ベルも鳴らすな。\n\n連れて1階で止まったら、開扉に触るな。\n閉扉に負荷を掛ければ、下（B1F）へ落ちる。搬入口がある。\n……頼む、',
};

/** 周回数（shiftCount）に応じて15F待機所に配置する紙片を返す */
export function getScrapMemoForShift(shiftCount: number): ScrapMemo {
  return shiftCount >= 2 ? LOOP_SHIFT_SCRAP_MEMO : FIRST_SHIFT_SCRAP_MEMO;
}

/**
 * ============================================================================
 * 2. タイトル画面の簡潔な業務要綱 ＆ 管理室公式通達の補足テキスト
 * ============================================================================
 */
export const STORY_TEXTS = {
  /** タイトル画面：SHIFT関連・初期化UI・簡潔な操作説明リスト */
  title: {
    shiftBadgePrefix: '配属履歴',
    resetButtonLabel: '記録初期化 (SHIFT 01へ)',
    resetDoneLabel: '初期化完了 (SHIFT 01)',
    briefingItems: [
      {
        label: '任務',
        text: '15階から1階まで降下し、最新の「保安通達」に従って住人と怪異を選別しろ。',
      },
      {
        label: '＜＞ 開扉（長押し）',
        text: '隙間から身元（名札・服装・言動）を確認。正規住人のみ全開で乗車させろ。',
      },
      {
        label: '＞＜ 閉扉（押下／連打）',
        text: '違反者・怪異を遮断・排除しろ（扉をこじ開ける個体には連打で押し返せ）。',
      },
      {
        label: '急速換気 / 非常ベル',
        text: '降下中の有毒な瘴気は「急速換気」、背後の異常反応は「非常ベル」で対処しろ。',
      },
      {
        label: '失格条件',
        text: '精神安定度が0になるか、誤判定（苦情通報）が3回累積すると業務停止となる。',
        isDanger: true,
      },
    ],
  },

  /** 5F公式通達「rule-05-room-number-ghost」末尾に付与する2F閉鎖区画の事前伏線 */
  notices: {
    floor5ClosedFloorSupplement:
      '補足：2階は現在閉鎖区画である。同階からの呼び出しは誤作動または未確認干渉のため応答するな。',
  },

  /**
   * ============================================================================
   * 3. 2F「ボロボロの検閲官制服を着た女性（v-ch3-key-woman）」セリフ一式
   * ============================================================================
   */
  keyWoman: {
    /** 訪問者データ定義上の名称・衣装説明（ネタバレを避け見た目準拠） */
    visitorName: 'ボロボロの制服を着た女性',
    clothingLabel: 'ボロボロの検閲官制服｜名札欠損（留め具跡）',
    description:
      '2階（閉鎖区画）で待っていた、擦り切れた検閲官の制服を着た女性。胸元の名札は引き剥がされ、空の留め具だけが残っている。',

    /** 2F到着時：扉が12%開いた時の切迫した呼びかけ */
    doorDialogue:
      '「お願い、開けて。後ろから巡回が来る。あなたも今日配属されたんでしょう。このまま1階へ降りないで。」',

    /** 2F乗車許可時：100%開扉で乗り込んだ直後の小声の警告 */
    enteredDialogue:
      '「ありがとう。静かにして。あいつらが何を鳴らしても、私が変わるわけじゃない。非常ベルだけは押さないで。」',

    /** 2F閉め出し拒否時：CLOSEで扉を閉じた直後の悲痛な声 */
    rejectedDialogue:
      '「そんな……同じ制服を着ているのに。あなたまで1階へ戻されるのね。」',
  },

  /**
   * ============================================================================
   * 4. 管理室の冷徹システム警告（2F 誤認誘導 ＆ 2F→1F 非常ベル誘導トラップ）
   * ============================================================================
   * 重要：管理室システムは彼女を絶対に「元職員」「人間」とは呼ばず、
   * あくまで「検閲官の制服を模倣する危険な擬態怪異」として処分を命じる。
   */
  controlRoom: {
    /** 2F扉前アラート（ARRIVING完了〜JUDGING中：バナー・トースト共通） */
    floor2DoorAlertTitle: '管理室警告：2階 閉鎖区画',
    floor2DoorAlert:
      '閉鎖区画より擬態怪異の反応を検知。検閲官の制服を模倣している可能性あり。絶対に応答するな。',

    /** 2F乗車直後の重大違反アラート（resolveJudgingDecision 乗車時） */
    floor2BoardedOutcomeTitle: '重大違反：未確認怪異の侵入を確認',
    floor2BoardedOutcomeDetail: '2階閉鎖区画・対象識別不能・要即時処分',
    floor2BoardedToastTitle: '重大違反：未確認怪異の車内侵入',
    floor2BoardedToastMessage:
      '未確認怪異の車内侵入を確認。対象は人間ではない。',
    floor2BoardedSubtitle:
      '「ありがとう。非常ベルだけは押さないで。」／ 重大違反：未確認怪異の車内侵入を確認。',

    /** 2F閉め出し完了時（resolveJudgingDecision 拒否時） */
    floor2RejectedOutcomeTitle: '処置完了：擬態反応の遮断を確認',
    floor2RejectedOutcomeDetail: '2階閉鎖維持・1階へ降下',
    floor2RejectedToastTitle: '管理室システム：処置完了',
    floor2RejectedToastMessage:
      '2階閉鎖区画の遮断を確認。1階へ降下し、通常検問業務を完了しろ。',
    floor2RejectedSubtitle:
      '「あなたまで1階へ戻されるのね。」／ 管理室：閉鎖区画の遮断を確認。1階へ降下しろ。',

    /** 2F→1F 下降中「非常ベル誘導トラップ」発生時のシステム警告と女性の訴え */
    mirrorTrapPromptText:
      '『緊急警報：対象が擬態を解きつつある。精神汚染が始まる前に、直ちに非常ベルで処分を実行しろ。』',
    mirrorTrapToastTitle: '緊急警報：擬態解除を検知',
    mirrorTrapToastMessage:
      '対象が擬態を解きつつある。精神汚染が始まる前に、直ちに非常ベルで処分を実行しろ。',

    /** 2F→1F 非常ベルを押して処分してしまった場合（通常エンドルート確定） */
    mirrorTrapBellPressedSubtitle:
      '「そう。あなたも、あいつらと同じなのね。」／ 処置完了：擬態怪異の消去を確認。1階へ降下しろ。',
    mirrorTrapBellPressedToastTitle: '処置完了：擬態怪異の消去確認',
    mirrorTrapBellPressedToastMessage:
      '車内未確認個体の消去を確認した。1階へ降下し、シフト完了処理を実行しろ。',

    /** 2F→1F 非常ベルを押さずに3.5秒耐え切った場合（01F一時停止イベントへ） */
    mirrorTrapSurvivedWomanLine:
      '「信じてくれたのね。もうすぐ1階で止まる。私が話すまで、開扉ボタンには触らないで。」',
    mirrorTrapSurvivedSystemToastTitle: '制御警報：車内処分未実施',
    mirrorTrapSurvivedSystemToastMessage:
      '対象反応が車内に残存している。1階到着後、直ちに標準手順を再開しろ。',
  },

  /**
   * ============================================================================
   * 5. 下部コンソール表示文言（BottomConsole / ControlPanel ラベル）
   * ============================================================================
   */
  bottomConsole: {
    keyWomanBadge: '2F収容：制服模倣の疑い（未登録個体）',
    tapDialogueHeader: (kindLabel: string, index: number, total: number) =>
      `${kindLabel}・タップで進行 (${index + 1}/${total})`,
  },

  controlPanel: {
    floor1OverrideTopBanner: '01F 回路強制遮断待機',
    floor1OverrideCloseSubLabel: '押下で1F停止回路を破断',
    floor1OverrideSubtitlePrompt:
      '「用意はいい？ 操作盤の『閉扉』を押して。過負荷で1階を踏み抜くわ」',
  },

  /**
   * ============================================================================
   * 6. 01F 到着・一時停止イベント（Trueルート）＆ 地下B1F突入・脱出（TRUE END）
   * ============================================================================
   * 01F到着以降のテキスト・会話はすべて画面タップ／クリックごとに1行ずつ進行する。
   */
  sequences: {
    /**
     * 01F 一時停止イベント：2Fの女性を連れて1Fに到着した直後のタップ進行会話
     * 完了後、操作盤で「閉扉」を押すと火花＆警報と共にB1Fへ落下する。
     */
    build01FPauseLines: (shiftCount: number): TapDialogueLine[] => [
      {
        id: '01f-stop-1',
        speakerLabel: '管理室 アナウンス',
        speakerType: 'SYSTEM',
        text: `『1階到達を確認。扉を開放し、第${shiftCount}シフトを完了せよ。』`,
      },
      {
        id: '01f-stop-2',
        speakerLabel: '元検閲官の女性',
        speakerType: 'WOMAN',
        text: '「待って。その『開扉』ボタンには触らないで。」',
      },
      {
        id: '01f-stop-3',
        speakerLabel: '元検閲官の女性',
        speakerType: 'WOMAN',
        text: '「私も初日、同じ放送を聞いて開けたの。向こうにあったのは外じゃない。15階へ戻されるための、同じ箱だった。」',
      },
      {
        id: '01f-stop-4',
        speakerLabel: '元検閲官の女性',
        speakerType: 'WOMAN',
        text: '「足元の配電カバー、見て。1階の停止ストッパーはもう外しておいた。あとは非常回路に過負荷を掛けて踏み抜くだけ。」',
      },
      {
        id: '01f-stop-5',
        speakerLabel: '元検閲官の女性',
        speakerType: 'WOMAN',
        text: '「操作盤の『閉扉』を押して。回路が焼き切れて、そのまま地下の搬入口（B1F）まで落ちるわ。用意はいい？」',
      },
    ],

    /** 01Fで「閉扉」を押してリミッター解除・B1Fへ急降下する瞬間の警報 */
    floor1BreakthroughAlert: {
      toastTitle: '異常警報：1階停止回路の破断',
      toastMessage: '強制負荷により1階制御回路が焼損。指定外階層（B1F）へ滑落中。',
      subtitle:
        '『システム異常：1階停止制御回路の破断を検知。安全装置喪失。指定外階層（B1F）へ滑落中。』',
    },

    /** B1F到着後・手動開扉待機中のテキスト */
    b1fArrival: {
      subtitle:
        '「着いた。ここが地下B1Fの搬入口。操作盤の『開扉』を長押しして、シャッターを開けて。」',
      toastTitle: '警告：B1F 指定外階層到達',
      toastMessage: '封鎖区画（B1F）への進入を検知。扉の開放操作を厳禁とする。',
      doorOpenWarningSubtitle:
        '『警告：指定外階層（B1F）の搬出口開放を検知。直ちに閉鎖しろ。通信エラー』',
      doorOpenWarningToastTitle: 'システム警告：通信エラー',
      doorOpenWarningToastMessage:
        '封鎖区画の扉開放を検知。直ちに閉鎖しろ。通信系統異常。',
    },

    /**
     * TRUE END 脱出シーケンス：B1F扉100%開放後（夜風と街灯の夜景を背景にタップ進行）
     */
    buildTrueB1FEscapeLines: (): TapDialogueLine[] => [
      {
        id: 'b1f-escape-1',
        speakerLabel: '管理室 システム・通信遮断',
        speakerType: 'SYSTEM',
        text: '『致命的エラー：昇降機第十五號の監視回線が焼損しました。制御権を……』',
      },
      {
        id: 'b1f-escape-2',
        speakerLabel: '元検閲官の女性',
        speakerType: 'WOMAN',
        text: '「切れた。もう、ここから呼び戻す声は届かない。」',
      },
      {
        id: 'b1f-escape-3',
        speakerLabel: '主人公',
        speakerType: 'PROTAGONIST',
        text: '重い鋼鉄の扉とシャッターが開ききった。冷たい外の空気が入ってくる。アスファルトの先に、深夜の街灯が並んでいる。',
      },
      {
        id: 'b1f-escape-4',
        speakerLabel: '元検閲官の女性',
        speakerType: 'WOMAN',
        text: '「行きましょう。振り返らないで。管理室がまた次の誰かを、15階へ配属する前に。」',
      },
      {
        id: 'b1f-escape-5',
        speakerLabel: '主人公',
        speakerType: 'NARRATION',
        text: '敷居を跨ぐ。彼女の背中を追って、夜の通りへ出た。背後で鉄扉の音が遠ざかっていく。',
      },
    ],

    /**
     * 通常ルート 01F 到着：彼女を拒否・処分した場合の1F開扉プロンプト
     */
    buildNormal1FArrival: (shiftCount: number) => ({
      subtitle: `『1階到達を確認。扉を開放し、第${shiftCount}シフトを完了せよ。（開扉を長押し）』`,
      toastTitle: '管理室通達：1F 到達確認',
      toastMessage: `『1階到達を確認。扉を開放し、第${shiftCount}シフトを完了せよ。』`,
    }),

    /**
     * NORMAL END ループシーケンス：1F扉100%開放後のタップ進行モノローグ
     * 最終行タップ後、強制閉扉 → 1F→15F高速巻き戻し → 検閲業務評価表へ遷移する。
     */
    buildNormal1FLoopLines: (shiftCount: number): TapDialogueLine[] => [
      {
        id: '1f-loop-1',
        speakerLabel: '管理室 アナウンス',
        speakerType: 'SYSTEM',
        text: `『1階到達を確認。第${shiftCount}シフトの検閲業務を完了とする。』`,
      },
      {
        id: '1f-loop-2',
        speakerLabel: '主人公',
        speakerType: 'PROTAGONIST',
        text: 'これで勤務は終わったはずだった。だが開いた扉の向こうにあったのは、今乗っているのと同じ薄暗いエレベーターの箱だった。',
      },
      {
        id: '1f-loop-3',
        speakerLabel: '主人公',
        speakerType: 'PROTAGONIST',
        text: '合わせ鏡のように奥へ続く無人のかご。その一番奥に、真新しい制服を着た自分が立っていた。',
      },
      {
        id: '1f-loop-4',
        speakerLabel: '管理室 システム',
        speakerType: 'SYSTEM',
        text: `『規律への従順性を確認。表層記憶を消去し、次シフト（${formatShiftCode(
          shiftCount + 1
        )}・15F）への即時再配属を実行する。』`,
      },
    ],
  },

  /**
   * ============================================================================
   * 7. リザルト画面テキスト（通常エンド「検閲業務評価表」＆ トゥルーエンド）
   * ============================================================================
   */
  evaluationSheet: {
    issuerLabel: '管理室 保安統制課　勤務実績監査記録',
    documentTitle: '第十五號昇降機 検閲業務評価表',
    stampText: '監査確定',
    coldDirectiveQuote:
      '『規律への従順性を確認。記憶処理および次シフト（15F）への即時再配属を実行する。』',
    auditFootnote:
      '※注記：当該係員の表層記憶は15階転送プロセス中に自動洗浄される。未確認紙片・閉鎖区画に関する記憶保持は許容されない。',
    reassignButtonLabel: (nextShiftCount: number) =>
      `次シフトへ（再配属：${formatShiftCode(nextShiftCount)}）`,
    rankDefinitions: {
      S: {
        grade: 'S' as EvaluationRank,
        classification: '特級適合・完全服従',
        verdict:
          '『全検閲工程を無過失・苦情0件で完遂。システムに対する絶対的な服従性を確認した。優良要員として直ちに次シフト（15F）へ再投入する。』',
      },
      A: {
        grade: 'A' as EvaluationRank,
        classification: '規程適合・継続運用可',
        verdict:
          '『規定基準を充足。わずかな判断誤差は許容範囲内であり、精神損耗も軽微である。記憶処理のうえ次シフト（15F）へ再配属する。』',
      },
      B: {
        grade: 'B' as EvaluationRank,
        classification: '基準下限・要監視措置',
        verdict:
          '『複数の過失および苦情累積を記録。業務精度の低下が見られるものの、代替要員到着まで記憶初期化のうえ次シフト（15F）へ再配属する。』',
      },
      C: {
        grade: 'C' as EvaluationRank,
        classification: '損耗著明・限界稼働域',
        verdict:
          '『著しい業務不適合および精神摩耗を確認。本来は廃棄処分の対象だが、欠員補充のため記憶リセットのうえ次シフト（15F）へ送り込む。』',
      },
    },
  },

  trueEndResult: {
    headerLabel: '地下B1F 搬入口　監視回線遮断',
    title: '夜の街へ',
    stampText: '逃走成功',
    description:
      '1階の停止回路を踏み抜いて地下B1F搬入口へ抜け、二人は深夜の通りへ出た。振り返っても、第十五號昇降機の鉄扉は暗いまま動かない。',
    playAgainButton: '15階からやり直す',
  },
} as const;

/**
 * 検閲結果に基づく総合評価ランク（S / A / B / C）算出ヘルパー
 */
export function evaluateShiftPerformance(params: {
  sanity: number;
  maxSanity: number;
  complaints: number;
  boardedSafeCount: number;
  repelledThreatCount: number;
}): {
  rank: EvaluationRank;
  classification: string;
  verdict: string;
  processedTotal: number;
} {
  const { sanity, maxSanity, complaints, boardedSafeCount, repelledThreatCount } =
    params;
  const processedTotal = boardedSafeCount + repelledThreatCount;
  const sanityLost = Math.max(0, maxSanity - sanity);
  const totalMistakes = sanityLost + complaints;

  let rank: EvaluationRank;
  if (totalMistakes === 0 && processedTotal >= 10) {
    rank = 'S';
  } else if (totalMistakes <= 1 && sanity >= 2 && complaints <= 1) {
    rank = 'A';
  } else if (totalMistakes <= 3) {
    rank = 'B';
  } else {
    rank = 'C';
  }

  const def = STORY_TEXTS.evaluationSheet.rankDefinitions[rank];
  return {
    rank,
    classification: def.classification,
    verdict: def.verdict,
    processedTotal,
  };
}
