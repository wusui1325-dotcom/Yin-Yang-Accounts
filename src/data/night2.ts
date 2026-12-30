import { NightCaseData } from '../types/game';

export const NIGHT_2: NightCaseData = {
  nightIndex: 2,
  chapterTitle: '第二夜・多吃一碗飯的病童',
  dateLabel: '光緒廿七年 九月初六',
  weatherLabel: '細雨・藥氣刺鼻',
  victimSummary: '回春堂學徒阿青懷抱撕碎藥方暴斃後院；同一日，本已油盡燈枯的沈家幼童竟忽然下地連吃兩碗白飯。',
  openingLines: [
    {
      speakerId: 'narrator',
      speakerName: '細雨・青溪坳',
      text: '距第一夜銷帳才過三日，山坳裡飄起一股發苦的藥渣味。回春老藥房的後門掛上了白紙條。',
      sfx: 'clapper',
    },
    {
      speakerId: 'clerk',
      speakerName: '記帳先生（你）',
      portrait: './assets/char_clerk.png',
      text: '「回春堂的學徒阿青才十七歲，昨夜還好端端在熬藥，今早卻枯瘦如柴地斷了氣……而林氏那病得連水都嚥不下的小兒子，竟在今早喊著肚子餓？」',
      emotion: 'cold',
    },
    {
      speakerId: 'clerk',
      speakerName: '記帳先生（你）',
      portrait: './assets/char_clerk.png',
      text: '「此事必有買賣。先去回春堂會一會周掌櫃，再去巷口見見林氏母子。」',
    },
  ],
  locations: [
    {
      id: 'apothecary',
      name: '回春老藥房',
      subtitle: '學徒暴斃處・百子櫃與殘方',
      background: './assets/scene_apothecary.png',
      description: '百子櫃前藥氣嗆人，藥爐灰燼尚有餘溫。周掌櫃低頭擦著銅秤，眼神卻不時瞟向櫃角那個缺口瓷碗。',
      npcIds: ['apothecary'],
      relicId: 'relic_prescription',
    },
    {
      id: 'village',
      name: '青溪村道',
      subtitle: '林氏門前・煙雨淒迷',
      background: './assets/scene_village_day.png',
      corruptedBackground: './assets/scene_village_eerie.png',
      description: '林氏站在濕漉漉的屋簷下緊攥著手帕，屋裡傳來幼童狼吞虎嚥扒飯的聲音——只是那碗筷敲擊的節奏，慢得有些不似活人。',
      npcIds: ['mother'],
    },
    {
      id: 'hall',
      name: '沈氏宗祠',
      subtitle: '調閱藥房稅銀與祠堂香火帳',
      background: './assets/scene_ancestral_hall.png',
      description: '你從宗祠舊架上抽出了回春堂近年的《藥材收支冊》與管事名下的香火罰錄。',
      npcIds: [],
      autoUnlockClue: 'n2_zhou_debt',
    },
  ],
  npcs: {
    apothecary: {
      id: 'apothecary',
      name: '周掌櫃',
      title: '回春堂老藥師',
      portrait: './assets/char_apothecary.png',
      greeting: [
        {
          speakerId: 'apothecary',
          speakerName: '回春堂・周掌櫃',
          portrait: './assets/char_apothecary.png',
          text: '「帳房先生來得巧。阿青這孩子本就肺弱，昨夜偷喝了沒煎透的附子湯才誤了性命，我已報過保長了，實在沒什麼好查的。」',
        },
      ],
      reactiveGreeting: [
        {
          nightIndex: 1,
          seal: 'black',
          lines: [
            {
              speakerId: 'apothecary',
              speakerName: '回春堂・周掌櫃',
              portrait: './assets/char_apothecary.png',
              text: '「帳房先生……聽說前幾日沈富貴那樁事，是你高抬貴手替他平的帳？先生既有這等通融手段，阿青這孩子暴斃，想來也能記成『誤服毒藥』罷？」',
              emotion: 'nervous',
            },
          ],
        },
        {
          nightIndex: 1,
          seal: 'vermilion',
          lines: [
            {
              speakerId: 'apothecary',
              speakerName: '回春堂・周掌櫃',
              portrait: './assets/char_apothecary.png',
              text: '「先生……沈富貴前兩日乾溺死在床上，全村都嚇破了膽。阿青這回真是自己誤喝了生藥，你可別把我也寫進那本紅字簿子裡！」',
              emotion: 'nervous',
            },
          ],
        },
      ],
      topics: [
        {
          id: 'n2_zhou_boy',
          label: '問起林氏病童為何突然痊癒',
          unlocksClue: 'n2_zhou_denies_herb',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「林氏的小兒子前日還被你斷言『過不了白露』，怎的今天便能下地吃兩碗飯？掌櫃開了什麼靈丹？」',
            },
            {
              speakerId: 'apothecary',
              speakerName: '回春堂・周掌櫃',
              portrait: './assets/char_apothecary.png',
              text: '「哪有什麼靈丹！不過是尋常的人參甘草湯，小孩子體質怪，許是迴光返照、許是祖宗保佑。我收她那點銀子，連藥本都不夠！」',
            },
          ],
        },
        {
          id: 'n2_zhou_health',
          label: '端詳周掌櫃驟然紅潤的氣色',
          unlocksClue: 'n2_zhou_younger',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「說起來，周掌櫃上個月還咳得直不起腰，兩鬢全白；今日卻中氣十足，連鬢角都轉黑了幾縷。」',
            },
            {
              speakerId: 'apothecary',
              speakerName: '回春堂・周掌櫃',
              portrait: './assets/char_apothecary.png',
              text: '「呵……老夫自己就是行醫的，服兩帖補氣丸調養身子，難道還要向宗祠報備不成？」',
              emotion: 'cold',
            },
          ],
        },
      ],
      confrontations: [
        {
          clueId: 'n2_relic_split',
          unlocksClue: 'n2_zhou_skimmed_three',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「人參甘草湯需要用生辰八字作藥引？阿青懷裡抱著的這半張殘方，明寫著『抽十載，七入幼童，三作藥資』！你替林氏配買命藥，順手還抽了阿青三年陽壽貼補自己！」',
            },
            {
              speakerId: 'apothecary',
              speakerName: '回春堂・周掌櫃',
              portrait: './assets/char_apothecary.png',
              text: '「……你連這個都翻出來了！林氏求我救她獨子，我冒著折損陰德的風險行禁方，抽三載算什麼過分？！阿青一個孤兒學徒，活著也是受苦！」',
              emotion: 'shocked',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「先生若沒事，老夫還要抓藥，莫拿不相干的東西試探我。」',
    },
    mother: {
      id: 'mother',
      name: '林氏',
      title: '病童之母',
      portrait: './assets/char_mother.png',
      corruptedPortrait: './assets/char_mother_eerie.png',
      corruptAtAnomaly: 4,
      greeting: [
        {
          speakerId: 'mother',
          speakerName: '病童之母・林氏',
          portrait: './assets/char_mother.png',
          text: '「先生……求你別進屋嚇著孩子。安兒剛退了燒，這會兒正肯吃飯呢。我男人在外頭做工沒回來，我只剩這一個孩子了……」',
          anomalyText: '「先生……安兒今日食米二碗，帳面收支俱平。求你別翻他的名字……他才剛學會重新喘氣。」',
          anomalyMin: 4,
        },
      ],
      topics: [
        {
          id: 'n2_mother_price',
          label: '問起向藥房求藥的經過',
          unlocksClue: 'n2_mother_pawn',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「周掌櫃說只開了尋常人參湯，可我見你手腕上那對陪嫁銀鐲不見了。」',
            },
            {
              speakerId: 'mother',
              speakerName: '病童之母・林氏',
              portrait: './assets/char_mother.png',
              text: '「……我把鐲子和老屋地契全押給周掌櫃了。他說能向陰司『借一帖續命引』，讓安兒多活七年，撐過這道童子關就行。我問他藥引從哪兒來，他說……是從無主孤墳裡買的……」',
              emotion: 'nervous',
            },
          ],
        },
        {
          id: 'n2_mother_child_weird',
          label: '細問病童今早有無怪異舉止',
          unlocksClue: 'n2_boy_calls_herb',
          lines: [
            {
              speakerId: 'mother',
              speakerName: '病童之母・林氏',
              portrait: './assets/char_mother.png',
              text: '「安兒確實好了，就是……早上他端著飯碗，忽然用不像孩子的聲音唸了一句『百子櫃第三排，當歸缺二兩』，把我嚇得差點摔了碗。」',
              emotion: 'eerie',
            },
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「那是學徒阿青天天背的藥櫃口訣。借來的不是無主孤魂的壽，是活生生從阿青身上割下來的陽壽。」',
              emotion: 'cold',
            },
          ],
        },
      ],
      confrontations: [
        {
          clueId: 'n2_relic_bowl',
          unlocksClue: 'n2_mother_confirms_seven',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「藥碗底還殘留著紅硃砂寫的生辰灰。周掌櫃根本沒去什麼孤墳，他把你兒子的七年續命藥，和阿青的生辰一起煎進了這碗藥裡。」',
            },
            {
              speakerId: 'mother',
              speakerName: '病童之母・林氏',
              portrait: './assets/char_mother.png',
              text: '「……阿青？竟然是那孩子？！先生，我不知道……我真的只求了七載，我沒想到要害死活人！可安兒現在才剛能下床，求你別把這七年勾走……要填命，你勾走我的行不行？！」',
              emotion: 'shocked',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「先生，我不懂帳房裡的規矩，我只求安兒能平平安安長大……」',
    },
  },
  relics: {
    relic_prescription: {
      id: 'relic_prescription',
      name: '殘缺買命藥方與瓷碗',
      subtitle: '學徒阿青懷中緊攥之遺物',
      image: './assets/relic_prescription.png',
      intro: '半張被匆忙撕裂的黃宣藥方，旁置一隻缺口青瓷碗與暗紅藥根。點擊可疑處細查。',
      hotspots: [
        {
          id: 'hs_rx_text',
          label: '辨認殘方暗批數字',
          x: 45,
          y: 38,
          description: '在甘草與當歸字樣之下，以暗紅硃砂寫著一行小字：「取青木生辰十載，七歸沈安，三歸爐主。」',
          unlocksClue: 'n2_relic_split',
        },
        {
          id: 'hs_rx_bowl',
          label: '檢視缺口藥碗底渣',
          x: 68,
          y: 66,
          description: '碗底不是附子毒渣，而是焚化過生辰八字帖的紅紙灰——阿青並非誤服毒藥，是在煎完買命藥的一刻被瞬間抽走十年陽壽！',
          unlocksClue: 'n2_relic_bowl',
        },
      ],
    },
  },
  requiredCluesForNight: ['n2_relic_split', 'n2_mother_pawn'],
  clueCatalog: {
    n2_zhou_denies_herb: {
      title: '周掌櫃矢口否認禁方',
      summary: '周掌櫃稱只給沈安開了尋常人參甘草湯，否認任何續命交易。',
      source: '周掌櫃口供',
    },
    n2_zhou_younger: {
      title: '掌櫃驟然返青',
      summary: '原已咳喘白頭的周掌櫃，今早中氣十足、鬢角轉黑。',
      source: '周掌櫃觀察',
    },
    n2_relic_split: {
      title: '殘方明記「七三拆分」',
      summary: '殘方暗批：「取青木生辰十載，七歸沈安，三歸爐主」。',
      source: '遺物勘驗',
    },
    n2_relic_bowl: {
      title: '碗底紅紙八字灰',
      summary: '瓷碗無附子毒，唯有焚化生辰帖的硃砂灰，證實抽壽而非中毒。',
      source: '遺物勘驗',
    },
    n2_zhou_skimmed_three: {
      title: '周掌櫃招認抽佣三載',
      summary: '面對殘方質詢，周掌櫃承認行禁方時順手抽走阿青三年陽壽自補。',
      source: '質詢周掌櫃',
    },
    n2_mother_pawn: {
      title: '林氏典當嫁妝買七載',
      summary: '林氏典當銀鐲地契，向周掌櫃買七年續命藥引，誤信取自無主孤墳。',
      source: '林氏口供',
    },
    n2_boy_calls_herb: {
      title: '病童脫口背藥櫃口訣',
      summary: '沈安吃飯時突以陌生口吻背出阿青平日熟記的百子櫃口訣。',
      source: '林氏口供',
    },
    n2_mother_confirms_seven: {
      title: '林氏悲慟求留子命',
      summary: '林氏得知藥引乃阿青陽壽後崩潰，哀求改以自己性命相抵。',
      source: '質詢林氏',
    },
    n2_zhou_debt: {
      title: '宗祠貪墨香火罰錄',
      summary: '舊檔記載周掌櫃近年私扣宗祠藥資與香火銀，暗積陰孽正值十載。',
      source: '沈氏宗祠',
    },
  },
  documents: [
    {
      id: 'n2_doc_ledger',
      tab: 'ledger',
      title: '《青溪總簿・藥字參號》',
      subtitle: '以油燈照亮暗行，核查陽壽拆帳流向',
      stampMark: '拆壽虧空',
      lines: [
        {
          id: 'n2_l_aqing',
          label: '戶名：阿青（回春堂學徒）',
          text: '外鄉孤兒，寄籍藥房，歲計工錢二兩。',
          hiddenCinnabar: '【暗帳】原定陽壽廿七載；今晨驟終十七歲。整數短少「十載」，分作兩筆轉出！',
        },
        {
          id: 'n2_l_boy',
          label: '戶名：沈安（林氏幼子）',
          text: '年六歲，體弱多病，未入學。',
          hiddenCinnabar: '【暗帳】原定陽壽六載（今秋白露當絕）；實存暴增至十三載，多出「七載」。',
        },
        {
          id: 'n2_l_zhou',
          label: '戶名：周德仁（回春堂掌櫃）',
          text: '藥房歲稅銀五兩，已繳。',
          hiddenCinnabar: '【暗帳】原定陽壽六十一載；昨夜無故增至六十四載，多出「三載」！',
        },
      ],
    },
    {
      id: 'n2_doc_genealogy',
      tab: 'genealogy',
      title: '《保甲驗屍單・阿青》',
      subtitle: '回春堂報案存檔',
      lines: [
        {
          id: 'n2_g_corpse',
          label: '報案死因',
          text: '周掌櫃具結稱：學徒阿青誤飲生附子湯毒發身亡，無外傷。',
          hiddenCinnabar: '【陰司驗批】臟腑無毒，骨髓枯竭如八旬老翁，乃活人抽壽十載所致。',
        },
      ],
    },
    {
      id: 'n2_doc_records',
      tab: 'records',
      title: '《回春堂收支與香火罰錄》',
      subtitle: '宗祠帳房存查',
      lines: [
        {
          id: 'n2_r_pawn',
          label: '九月初五・藥房收銀',
          text: '收林氏銀鐲一對、老屋地契一紙，註明「續命引七分」。',
        },
        {
          id: 'n2_r_sin',
          label: '宗祠暗罰錄・周德仁',
          text: '周掌櫃歷年以假藥充公、剋扣孤寡藥資，陰司記孽債折合「十載」待清算。',
        },
      ],
    },
    {
      id: 'n2_doc_testimony',
      tab: 'testimony',
      title: '《口供箋與遺物錄》',
      subtitle: '白日問詢實錄',
      lines: [
        {
          id: 'n2_t_rx',
          label: '遺物・殘缺買命藥方',
          text: '硃砂暗批「取青木生辰十載，七歸沈安，三歸爐主」，碗底唯見八字紅紙灰。',
          requiresClue: 'n2_relic_split',
        },
        {
          id: 'n2_t_zhou_lie',
          label: '口供・周掌櫃否認',
          text: '周掌櫃咬定只開了尋常人參甘草湯，否認對沈安與阿青動過手腳。',
          requiresClue: 'n2_zhou_denies_herb',
        },
        {
          id: 'n2_t_mother',
          label: '口供・林氏買藥',
          text: '林氏典當嫁妝求七年續命藥，沈安痊癒後竟背出阿青的藥櫃口訣。',
          requiresClue: 'n2_mother_pawn',
        },
      ],
    },
  ],
  contradictions: [
    {
      id: 'n2_c1',
      lineA: 'n2_g_corpse',
      lineB: 'n2_t_rx',
      title: '偽造毒斃之假案',
      summary: '周掌櫃具結稱阿青誤飲附子毒死，實則殘方與驗批皆指明乃活人抽壽十載，碗底只有焚燒八字灰！',
    },
    {
      id: 'n2_c2',
      lineA: 'n2_l_zhou',
      lineB: 'n2_t_rx',
      title: '爐主私吞三載陽壽',
      summary: '周掌櫃在總簿暗帳憑空多出三載陽壽，正與殘方上「三歸爐主」的暗批完全吻合！',
    },
  ],
  abacusTarget: 10,
  abacusPrompt: '核平學徒阿青遭抽走之總陽壽（幼童沈安 +7 載 ＋ 周掌櫃私吞 +3 載 ＝ ？載）',
  culpritOptions: [
    { id: 'zhou_and_mother', label: '周掌櫃主謀（林氏出資求藥）', detail: '周掌櫃行禁方抽阿青壽數，順手私吞三載' },
    { id: 'mother_alone', label: '林氏獨自偷藥行兇', detail: '林氏趁夜下毒換命，周掌櫃毫不知情' },
    { id: 'aqing_self', label: '學徒阿青自願贈壽', detail: '阿青出於同情自行寫下殘方' },
  ],
  methodOptions: [
    { id: 'life_decoction', label: '焚八字煎「買命藥」分拆陽壽', detail: '以阿青生辰入藥，將十載陽壽七三分帳' },
    { id: 'aconite_poison', label: '生附子湯誤殺', detail: '單純配藥失誤導致學徒亡故' },
    { id: 'swap_tablet', label: '祠堂偷換祖宗牌位', detail: '將病童姓名刻入長壽先人名下' },
  ],
  flowOptions: [
    { id: 'split_7_3', label: '阿青短少 10 載 → 7 載入沈安，3 載入周掌櫃', detail: '7 + 3 = 10 載，收支完全相符' },
    { id: 'all_10_boy', label: '阿青短少 10 載 → 全數流入幼童沈安', detail: '周掌櫃僅收銀鐲與地契' },
    { id: 'split_5_5', label: '阿青短少 10 載 → 林氏與周掌櫃平分各 5 載', detail: '幼童並未沾染借壽' },
  ],
  solution: {
    culprit: 'zhou_and_mother',
    method: 'life_decoction',
    flow: 'split_7_3',
  },
  hints: [
    '在《青溪總簿》用油燈照亮阿青、沈安、周德仁三行暗帳，留意三人增減的年數：−10、+7、+3。',
    '用核對夾連結《保甲驗屍單》的附子毒死說法，與《口供遺物》的「殘缺買命藥方」；再連結周德仁暗帳「多出三載」與殘方「三歸爐主」。',
    '算盤撥出總虧空「10」（十位下珠撥 1 顆即可代表 10）。',
  ],
  outcomes: {
    vermilion: {
      seal: 'vermilion',
      title: '照章勾銷（硃砂正印）',
      stampText: '正印全追',
      summary: '依陰司鐵律將十載悉數勾回：周掌櫃當夜暴斃，而剛能下地吃飯的六歲幼童沈安，也在半夜悄然斷氣。',
      costNote: '鐵面無私，幼童同遭清算；帳亂度小幅上升（+1）。',
      anomalyDelta: 1,
      oilDelta: 0,
      villageShiftHeadline: '村道異聞：林氏門前連夜掛滿白幡',
      villageShiftDetail: '次日清晨，回春堂緊閉大門，周掌櫃鬚髮盡白死於藥爐前；林氏抱著冷透的幼童在雨中呆坐半日，從此見人便只會低聲背藥名。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '硃砂正印落紙',
          text: '印落瞬間，細雨驟停。巷口傳來林氏一聲撕心裂肺的哀嚎，旋即被厚重的山霧吞沒。',
          sfx: 'stamp',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「七載加三載，合共十載歸零。帳房的規矩容不得半點慈悲……」',
        },
      ],
    },
    black: {
      seal: 'black',
      title: '移花平帳（黑墨偏印）',
      stampText: '偏印全抵',
      summary: '只勾銷周掌櫃全數陽壽並以他名下十載孽債強行填補虧空，放過無辜的六歲幼童沈安。',
      costNote: '保住了幼童，但逆轉了「已入血脈的陽壽歸屬」，帳亂度大幅攀升（+2）。',
      anomalyDelta: 2,
      oilDelta: 0,
      villageShiftHeadline: '村道異聞：回春堂只賣紙灰，病童日漸像極阿青',
      villageShiftDetail: '幼童沈安活了下來，卻不再叫林氏「娘」，反而總在夜裡對著空氣喊「掌櫃」。林氏照鏡子時，驚覺自己的半張臉冷白如紙人。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '黑墨偏印落紙',
          text: '黑墨把「七歸沈安」生生塗抹成周德仁的孽債。算盤珠忽然無人自響了一下，架上多出兩道潮濕的指印。',
          sfx: 'anomaly_shift',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「孩子是留住了……只是留住的那七年，究竟還算不算他自己？」',
        },
      ],
    },
    self: {
      seal: 'self',
      title: '以身貼補（滴油押指）',
      stampText: '己壽填虧',
      summary: '嚴懲周掌櫃追回三載，其餘屬於幼童的七載虧空，你蘸取案頭象徵自身壽元的燈油押指自補。',
      costNote: '消耗主角 30% 壽元燈油（後續油燈照字範圍縮小），保住幼童且不增村落帳亂度（+0）。',
      anomalyDelta: 0,
      oilDelta: -30,
      villageShiftHeadline: '村道異聞：幼童退燒安睡，帳房油燈矮了一截',
      villageShiftDetail: '周掌櫃依律伏法，林氏幼童竟真的安穩睡去，不再胡言亂語。唯有你案頭的黃銅油燈火苗明顯暗弱了三分，卻照出帳頁深處更隱秘的字跡。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '燈油滴落宣紙',
          text: '滾燙的燈油烙在總簿上，指尖傳來一陣刺骨寒意，彷彿有人輕輕吹滅了你心口的一縷熱氣。',
          sfx: 'lamp',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「孩子不該替大人背債。這七載，算在我這外鄉帳房頭上罷。」',
        },
      ],
    },
  },
};
