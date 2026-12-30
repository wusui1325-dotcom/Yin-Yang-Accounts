import { NightCaseData } from '../types/game';

export const NIGHT_5: NightCaseData = {
  nightIndex: 5,
  chapterTitle: '第五夜・青溪總清',
  dateLabel: '光緒廿七年 九月十五（中元餘朔）',
  weatherLabel: '子夜無月・鐘鼓自鳴',
  victimSummary: '青溪坳所有活人的名字同時滲出硃砂，而《青溪總簿》最末一頁赫然寫著「外鄉記帳先生」——總虧空三十六載，今夜必結。',
  openingLines: [
    {
      speakerId: 'narrator',
      speakerName: '終夜・宗祠帳房',
      text: '白晝再也沒有升起。青溪坳卡在暮色與子夜之間的青灰長夜裡，遠處祠堂鐘鼓無人自鳴，一聲沉過一聲。',
      sfx: 'clapper',
    },
    {
      speakerId: 'clerk',
      speakerName: '記帳先生（你）',
      portrait: './assets/char_clerk.png',
      text: '「《青溪總簿》翻到了最後一頁。書脊夾層裡掉出一張半焦殘頁，上頭記的不是別人——正是我自己的生辰八字。」',
      emotion: 'cold',
    },
    {
      speakerId: 'narrator',
      speakerName: '終局提示',
      text: '先與門外等候的最後兩人對話、勘驗焦黑暗帳殘頁，再回書案完成終極平帳。你的最終抉擇，將決定整座青溪坳與你自己的命運。',
    },
  ],
  locations: [
    {
      id: 'ledger_room',
      name: '宗祠帳房',
      subtitle: '焦黑暗頁出土處・前任殘影候著',
      background: './assets/scene_ledger_room.png',
      description: '書案上的香爐線香已燒至盡頭，一張半焦的黑邊宣紙靜靜躺在油燈旁邊。前任老帳房的虛影站在窗欞前，望著你。',
      npcIds: ['former_clerk'],
      relicId: 'relic_charred_page',
    },
    {
      id: 'village',
      name: '青溪村道（終夜）',
      subtitle: '全村空殼與倖存者的最後請求',
      background: './assets/scene_village_eerie.png',
      corruptedBackground: './assets/scene_village_eerie.png',
      description: '長街兩側紙燈籠慘青搖曳，林氏與村裡僅存的清醒之人隔著霧氣望向宗祠帳房，等待你落下最後一印。',
      npcIds: ['mother_final'],
    },
  ],
  npcs: {
    former_clerk: {
      id: 'former_clerk',
      name: '前任老帳房',
      title: '上一任掌帳人',
      portrait: './assets/char_former_clerk.png',
      greeting: [
        {
          speakerId: 'former_clerk',
          speakerName: '前任老帳房',
          portrait: './assets/char_former_clerk.png',
          text: '「到了最後一筆了。青溪坳二十年來靠借壽茍延殘喘，到今夜為止，連本帶利還欠陰司整整『三十六載』。你翻過那張焦黑殘頁了麼？」',
        },
      ],
      topics: [
        {
          id: 'n5_old_my_name',
          label: '質問為何帳尾會寫著我的生辰八字',
          unlocksClue: 'n5_clerk_is_collateral',
          lines: [
            {
              speakerId: 'former_clerk',
              speakerName: '前任老帳房',
              portrait: './assets/char_former_clerk.png',
              text: '「凡應聘進青溪坳做記帳先生的外鄉人，在踏過村口石牌坊、接過紫檀算盤那一刻，生辰就已經寫進了公帳抵押欄。只要帳一日不平，你的陽壽就會成為最後一筆填窟窿的本金。」',
              emotion: 'eerie',
            },
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「原來沈氏宗祠開出重金聘請外鄉帳房，從頭到尾請的都不是司帳——而是替全村背債的活人祭品。」',
              emotion: 'cold',
            },
          ],
        },
        {
          id: 'n5_old_four_paths',
          label: '詢問這筆三十六載大帳究竟有幾種解法',
          unlocksClue: 'n5_burn_secret',
          lines: [
            {
              speakerId: 'former_clerk',
              speakerName: '前任老帳房',
              portrait: './assets/char_former_clerk.png',
              text: '「若你照章蓋下『硃砂正印』，全村欠債之人一夜清零，你將接替我成為永不老死的鐵面陰差；若你再以『黑墨偏印』糊塗平帳，滿村人雖看似活著，從此卻再無影子與明日。」',
            },
            {
              speakerId: 'former_clerk',
              speakerName: '前任老帳房',
              portrait: './assets/char_former_clerk.png',
              text: '「……還有兩條路。其一是用你自己的壽元燈油『以身平帳』，換青溪坳清醒天明；其二則是趁總簿焦頁鬆動時，直接『打翻油燈火焚總簿』——我當年孤身一人失敗了，但這五夜你既已查明所有虧空，火或許真能燒透它。」',
              emotion: 'calm',
            },
          ],
        },
      ],
      confrontations: [
        {
          clueId: 'n5_charred_36',
          unlocksClue: 'n5_truth_unlocked',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「焦黑殘頁上把總數拆得明明白白：光緒七年本村未清本債 24 載，加上歷年各戶私借漏網之尾數 12 載，合共 36 載！老先生當年其實已把這筆總帳算平了，只差最後一步。」',
            },
            {
              speakerId: 'former_clerk',
              speakerName: '前任老帳房',
              portrait: './assets/char_former_clerk.png',
              text: '「不錯……算盤歸零之時，便是帳簿最脆弱的一瞬。去吧，回到書案前，做出你自己的結算。」',
              emotion: 'calm',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「去細看案頭那張焦黑暗帳殘頁，上頭藏著三十六載總虧空的明細。」',
    },
    mother_final: {
      id: 'mother_final',
      name: '林氏',
      title: '霧中守望者',
      portrait: './assets/char_mother.png',
      corruptedPortrait: './assets/char_mother_eerie.png',
      corruptAtAnomaly: 5,
      greeting: [
        {
          speakerId: 'mother_final',
          speakerName: '霧中・林氏',
          portrait: './assets/char_mother.png',
          text: '「先生……村裡好多人已經站著不動、只會重複報自己的生辰了。這場沒完沒了的陰霧，今晚真的能散嗎？」',
          anomalyText: '「先生，青溪坳合村三百口，收支尚欠三十六載。落個黑印罷，大家都在帳裡笑著呢……」',
          anomalyMin: 6,
        },
      ],
      topics: [
        {
          id: 'n5_mother_plea',
          label: '傾聽青溪坳活人的最後心聲',
          unlocksClue: 'n5_villager_plea',
          lines: [
            {
              speakerId: 'mother_final',
              speakerName: '霧中・林氏',
              portrait: './assets/char_mother.png',
              text: '「二十年前那場瘟疫，祖輩們為了活下去簽了這張吃人契，結果生下來的後代一個個全被困在山坳裡。無論你今晚怎麼落印……只求給我們一個痛快，別再讓死人拖著活人算帳了。」',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「我什麼也不懂了，先生……天快亮了，還是永遠不會亮了？」',
    },
  },
  relics: {
    relic_charred_page: {
      id: 'relic_charred_page',
      name: '焦黑暗帳殘頁',
      subtitle: '前任老帳房藏於書脊夾層之真帳尾',
      image: './assets/relic_charred_page.png',
      intro: '一張四邊焦黑捲曲的舊宣紙，殘留著前任當年焚帳的煙燻與深暗硃砂批文。點擊細查。',
      hotspots: [
        {
          id: 'hs_ch_sum',
          label: '辨認焦邊總清明細',
          x: 46,
          y: 44,
          description: '焦跡未吞盡的硃砂數字清清楚楚：「光緒七年公契未銷本債廿四載 ＋ 歷戶私借餘虧十二載 ＝ 合共虧空三十六載」。',
          unlocksClue: 'n5_charred_36',
        },
        {
          id: 'hs_ch_name',
          label: '檢視最末行「擔保人」暗格',
          x: 62,
          y: 72,
          description: '頁尾印泥尚未乾透，赫然寫著：「本任司帳（外鄉記帳先生）——若總清未平，即刻勾銷其陽壽三十六載充抵。」',
          unlocksClue: 'n5_clerk_named',
        },
      ],
    },
  },
  requiredCluesForNight: ['n5_charred_36', 'n5_clerk_named'],
  clueCatalog: {
    n5_charred_36: {
      title: '焦頁總清三十六載明細',
      summary: '光緒七年公契餘債 24 載 ＋ 各戶私借尾虧 12 載 ＝ 總虧空 36 載。',
      source: '遺物勘驗',
    },
    n5_clerk_named: {
      title: '主角名列擔保死帳',
      summary: '總簿末頁明寫：若今夜未平帳，將直接抽走主角 36 載陽壽充抵。',
      source: '遺物勘驗',
    },
    n5_clerk_is_collateral: {
      title: '外鄉帳房皆為活人抵押',
      summary: '宗祠重金聘請外鄉記帳先生，實則是用來替合村公契背債的抵押人。',
      source: '前任口供',
    },
    n5_burn_secret: {
      title: '算盤歸零之焚帳契機',
      summary: '唯有算清三十六載總數的一瞬，總簿束縛最弱，可擇機以身平帳或火焚總簿。',
      source: '前任口供',
    },
    n5_truth_unlocked: {
      title: '總清全盤明朗',
      summary: '已徹底掌握青溪坳二十年陰陽總帳的來龍去脈。',
      source: '質詢前任',
    },
    n5_villager_plea: {
      title: '活人之最後祈求',
      summary: '林氏哀求無論如何給青溪坳一個了斷，別再讓死帳纏著活人。',
      source: '林氏口供',
    },
  },
  documents: [
    {
      id: 'n5_doc_ledger',
      tab: 'ledger',
      title: '《青溪總簿・終字總清頁》',
      subtitle: '務必開啟「鎖燈定字」壓住整頁幻象，查明最終總數',
      stampMark: '總清三十六載',
      lines: [
        {
          id: 'n5_l_total',
          label: '青溪坳・廿年總虧空',
          text: '【竄改幻象】本村收支兩清，請掌帳先生速蓋黑印續任。',
          hiddenCinnabar: '【燈定真跡】公契未銷本債「廿四載」＋歷戶私借餘虧「十二載」，合計總虧空「三十六載」！',
          mutatesWithoutLamp: true,
        },
        {
          id: 'n5_l_player',
          label: '抵押欄：外鄉記帳先生（你）',
          text: '光緒廿七年秋入青溪坳掌帳，歲俸銀二十兩。',
          hiddenCinnabar: '【燈定真跡】已入公帳活人擔保！若子夜前未平此三十六載，即刻抽盡掌帳陽壽抵債。',
          mutatesWithoutLamp: true,
        },
      ],
    },
    {
      id: 'n5_doc_genealogy',
      tab: 'genealogy',
      title: '《沈氏宗祠聘書存根》',
      subtitle: '你踏入青溪坳那日親手按過手印的文書',
      lines: [
        {
          id: 'n5_g_contract',
          label: '聘書夾行小字',
          text: '「受聘司帳者，既接紫檀算盤，即代青溪坳合村承負一切未清公債。」',
          hiddenCinnabar: '【硃批】此非雇傭聘書，乃陰司「代債保結」！',
        },
      ],
    },
    {
      id: 'n5_doc_records',
      tab: 'records',
      title: '《前四夜銷帳彙總》',
      subtitle: '本任司帳歷夜落印實錄',
      lines: [
        {
          id: 'n5_r_history',
          label: '四夜總述',
          text: '井邊六載、回春十載、空房十八載、義莊廿四載——樁樁件件皆因青溪坳合村公契漏底所生。',
        },
      ],
    },
    {
      id: 'n5_doc_testimony',
      tab: 'testimony',
      title: '《焦黑暗頁與終夜口供》',
      subtitle: '前任老帳房遺留真證',
      lines: [
        {
          id: 'n5_t_charred',
          label: '遺物・焦黑暗帳殘頁',
          text: '明載總虧空由公契廿四載與私借餘虧十二載組成，合計三十六載，且主角被列入擔保。',
          requiresClue: 'n5_charred_36',
        },
        {
          id: 'n5_t_collateral',
          label: '口供・前任揭破聘書騙局',
          text: '宗祠高薪聘請外鄉帳房，實為尋找未簽公契之活人充當最後抵押祭品。',
          requiresClue: 'n5_clerk_is_collateral',
        },
      ],
    },
  ],
  contradictions: [
    {
      id: 'n5_c1',
      lineA: 'n5_l_total',
      lineB: 'n5_t_charred',
      title: '青溪廿年總虧空三十六載',
      summary: '總簿試圖偽造「收支兩清」誘你續任，實則焦頁與燈定真跡皆指明總虧空為 24 + 12 = 36 載！',
    },
    {
      id: 'n5_c2',
      lineA: 'n5_l_player',
      lineB: 'n5_g_contract',
      title: '聘書即陰司代債保結',
      summary: '你接過算盤按下的根本不是尋常聘書，而是替青溪坳全村抵押三十六載陽壽的賣身契！',
    },
  ],
  abacusTarget: 36,
  abacusPrompt: '核平青溪坳最終總虧空（公契本債 24 載 ＋ 歷戶餘虧 12 載 ＝ ？載）',
  culpritOptions: [
    { id: 'whole_village_pact', label: '青溪坳合村祖輩公契與總簿自身', detail: '廿年前全村立契借壽，藉聘請外鄉帳房充當活人擔保' },
    { id: 'matriarch_ghost', label: '沈氏大房一族獨謀', detail: '全村皆為大房老太太一人所害' },
    { id: 'former_revenge', label: '前任老帳房蓄意報復', detail: '前任設局誘騙主角入村替死' },
  ],
  methodOptions: [
    { id: 'contract_collateral', label: '以聘書暗立陰司保結＋合村借壽滾債', detail: '誘騙外鄉記帳先生接下算盤，於廿年期滿抽其陽壽填總窟窿' },
    { id: 'mass_poison', label: '全村古井下藥', detail: '藉井水令全村喪失記憶' },
    { id: 'fake_genealogy', label: '單純錯記田租銀兩', detail: '並無陰陽壽數買賣' },
  ],
  flowOptions: [
    { id: 'total_36_final', label: '總虧空 36 載（公債 24 ＋ 餘虧 12）→ 企圖向掌帳先生強抽', detail: '24 + 12 = 36 載，終夜必斷之總帳' },
    { id: 'total_24_only', label: '僅欠 24 載 → 全數已由趙伯抵清', detail: '今夜不應再有虧空' },
    { id: 'total_18_only', label: '僅欠 18 載 → 由蘇氏與大房承擔', detail: '與外鄉帳房無關' },
  ],
  solution: {
    culprit: 'whole_village_pact',
    method: 'contract_collateral',
    flow: 'total_36_final',
  },
  hints: [
    '務必在《青溪總簿》開啟「提燈照暗帳」並按「鎖燈定字」，才能看清被幻象掩蓋的三十六載總數與抵押欄。',
    '用核對夾連結「廿年總虧空」與「焦黑暗帳殘頁」，再連結「外鄉記帳先生抵押欄」與《沈氏宗祠聘書存根》。',
    '算盤撥出「36」（十位下珠 3 顆 ＝ 30；個位上珠 1 顆＋下珠 1 顆 ＝ 6）。',
  ],
  outcomes: {
    vermilion: {
      seal: 'vermilion',
      title: '照章總清（硃砂正印 → 鐵面司帳）',
      stampText: '正印總清',
      summary: '嚴格按陰司鐵律追討全村三十六載總虧空，徹底清零青溪坳所有借壽餘孽，你將永坐帳房。',
      costNote: '通往結局【鐵面司帳】。',
      anomalyDelta: 0,
      oilDelta: 0,
      villageShiftHeadline: '終局已定：鐵面司帳',
      villageShiftDetail: '全村清零，燈火長明。',
      epilogueLines: [],
    },
    black: {
      seal: 'black',
      title: '移花長存（黑墨偏印 → 糊塗活村）',
      stampText: '偏印長存',
      summary: '最後一次做假帳，把三十六載總虧空無限展期，讓青溪坳永遠停在這場沒有影子的長夢裡。',
      costNote: '通往結局【糊塗活村】。',
      anomalyDelta: 2,
      oilDelta: 0,
      villageShiftHeadline: '終局已定：糊塗活村',
      villageShiftDetail: '滿村活人，皆在帳中。',
      epilogueLines: [],
    },
    self: {
      seal: 'self',
      title: '以身平帳（滴油押指 → 以身平帳）',
      stampText: '孤身填虧',
      summary: '傾盡最後一滴壽元燈油，由你獨自承擔青溪坳三十六載總虧空，抹去帳簿陰氣，還山村一個清醒天明。',
      costNote: '通往結局【以身平帳】（若你曾於前夜累積過以身貼補或仍存燈油即可選擇）。',
      anomalyDelta: -4,
      oilDelta: -100,
      villageShiftHeadline: '終局已定：以身平帳',
      villageShiftDetail: '山霧散盡，帳房空席。',
      epilogueLines: [],
    },
  },
};
