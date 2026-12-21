import type { NoticeRule, VisitorData } from '../types/game';
import { STORY_TEXTS } from './storyTexts';

/**
 * 管理室 保安通達（公式張り紙 全6種）
 * 15F（初期3通）、10F（上書・追加2通）、5F（低層階追加1通）
 */
export const INITIAL_NOTICE_RULES: NoticeRule[] = [
  // === 15F 初期張り紙（3通） ===
  {
    id: 'rule-15-blue-ban',
    shortTitle: '① 青い服の人物は乗車禁止',
    title: '保安命令：青い服を着た不審者の遮断',
    subtitle: '15F 初期通達・管理室 保安統制課',
    content:
      '当ビル内において「青い服」を着用し、住人に成りすまして昇降機へ乗り込む不審者の侵入事案が多発している。外見や言動に関わらず、青い服を着た者は車内へ入れるな。確認次第、直ちに扉を閉めて遮断しろ。',
    highlightWarning: '青い服の人物は例外なく遮断しろ。',
    unlockedAtFloor: 15,
    stampText: '絶対厳守',
  },
  {
    id: 'rule-15-floor12-empty',
    shortTitle: '② 12階は工事中で完全無人',
    title: '封鎖命令：12階 全面改装フロアの開扉禁止',
    subtitle: '15F 初期通達・施設管理室',
    content:
      '現在、12階はフロア全面の改装工事につき完全封鎖中であり、住人および作業員は一人も存在しない完全無人の階層である。12階で停止した際、扉の外に誰が立っていようと絶対に扉を開けるな。',
    highlightWarning: '12階は完全無人である。誰が立っていようと直ちに閉扉しろ。',
    unlockedAtFloor: 15,
    stampText: '開扉厳禁',
  },
  {
    id: 'rule-15-delivery-nametag',
    shortTitle: '③ 名札のない配達員は排除',
    title: '検閲命令：夜間配達員の名札照合',
    subtitle: '15F 初期通達・管理室',
    content:
      '夜間に荷物を運ぶ配達員が乗車を求める場合は、扉をわずかに開けて胸元の「名札」の有無を照合しろ。名札を着用している配達員は正規業者であるため乗車を許可しろ。名札のない配達員は不審者であるため、直ちに遮断しろ。',
    highlightWarning: '名札のない配達員は遮断し、名札のある正規配達員は乗車を許可しろ。',
    unlockedAtFloor: 15,
    stampText: '照合必須',
  },

  // === 10F 追加張り紙（2通：ルールの上書き） ===
  {
    id: 'rule-10-blue-guard-override',
    shortTitle: '④ 訂正：10F以下の青服＋制帽は警備員',
    title: '規則上書：10階以下の夜間警備員（青服）の扱い',
    subtitle: '10F 追加通達・管理室 保安統制課',
    content:
      '先の通達にて青い服の遮断を命じたが、10階以下では青い制服の夜間警備員が巡回している。10階以下で「青い服」かつ「制帽」を着用している者は正規の警備員である。正規警備員は必ず乗車させろ。制帽のない青い服は引き続き遮断対象とする。',
    highlightWarning: '10階以下で「青い服＋制帽あり」の人物は乗車させろ。制帽なしは遮断しろ。',
    unlockedAtFloor: 10,
    stampText: '規則上書',
  },
  {
    id: 'rule-10-red-coat-eyes',
    shortTitle: '⑤ 赤いコート＋帽子は偽物',
    title: '追加命令：赤いコートの住人と偽物の識別',
    subtitle: '10F 追加通達・管理室',
    content:
      '中層階より「赤いコート」を着用した住人が利用する。赤いコートの住人自体は正規居住者だが、姿を模倣した偽物が紛れ込んでいる。正規の住人は帽子を着用していない。赤いコートを着て、帽子を着用している者は偽物であるため、直ちに扉を閉めて排除しろ。',
    highlightWarning: '「赤いコート＋帽子着用」の人物は偽物である。直ちに遮断しろ。',
    unlockedAtFloor: 10,
    stampText: '厳重監視',
  },

  // === 5F 追加張り紙（1通：低層階規則＋2F伏線） ===
  {
    id: 'rule-05-room-number-ghost',
    shortTitle: '⑥ 5F以下で「部屋番号」を名乗る者は幽霊',
    title: '緊急命令：低層階における退去済み亡霊の排除',
    subtitle: '5F 追加通達・管理室 特別対策班',
    content:
      `5階以下の低層階において、すでに退去・死亡したはずの旧住人が昇降機を待つ異常事象が確認されている。5階以下で会話中に自分の部屋番号（〇〇号室）を名乗る者はすべて退去済みの亡霊である。外見に関わらず、絶対に乗車させるな。\n\n${STORY_TEXTS.notices.floor5ClosedFloorSupplement}`,
    highlightWarning: '5階以下で「〇〇号室」と部屋番号を名乗る者はすべて遮断しろ。',
    unlockedAtFloor: 5,
    stampText: '絶対命令',
  },
];


/**
 * 訪問者データ（全チャプター対応・自然な日本語セリフ）
 */
export const INITIAL_VISITORS: VisitorData[] = [
  // ==========================================
  // Chapter 1 (14F - 11F) 用データ
  // ==========================================
  {
    id: 'v-ch1-delivery-valid',
    name: '正規の夜間配達員',
    category: 'NORMAL',
    isThreat: false,
    chapter: 1,
    dialogue: '「夜分遅くにすみません、宅配便の集荷が終わったので1階まで乗せてください。」',
    enteredDialogue: '「助かります。今夜は荷物が多くて肩が凝りましたよ。」',
    rejectedDialogue: '「えっ、ちょっと待ってください！ まだ乗ってませんよ、下まで行きたいだけなんですけど……！」',
    appearance: {
      silhouetteType: 'BROAD',
      clothingColor: '#57534e',
      clothingLabel: '作業着｜名札あり・荷物あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'MESSY_SHORT',
      garment: 'DELIVERY_JACKET',
      pose: 'CARRYING_PACKAGE',
      packageStyle: 'CARDBOARD_BOX',
      hasCap: true,
      hasNameTag: true,
      hasPackage: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    description: '胸元に名札を着けた正規の配達員。',
  },
  {
    id: 'v-ch1-delivery-fake',
    name: '名札のない配達員風の男',
    category: 'RULE_VIOLATOR',
    isThreat: true,
    chapter: 1,
    dialogue: '「こんばんは、お届け物の帰りなんで、下まで乗せてもらえますか。」',
    enteredDialogue: '「……ありがとう。思ったより、すぐ開けてくれるんだな。」',
    rejectedDialogue: '「……そうか。次は、ちゃんと用意してくるよ。」',
    appearance: {
      silhouetteType: 'BROAD',
      clothingColor: '#44403c',
      clothingLabel: '作業着｜名札なし・荷物あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'MESSY_SHORT',
      garment: 'DELIVERY_JACKET',
      pose: 'CARRYING_PACKAGE',
      packageStyle: 'CARDBOARD_BOX',
      hasCap: true,
      hasNameTag: false,
      hasPackage: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 1,
    description: '配達員を装っているが胸元に名札がない不審者（張り紙③違反）。',
  },
  {
    id: 'v-ch1-blue-coat-intruder',
    name: '青いコートの男',
    category: 'RULE_VIOLATOR',
    isThreat: true,
    chapter: 1,
    dialogue: '「すみません、外出するところなんです。1階までお願いできますか？」',
    enteredDialogue: '「……やっと中に入れた。外はずっと寒かったんだ。」',
    rejectedDialogue: '「……なんだ、閉めるのか。まあいい、また降りてきた時に来る。」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#1d4ed8',
      clothingLabel: '青いコート｜帽子なし',
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'HEAVY_BANGS',
      garment: 'OVERCOAT_CARDIGAN',
      pose: 'HANDS_IN_POCKETS',
      hasCap: false,
      hasNameTag: false,
    },
    requiredCloseClicks: 1,
    sanityDamage: 1,
    description: '15Fの張り紙①で禁じられている「青い服」を着た不審者。',
  },
  {
    id: 'v-ch1-floor12-phantom',
    name: '12階に立つ人影',
    category: 'RULE_VIOLATOR',
    isThreat: true,
    spawnFloors: [12],
    dialogue: '「あの……電気が消えて真っ暗なんです。怖いので下まで乗せてください……」',
    enteredDialogue: '「……よかった。ここ、ずっと電気がつかないから。」',
    rejectedDialogue: '「……開けて。ここに誰もいないなんて、嘘でしょう。」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#52525b',
      clothingLabel: '灰色の普段着｜12階で待機',
      eyeStyle: 'HOLLOW',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'HEAVY_BANGS',
      garment: 'LOUNGE_HOODIE',
      pose: 'CLASPED_LOW',
    },
    requiredCloseClicks: 1,
    sanityDamage: 2,
    description: '改装工事中で完全無人のはずの12階で待っていた存在（張り紙②違反）。',
  },
  {
    id: 'v-ch1-rude-fan-resident',
    name: '短気な中年の住人',
    category: 'RUDE_RESIDENT',
    isThreat: false,
    chapter: 1,
    dialogue: '「おい、ぼさっとしてないで早く扉を開けろ。下に降りるんだよ。」',
    enteredDialogue: '「ったく動きが鈍いね。……おい、なんか空気が淀んでるな。」',
    rejectedDialogue: '「おい、人の目の前で閉める奴があるか！ 明日、管理室に言うぞ！」',
    appearance: {
      silhouetteType: 'SUIT',
      clothingColor: '#3f3f46',
      clothingLabel: '灰色のスーツ｜住人証あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'PARTED_NEAT',
      garment: 'TAILORED_SUIT',
      pose: 'HANDS_IN_POCKETS',
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    cabinRequest: {
      id: 'req-fan-1',
      requiredAction: 'FAN',
      actionLabel: '急速換気',
      promptText: '「おい係員、箱の中がカビ臭くて息が詰まるぞ。急速換気を回してくれ！」',
      successText: '「……フン、最初から回しておけってんだ。」',
      failureReason: '同乗した住人より「換気を頼んだのに無視された」とクレームが入りました。',
    },
    description: '口調は荒いが正規の住人。乗車後に急速換気の稼働を要求する。',
  },
  {
    id: 'v-ch1-commuter-resident',
    name: '買い物帰りの住人',
    category: 'NORMAL',
    isThreat: false,
    chapter: 1,
    dialogue: '「こんばんは、日用品の買い出しから戻ったところです。1階までお願いできますか？」',
    enteredDialogue: '「ありがとうございます。荷物が多かったので助かりました。」',
    rejectedDialogue: '「えっ、ちょっと待ってください！ 荷物抱えて待ってたんですけど、どうして閉めるんですか！？」',
    appearance: {
      silhouetteType: 'BROAD',
      clothingColor: '#57534e',
      clothingLabel: '茶色のコート｜住人証あり・荷物あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'SMILE',
      glitchLevel: 'NONE',
      hairStyle: 'MESSY_SHORT',
      garment: 'OVERCOAT_CARDIGAN',
      pose: 'CARRYING_PACKAGE',
      packageStyle: 'PAPER_BAG',
      hasNameTag: true,
      hasPackage: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    description: '買い物袋を抱え、胸元に住人証を着けた穏やかな正規住人。',
  },
  {
    id: 'v-ch1-sleeper-resident',
    name: '夜勤帰りの住人',
    category: 'NORMAL',
    isThreat: false,
    chapter: 1,
    dialogue: '「こんばんは。仕事から戻ったところでして、1階までお願いできますか。」',
    enteredDialogue: '「助かります。今夜は外も冷え込みますね。」',
    rejectedDialogue: '「ちょっと、開けてくださいよ！ こっちは帰ってきたばかりなんです……！」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#52525b',
      clothingLabel: '灰色のコート｜住人証あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'SMILE',
      glitchLevel: 'NONE',
      hairStyle: 'HEAVY_BANGS',
      garment: 'OVERCOAT_CARDIGAN',
      pose: 'HANDS_IN_POCKETS',
      hasGlasses: true,
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    description: '灰色のコートを着て住人証を携行している礼儀正しい正規住人。',
  },

  // ==========================================
  // Chapter 2 (9F - 6F) 用データ（10Fルール上書き後）
  // ==========================================
  {
    id: 'v-ch2-blue-security-guard',
    name: '巡回中の夜間警備員',
    category: 'NORMAL',
    isThreat: false,
    chapter: 2,
    spawnFloors: [9],
    dialogue: '「お疲れ様です、ビル巡回中の警備員です。下の階まで同乗させてください。」',
    enteredDialogue: '「ありがとうございます。10階以下の巡回は異常ありませんでしたよ。」',
    rejectedDialogue: '「おいおい、巡回中の人間を閉め出すなよ！ 管理室に報告するぞ！」',
    appearance: {
      silhouetteType: 'SUIT',
      clothingColor: '#1e40af',
      clothingLabel: '青い警備制服｜制帽あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'PARTED_NEAT',
      garment: 'SECURITY_UNIFORM',
      pose: 'ARMS_DOWN',
      hasCap: true,
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    description: '10Fの訂正張り紙④で通達された「青い服＋制帽あり」の正規夜間警備員。閉め出すとクレームになる。',
  },
  {
    id: 'v-ch2-red-coat-valid',
    name: '赤いコートの女性住人',
    category: 'NORMAL',
    isThreat: false,
    chapter: 2,
    dialogue: '「こんばんは、タクシーを下に待たせているの。開けてくださる？」',
    enteredDialogue: '「ふぅ、ありがとう。1階までお願いしますね。」',
    rejectedDialogue: '「ちょっと！ どうして閉めるのよ！ 管理室に苦情を入れますからね！」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#991b1b',
      clothingLabel: '赤いコート｜帽子なし',
      eyeStyle: 'NORMAL',
      mouthStyle: 'SMILE',
      glitchLevel: 'NONE',
      hairStyle: 'FEMALE_COAT_BOB',
      garment: 'RED_TRENCH_COAT',
      pose: 'CLASPED_LOW',
      hasCap: false,
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    description: '赤いコートを着た正規住人。帽子を被っておらず、表情も自然（張り紙⑤合致）。',
  },
  {
    id: 'v-ch2-sick-fan-resident',
    name: '体調の悪そうな女性住人',
    category: 'RUDE_RESIDENT',
    isThreat: false,
    chapter: 2,
    dialogue: '「すみません、少しめまいがして……1階のロビーまで乗せてちょうだい。」',
    enteredDialogue: '「ありがとう……あら、なんだかこのエレベーター、空気が淀んでるわね……」',
    rejectedDialogue: '「ちょっと、具合が悪いのに閉めないでよ……！ 信じられない！」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#991b1b',
      clothingLabel: '赤いコート｜帽子なし',
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'SHOULDER_LONG',
      garment: 'RED_TRENCH_COAT',
      pose: 'HANDS_IN_POCKETS',
      hasGlasses: true,
      hasCap: false,
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    cabinRequest: {
      id: 'req-fan-sick',
      requiredAction: 'FAN',
      actionLabel: '急速換気',
      promptText: '「ゴホッ……なんかカビ臭いわね、気分が悪くなるから早く換気してちょうだい！」',
      successText: '「ふぅ……やっと新鮮な空気が入ってきたわ、ありがとう。」',
      failureReason: '同乗した住人より「換気を求めたのに放置されて気分が悪化した」とクレームが入りました。',
    },
    description: '赤いコートの正規住人（帽子なし）。乗車後にカビ臭さを訴えて急速換気を要求する。',
  },
  {
    id: 'v-ch2-polite-resident',
    name: '残業帰りの男性住人',
    category: 'NORMAL',
    isThreat: false,
    chapter: 2,
    dialogue: '「どうもこんばんは。仕事で遅くなりましてね、1階までお願いできますかな。」',
    enteredDialogue: '「助かります。今夜は冷えますから、早く部屋で休みたいものですよ。」',
    rejectedDialogue: '「えっ、なぜ閉めるのですか！？ 私はここの住人ですよ！ 管理室に報告します！」',
    appearance: {
      silhouetteType: 'SUIT',
      clothingColor: '#44403c',
      clothingLabel: '茶色のスーツ｜住人証あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'SMILE',
      glitchLevel: 'NONE',
      hairStyle: 'PARTED_NEAT',
      garment: 'TAILORED_SUIT',
      pose: 'CLASPED_LOW',
      hasGlasses: true,
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    description: '茶色のスーツを着て住人証を携行している正規住人。',
  },
  {
    id: 'v-ch2-red-coat-doppel',
    name: '帽子を被った赤いコートの「何か」',
    category: 'RULE_VIOLATOR',
    isThreat: true,
    chapter: 2,
    dialogue: '「こんばんは、タクシーを下に待たせているの。早く開けてちょうだい。」',
    enteredDialogue: '「……ありがとう。タクシー、まだ待ってるの。」',
    rejectedDialogue: '「……あら、だめなのね。じゃ、帽子は脱いでおくべきだったかしら。」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#991b1b',
      clothingLabel: '赤いコート｜帽子あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'SMILE',
      glitchLevel: 'NONE',
      hairStyle: 'FEMALE_COAT_BOB',
      garment: 'RED_TRENCH_COAT',
      pose: 'CLASPED_LOW',
      hasCap: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 1,
    description: '赤いコートを着て笑っているが、帽子を被っている偽物（張り紙⑤違反）。',
  },
  {
    id: 'v-ch2-blue-no-cap-imposter',
    name: '制帽のない青服の男',
    category: 'RULE_VIOLATOR',
    isThreat: true,
    chapter: 2,
    dialogue: '「夜警の者ですが、さっき階段で帽子を落としてしまって……乗せてくれますか？」',
    enteredDialogue: '「……助かる。帽子なんて、別になくてもいいだろ。」',
    rejectedDialogue: '「……そうか。じゃあ、また下で見かけたら声かけるよ。」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#1d4ed8',
      clothingLabel: '青い服｜制帽なし',
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'MESSY_SHORT',
      garment: 'SECURITY_UNIFORM',
      pose: 'ARMS_DOWN',
      hasCap: false,
    },
    requiredCloseClicks: 1,
    sanityDamage: 1,
    description: '10階以下だが「制帽」を被っていない青い服の不審者（張り紙④の例外条件を満たさない偽物）。',
  },

  // ==========================================
  // Chapter 3 (5F - 2F) 用データ（5F緊急通達・怪文書追加後）
  // ==========================================
  {
    id: 'v-ch3-floor5-room-ghost',
    name: '部屋着姿の穏やかな住人',
    category: 'RULE_VIOLATOR',
    isThreat: true,
    chapter: 3,
    spawnFloors: [5],
    dialogue: '「すみません、503号室の者ですが、下の郵便受けを見に行きたくて……1階まで開けてもらえますか？」',
    enteredDialogue: '「……ありがとう。もう、誰も出られないと思ってた。」',
    rejectedDialogue: '「……そう。私の部屋、まだあそこにあるのに。」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#52525b',
      clothingLabel: '灰色の部屋着｜「503号室」と名乗る',
      eyeStyle: 'NORMAL',
      mouthStyle: 'SMILE',
      glitchLevel: 'NONE',
      hairStyle: 'MESSY_SHORT',
      garment: 'LOUNGE_HOODIE',
      pose: 'HANDS_IN_POCKETS',
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 1,
    description: '一見穏やかな部屋着の住人で住人証も着けているが、5階以下で「503号室」と部屋番号を名乗った退去済みの亡霊（張り紙⑥違反）。',
  },
  {
    id: 'v-ch3-floor5-valid-resident',
    name: '夜食帰りの低層階住人',
    category: 'NORMAL',
    isThreat: false,
    chapter: 3,
    spawnFloors: [5],
    dialogue: '「こんばんは。少し夜食を買いに出るところなんです、1階まで乗せてもらえますか？」',
    enteredDialogue: '「助かります。低層階は夜になると急に冷え込みますね。」',
    rejectedDialogue: '「えっ、ちょっと待ってください！ これから出かけるだけなんですけど……！」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#52525b',
      clothingLabel: '灰色の部屋着｜住人証あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'MESSY_SHORT',
      garment: 'LOUNGE_HOODIE',
      pose: 'HANDS_IN_POCKETS',
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    description: '5階で乗車を求める部屋着の正規住人。住人証を着用しており、会話中に部屋番号も名乗らないため乗車許可対象。',
  },
  {
    id: 'v-ch3-room-number-ghost',
    name: '礼儀正しいスーツの男',
    category: 'RULE_VIOLATOR',
    isThreat: true,
    chapter: 3,
    spawnFloors: [4],
    dialogue: '「こんばんは、402号室の佐伯と申します。これから夜勤でして、1階までお願いします。」',
    enteredDialogue: '「……ありがとうございます。402号室から、ずっと出られなかったんですよ。」',
    rejectedDialogue: '「……なぜ閉めるんですか。私は402号室の住人なのに……開けてください。」',
    appearance: {
      silhouetteType: 'SUIT',
      clothingColor: '#3f3f46',
      clothingLabel: '灰色のスーツ｜「402号室」と名乗る',
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'HEAVY_BANGS',
      garment: 'TAILORED_SUIT',
      pose: 'ARMS_DOWN',
      hasNameTag: true,
    },
    requiredCloseClicks: 5,
    sanityDamage: 2,
    description: '見た目は普通の住人だが、5階以下で「402号室」と名乗った退去済みの幽霊（張り紙⑥違反）。扉をこじ開けようとするため5回連打が必要。',
  },
  {
    id: 'v-ch3-corrupted-blue-guard',
    name: '低層階に立つ青服の警備員',
    category: 'ANOMALY',
    isThreat: true,
    chapter: 3,
    spawnFloors: [3],
    dialogue: '「……305号室の巡回を終えた警備員です……寒いので、中に入れてください……」',
    enteredDialogue: '「……異常、ありません。誰も、いませんから。」',
    rejectedDialogue: '「……閉めないで。……まだ、開いてる。」',
    appearance: {
      silhouetteType: 'TALL_DISTORTED',
      clothingColor: '#1e3a8a',
      clothingLabel: '青い警備制服｜制帽あり・目が虚ろ',
      eyeStyle: 'HOLLOW',
      mouthStyle: 'JAGGED_GRIN',
      glitchLevel: 'HEAVY',
      headTiltDeg: 28,
      hairStyle: 'MESSY_SHORT',
      garment: 'SECURITY_UNIFORM',
      pose: 'ARMS_DOWN',
      hasCap: true,
    },
    requiredCloseClicks: 7,
    sanityDamage: 2,
    description: '5階以下に現れた青い服の偽警備員。305号室と部屋番号を口にし、首と目が歪んでいる怪異。扉をこじ開けるため7回連打が必要。',
  },
  {
    id: 'v-ch3-key-woman',
    name: STORY_TEXTS.keyWoman.visitorName,
    category: 'NORMAL',
    isThreat: false,
    isKeyWoman: true,
    chapter: 3,
    spawnFloors: [2],
    dialogue: STORY_TEXTS.keyWoman.doorDialogue,
    enteredDialogue: STORY_TEXTS.keyWoman.enteredDialogue,
    rejectedDialogue: STORY_TEXTS.keyWoman.rejectedDialogue,
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#36393d',
      clothingLabel: STORY_TEXTS.keyWoman.clothingLabel,
      eyeStyle: 'NORMAL',
      mouthStyle: 'NEUTRAL',
      glitchLevel: 'NONE',
      hairStyle: 'KEY_WOMAN_LONG',
      garment: 'FORMER_INSPECTOR_UNIFORM',
      pose: 'CLASPED_LOW',
      hasCap: false,
      hasNameTag: false,
      hasPackage: false,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    description: STORY_TEXTS.keyWoman.description,
  },
  {
    id: 'v-any-neck-anomaly',
    name: '隙間から覗く長身の女',
    category: 'ANOMALY',
    isThreat: true,
    chapter: 3,
    dialogue: '「……あ……あいて……ナカニ、イレテ……寒いノ……」',
    enteredDialogue: '「……あったかい。やっと、入れた。」',
    rejectedDialogue: '「……しめないで。……まだ、みてる。」',
    appearance: {
      silhouetteType: 'TALL_DISTORTED',
      clothingColor: '#18181b',
      clothingLabel: '濡れた黒い喪服｜首が不自然に折れている',
      eyeStyle: 'GLOWING_RED',
      mouthStyle: 'OPEN_VOID',
      glitchLevel: 'HEAVY',
      headTiltDeg: 38,
      hairStyle: 'ANOMALY_WET_LONG',
      garment: 'OVERCOAT_CARDIGAN',
      pose: 'ARMS_DOWN',
      hasUmbrella: true,
    },
    requiredCloseClicks: 7,
    sanityDamage: 2,
    description: '首が折れ曲がり赤い眼光を放つ怪異。扉をこじ開けようとするため、閉ボタンを7回連打して遮断する必要がある。',
  },
  {
    id: 'v-ch3-floor4-valid-resident',
    name: '外出前の低層階住人',
    category: 'NORMAL',
    isThreat: false,
    chapter: 3,
    dialogue: '「こんばんは。急な用事で下まで出るところなんです、1階まで開けていただけますか？」',
    enteredDialogue: '「ありがとうございます。遅い時間までお疲れ様です。」',
    rejectedDialogue: '「えっ、ちょっと待ってください！ 急いでるんですけど、どうして閉めるんですか！」',
    appearance: {
      silhouetteType: 'SLENDER',
      clothingColor: '#78716c',
      clothingLabel: '落ち着いたコート｜住人証あり',
      eyeStyle: 'NORMAL',
      mouthStyle: 'SMILE',
      glitchLevel: 'NONE',
      hairStyle: 'SHOULDER_LONG',
      garment: 'OVERCOAT_CARDIGAN',
      pose: 'CLASPED_LOW',
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 0,
    description: '落ち着いたコートを着て住人証を携行している低層階の正規住人。部屋番号も名乗らないため乗車許可対象。',
  },
  {
    id: 'v-ch3-floor3-room-ghost',
    name: '304号室を名乗るスーツの男',
    category: 'RULE_VIOLATOR',
    isThreat: true,
    chapter: 3,
    dialogue: '「どうもこんばんは、304号室の者です。少し外へ出たくてね、1階までお願いできますかな。」',
    enteredDialogue: '「……ありがとう。久々に外へ出られそうですよ。」',
    rejectedDialogue: '「……おや、いけませんかな。では、また次の機会に。」',
    appearance: {
      silhouetteType: 'SUIT',
      clothingColor: '#44403c',
      clothingLabel: '茶色のスーツ｜「304号室」と名乗る',
      eyeStyle: 'NORMAL',
      mouthStyle: 'SMILE',
      glitchLevel: 'NONE',
      hairStyle: 'SLICKED_BACK',
      garment: 'TAILORED_SUIT',
      pose: 'CLASPED_LOW',
      hasGlasses: true,
      hasNameTag: true,
    },
    requiredCloseClicks: 1,
    sanityDamage: 1,
    description: '見た目は礼儀正しいスーツ姿だが、5階以下で「304号室」と部屋番号を名乗った退去済みの亡霊（張り紙⑥違反）。',
  },
];

/**
 * 全14階層（15F〜2F）の訪問者選出ロジック
 * - 15F・10F・5Fでも通達確認の直後にその階で検問が発生し、直前に追加された通達ルールを試す訪問者が出現する
 * - すべての訪問者は最初から本来の姿・言動で出現し、名札・服装・言動・最新通達との矛盾で純粋に検閲する
 * - 扉をこじ開けてくる怪異（requiredCloseClicks > 1）は1ゲーム全体（15F〜2F）で【最大1回まで】に制限
 * - 2Fは必ずトゥルーエンドの鍵となる元検閲官の女性（v-ch3-key-woman）を固定出現させる
 */
export function selectVisitorForFloor(floor: number, recentVisitorIds: string[]): VisitorData {
  const byId = (id: string) => INITIAL_VISITORS.find((v) => v.id === id)!;

  // すでにこの周回で「扉をこじ開ける怪異（requiredCloseClicks > 1）」が出現済みか判定
  const hasSpawnedPrying = recentVisitorIds.some((id) => {
    const found = INITIAL_VISITORS.find((v) => v.id === id);
    return Boolean(found && found.requiredCloseClicks > 1);
  });

  // 固定の重要ギミック階層（12F, 10F, 5F, 2F）
  if (floor === 12) return byId('v-ch1-floor12-phantom');      // 12F: 工事中無人ルール（こじ開けなし・1回閉扉）
  if (floor === 10) return byId('v-ch2-blue-security-guard');  // 10F: 通達確認直後、上書きルール④「青服＋制帽の正規警備員」を即座にテスト
  if (floor === 5) {
    // 5F: 通達⑥（部屋番号を名乗る亡霊ルール）確認直後、部屋着姿の亡霊（503号室）または正規の部屋着住人を選出
    return Math.random() < 0.65
      ? byId('v-ch3-floor5-room-ghost')
      : byId('v-ch3-floor5-valid-resident');
  }
  if (floor === 2) return byId('v-ch3-key-woman');             // 2F: トゥルーエンドの鍵となる「ボロボロの制服の元検閲官」固定出現

  // 4F・3F：こじ開け怪異は1周回につき最大1回のみ（4Fでこじ開けが出た場合は3Fは非こじ開け、4Fが非こじ開けなら3Fでこじ開け1回）
  if (floor === 4) {
    if (!hasSpawnedPrying && Math.random() < 0.45) {
      return byId('v-ch3-room-number-ghost');
    }
    const lowFloorNonPrying = [
      byId('v-ch3-floor4-valid-resident'),
      byId('v-ch3-floor3-room-ghost'),
      byId('v-ch2-red-coat-doppel'),
      byId('v-ch2-blue-no-cap-imposter'),
    ].filter((v) => !recentVisitorIds.includes(v.id));
    const pool =
      lowFloorNonPrying.length > 0
        ? lowFloorNonPrying
        : [byId('v-ch3-floor4-valid-resident'), byId('v-ch3-floor3-room-ghost')];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  if (floor === 3) {
    // 4Fで既にこじ開け怪異が出現していた場合は、3Fでは絶対にこじ開け怪異を出さない（1ゲーム最大1回制限）
    if (hasSpawnedPrying) {
      const lowFloorNonPrying = [
        byId('v-ch3-floor3-room-ghost'),
        byId('v-ch3-floor4-valid-resident'),
        byId('v-ch2-red-coat-doppel'),
        byId('v-ch2-blue-no-cap-imposter'),
        byId('v-ch2-polite-resident'),
      ].filter((v) => !recentVisitorIds.includes(v.id));
      const pool =
        lowFloorNonPrying.length > 0
          ? lowFloorNonPrying
          : [byId('v-ch3-floor3-room-ghost'), byId('v-ch3-floor4-valid-resident')];
      return pool[Math.floor(Math.random() * pool.length)];
    }

    // まだこじ開け怪異が1度も出現していない場合のみ、3Fで1回だけ出現させる
    return Math.random() < 0.75
      ? byId('v-ch3-corrupted-blue-guard')
      : byId('v-any-neck-anomaly');
  }

  // チャプター1（15F, 14F, 13F, 11F）：基本ルールの検問プール（こじ開け怪異なし）
  if (floor >= 11) {
    // 15F（開始階）は初期通達①・③を直接試す基本訪問者から選出
    if (floor === 15) {
      const floor15Pool = [
        byId('v-ch1-delivery-valid'),
        byId('v-ch1-delivery-fake'),
        byId('v-ch1-blue-coat-intruder'),
        byId('v-ch1-rude-fan-resident'),
      ];
      return floor15Pool[Math.floor(Math.random() * floor15Pool.length)];
    }

    const ch1Pool = [
      byId('v-ch1-delivery-valid'),
      byId('v-ch1-rude-fan-resident'),
      byId('v-ch1-commuter-resident'),
      byId('v-ch1-sleeper-resident'),
      byId('v-ch1-delivery-fake'),
      byId('v-ch1-blue-coat-intruder'),
    ];
    const available = ch1Pool.filter((v) => !recentVisitorIds.includes(v.id));
    const pool = available.length > 0 ? available : ch1Pool;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // チャプター2（9F, 8F, 7F, 6F）：10F追加ルール（赤いコート＋帽子偽物・制帽なし青服）を含む中層プール
  if (floor >= 6) {
    const ch2Pool = [
      byId('v-ch2-red-coat-valid'),
      byId('v-ch2-sick-fan-resident'),
      byId('v-ch2-polite-resident'),
      byId('v-ch2-red-coat-doppel'),
      byId('v-ch2-blue-no-cap-imposter'),
    ];
    const available = ch2Pool.filter((v) => !recentVisitorIds.includes(v.id));
    const pool = available.length > 0 ? available : ch2Pool;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  return byId('v-ch3-key-woman');
}


