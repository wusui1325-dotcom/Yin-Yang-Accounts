import { NightCaseData } from '../types/game';

export const NIGHT_4: NightCaseData = {
  nightIndex: 4,
  chapterTitle: '第四夜・不肯合眼的守門人',
  dateLabel: '光緒廿七年 九月十二',
  weatherLabel: '陰霧鎖村・棺木挪位',
  victimSummary: '守了三十年義莊的老卒趙伯圓睜雙目死在門檻內，停放的兩口黑漆棺蓋全數挪開三寸，案頭斷珠算盤竟沾滿濕冷硃砂指印。',
  openingLines: [
    {
      speakerId: 'narrator',
      speakerName: '濃霧・青溪義莊',
      text: '今早沒人來敲門。你走出帳房，整個青溪坳靜得像一座埋在灰裡的墳。義莊大門半開，趙伯坐在門檻上，眼睛睜得極大，手裡還緊抱著一隻斷裂的紫檀算盤。',
      sfx: 'anomaly_shift',
    },
    {
      speakerId: 'clerk',
      speakerName: '記帳先生（你）',
      portrait: './assets/char_clerk.png',
      text: '「趙伯……他手裡抱的，分明是前任老帳房失蹤的那隻算盤！而且他一直死死盯著義莊裡面那口無名黑棺。」',
      emotion: 'shocked',
    },
    {
      speakerId: 'narrator',
      speakerName: '異象警兆',
      text: '【注意】今夜規矩開始鬆動，總簿上的部分條目會隨翻頁自行竄改。夜半查帳時，務必開啟「提燈＋鎖燈定字」才能看清真跡。',
    },
  ],
  locations: [
    {
      id: 'morgue',
      name: '青溪義莊',
      subtitle: '趙伯遺骸・挪蓋黑棺與斷珠算盤',
      background: './assets/scene_morgue.png',
      description: '白麻靈幔低垂，兩口黑漆大棺蓋各挪開三寸。冷燈底下，一個枯瘦如影的老者正靜靜站在棺側——竟是本該「壽盡」的前任老帳房！',
      npcIds: ['former_clerk'],
      relicId: 'relic_abacus',
    },
    {
      id: 'village',
      name: '青溪村道（異變）',
      subtitle: '霧鎖長街・紙錢滿地',
      background: './assets/scene_village_eerie.png',
      corruptedBackground: './assets/scene_village_eerie.png',
      description: '青溪坳已籠在慘青濃霧中，濕石板貼滿白紙錢。街角仍有身影徘徊，卻不知是活人還是掛在帳上的空殼。',
      npcIds: ['fugui_ghost'],
    },
    {
      id: 'hall',
      name: '沈氏宗祠',
      subtitle: '總簿夾層與二十年前舊公帳',
      background: './assets/scene_ancestral_hall.png',
      description: '你在宗祠神案底層的暗格裡，摸出了一份光緒七年的《青溪合村借壽公契》。',
      npcIds: [],
      autoUnlockClue: 'n4_village_pact',
    },
  ],
  npcs: {
    former_clerk: {
      id: 'former_clerk',
      name: '前任老帳房',
      title: '半入陰籍之殘影',
      portrait: './assets/char_former_clerk.png',
      greeting: [
        {
          speakerId: 'former_clerk',
          speakerName: '前任老帳房',
          portrait: './assets/char_former_clerk.png',
          text: '「……你到底還是走到義莊來了。別怕，我不是來索命的。我只是想看一看，這一任接手《青溪總簿》的人，是不是也跟當年的我一樣糊塗。」',
          emotion: 'eerie',
        },
      ],
      topics: [
        {
          id: 'n4_old_zhao',
          label: '質問趙伯為何會突然暴斃門檻',
          unlocksClue: 'n4_zhao_saw_coffin',
          lines: [
            {
              speakerId: 'former_clerk',
              speakerName: '前任老帳房',
              portrait: './assets/char_former_clerk.png',
              text: '「老趙是個實心眼。昨晚他看見這口無名棺裡躺著的我根本沒下葬，替我把斷算盤藏了起來，還想趁天亮把你叫出村去——可他忘了，青溪坳的總帳從不准人洩漏公債！」',
            },
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「公債？趙伯原壽明明還有二十多年，是誰一夜之間抽走了他二十四載陽壽？！」',
              emotion: 'shocked',
            },
            {
              speakerId: 'former_clerk',
              speakerName: '前任老帳房',
              portrait: './assets/char_former_clerk.png',
              text: '「沒有特定哪一個人……是『整座青溪坳的公帳』自己吃了他！你去翻翻宗祠暗格裡那張光緒七年的公契罷。」',
              emotion: 'eerie',
            },
          ],
        },
        {
          id: 'n4_old_burn',
          label: '追問前任當年為何「壽盡」',
          unlocksClue: 'n4_old_burned_fail',
          lines: [
            {
              speakerId: 'former_clerk',
              speakerName: '前任老帳房',
              portrait: './assets/char_former_clerk.png',
              text: '「我根本沒壽盡！我查出光緒七年大瘟疫時，全村為了活命，與陰司立下『集體借壽契』，往後每二十年就要抽外人或守門人的壽數填窟窿。我一怒之下點火想燒掉總簿……」',
            },
            {
              speakerId: 'former_clerk',
              speakerName: '前任老帳房',
              portrait: './assets/char_former_clerk.png',
              text: '「火沒燒盡，總簿反倒把我的名字寫進了死帳，讓我半死不活困在這口義莊黑棺裡，等著下一個帳房先生來替他們繼續記帳。」',
              emotion: 'cold',
            },
          ],
        },
      ],
      confrontations: [
        {
          clueId: 'n4_abacus_fingerprints',
          unlocksClue: 'n4_ledger_feeds_itself',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「斷珠算盤框上這幾枚濕冷硃砂指印，不是人手按的——是《青溪總簿》自己把趙伯的二十四載算進了『公帳續村』！而它今晚故意篡改紙面字跡，是想讓我誤判成你殺了趙伯！」',
            },
            {
              speakerId: 'former_clerk',
              speakerName: '前任老帳房',
              portrait: './assets/char_former_clerk.png',
              text: '「好眼力！你比我當年清醒。那本簿子最怕有人查清它的『公帳總虧空』，所以故意在紙上設幻障栽贓我。今夜查帳，記住用油燈死死壓住會變字的頁角！」',
              emotion: 'calm',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「再細看看我留下的斷算盤，或是去宗祠神案底下找光緒七年的舊公契。」',
    },
    fugui_ghost: {
      id: 'fugui_ghost',
      name: '霧中人影',
      title: '青溪坳舊鄰',
      portrait: './assets/char_fugui_eerie.png',
      greeting: [
        {
          speakerId: 'fugui_ghost',
          speakerName: '霧中人影（似沈富貴）',
          portrait: './assets/char_fugui_eerie.png',
          text: '「先生……別再去義莊看老趙了。光緒七年那場大瘟疫，我們全村都該死絕的。是這本總簿借了壽，才讓我們活到今天啊……」',
          emotion: 'eerie',
        },
      ],
      topics: [
        {
          id: 'n4_ghost_plague',
          label: '問起光緒七年大瘟疫的真相',
          unlocksClue: 'n4_plague_truth',
          lines: [
            {
              speakerId: 'fugui_ghost',
              speakerName: '霧中人影',
              portrait: './assets/char_fugui_eerie.png',
              text: '「那年秋天，青溪坳一口氣死了七成人。宗祠長老走投無路，開了這本陰司總簿，把全村合起來向陰司借了三百載虛壽……代價是，每隔二十年，就要吞掉不肯簽契的『守門人』或『外鄉記帳先生』填息。」',
            },
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「……光緒七年到光緒廿七年，正好二十年！趙伯當年沒簽契，前任又想燒帳，所以這筆二十四載的息債，落在了趙伯頭上——而下一個，就是我。」',
              emotion: 'shocked',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「霧太濃了，先生……總簿翻到最後一頁時，你自然會看見自己的名字。」',
    },
  },
  relics: {
    relic_abacus: {
      id: 'relic_abacus',
      name: '斷珠紫檀老算盤',
      subtitle: '趙伯臨死前緊抱之前任遺物',
      image: './assets/relic_abacus.png',
      intro: '前任老帳房的舊紫檀算盤，橫樑崩裂，算珠散落。木框邊緣留著幾枚異常清晰的濕冷硃砂指印。',
      hotspots: [
        {
          id: 'hs_ab_prints',
          label: '細察木框硃砂指印',
          x: 42,
          y: 74,
          description: '指印細長冰冷，無掌紋，與總簿暗行硃砂同源——算盤是被無形之力強行撥停在「二十四」之數，而非人手所為。',
          unlocksClue: 'n4_abacus_fingerprints',
        },
        {
          id: 'hs_ab_crack',
          label: '查看橫樑夾縫紙卷',
          x: 56,
          y: 42,
          description: '斷裂橫樑內塞著前任捲藏的細紙條：「總簿字會自變！唯以燈火壓紙可定真形；光緒七年公債實欠二十四載息！」',
          unlocksClue: 'n4_abacus_note',
        },
      ],
    },
  },
  requiredCluesForNight: ['n4_abacus_fingerprints', 'n4_village_pact'],
  clueCatalog: {
    n4_village_pact: {
      title: '光緒七年合村借壽公契',
      summary: '宗祠暗格藏契：光緒七年大瘟疫，全村簽契集體借壽，廿年為期須納息廿四載。',
      source: '沈氏宗祠',
    },
    n4_zhao_saw_coffin: {
      title: '趙伯發現前任未葬',
      summary: '趙伯撞破無名黑棺真相並想帶你逃離，觸動公帳反噬。',
      source: '前任口供',
    },
    n4_old_burned_fail: {
      title: '前任燒帳反遭入冊',
      summary: '前任老帳房查清公債後企圖火焚總簿，失敗反被鎖入義莊死帳。',
      source: '前任口供',
    },
    n4_abacus_fingerprints: {
      title: '無紋硃砂指印定數',
      summary: '斷算盤留有無掌紋硃砂指印，算珠被強行撥定在「廿四」之數。',
      source: '遺物勘驗',
    },
    n4_abacus_note: {
      title: '橫樑秘箋「燈定自變字」',
      summary: '前任秘箋警示總簿會竄改字跡嫁禍他人，需以油燈鎖定真跡。',
      source: '遺物勘驗',
    },
    n4_ledger_feeds_itself: {
      title: '總簿嫁禍前任之局',
      summary: '確認非前任殺人，而是總簿為填廿年公債息口，自動吞噬趙伯陽壽。',
      source: '質詢前任',
    },
    n4_plague_truth: {
      title: '廿年為期吞噬外人',
      summary: '青溪坳靠集體借壽茍活至今，每隔廿年便抽未簽契者填補公帳利息。',
      source: '霧中人影',
    },
  },
  documents: [
    {
      id: 'n4_doc_ledger',
      tab: 'ledger',
      title: '《青溪總簿・義字壹號》',
      subtitle: '警示：未開啟油燈鎖字時，紙面字跡將出現惡意竄改！',
      stampMark: '字跡自變',
      lines: [
        {
          id: 'n4_l_zhao',
          label: '戶名：趙守門（義莊老卒）',
          text: '【竄改幻象】壽終五十八載，係前任老帳房夜半索命所害，帳面平。',
          hiddenCinnabar: '【燈定真跡】原定陽壽八十二載；實終五十八歲。短少「廿四載」，逕撥入《青溪公帳》充廿年息口！',
          mutatesWithoutLamp: true,
        },
        {
          id: 'n4_l_public',
          label: '戶名：青溪坳・合村公帳',
          text: '【竄改幻象】本村香火鼎盛，並無任何公債欠款。',
          hiddenCinnabar: '【燈定真跡】光緒七年大疫合村借壽總息到期，今夜實收「廿四載」，暫免全村崩塌！',
          mutatesWithoutLamp: true,
        },
      ],
    },
    {
      id: 'n4_doc_genealogy',
      tab: 'genealogy',
      title: '《光緒七年・合村借壽公契》',
      subtitle: '沈氏宗祠神案暗格出土',
      lines: [
        {
          id: 'n4_g_pact',
          label: '公契正條',
          text: '「光緒七年秋疫，青溪坳合村向陰司借虛壽三百載續命；約定每廿年結息廿四載，由未入契之守門人或外鄉掌帳者抵償。」',
        },
        {
          id: 'n4_g_prev',
          label: '前任掌帳批註',
          text: '「老朽不願代這吃人村子銷帳，今夜決意舉火焚簿——若我失敗，後來者切莫信總簿一面之詞。」',
        },
      ],
    },
    {
      id: 'n4_doc_records',
      tab: 'records',
      title: '《義莊停屍簿》',
      subtitle: '趙伯生前手書',
      lines: [
        {
          id: 'n4_r_coffin',
          label: '無名黑棺錄',
          text: '「八月廿七收前任老先生屍身，封棺之際忽聞棺內有撥算盤聲。此人未死透，乃被總簿鎖魂。」',
        },
      ],
    },
    {
      id: 'n4_doc_testimony',
      tab: 'testimony',
      title: '《口供箋與遺物錄》',
      subtitle: '義莊與濃霧街巷實錄',
      lines: [
        {
          id: 'n4_t_abacus',
          label: '遺物・斷珠算盤與秘箋',
          text: '算盤被無紋硃砂指印強撥至「廿四」，橫樑紙條揭露總簿會自變嫁禍。',
          requiresClue: 'n4_abacus_fingerprints',
        },
        {
          id: 'n4_t_old',
          label: '口供・前任自白',
          text: '前任證實自己因燒帳失敗被鎖黑棺，趙伯之死係公帳自動吞壽抵息。',
          requiresClue: 'n4_old_burned_fail',
        },
      ],
    },
  ],
  contradictions: [
    {
      id: 'n4_c1',
      lineA: 'n4_l_zhao',
      lineB: 'n4_g_pact',
      title: '戳破總簿嫁禍・廿年公債息口',
      summary: '燈火定字後可見趙伯短少廿四載並非前任所害，而是恰好吻合光緒七年公契「每廿年結息廿四載」之毒約！',
    },
    {
      id: 'n4_c2',
      lineA: 'n4_l_public',
      lineB: 'n4_t_abacus',
      title: '總簿自算吞壽廿四載',
      summary: '青溪公帳暗收廿四載續村，正與斷珠算盤上被無紋硃砂指印強行撥停的數字一致！',
    },
  ],
  abacusTarget: 24,
  abacusPrompt: '核平趙伯被青溪公帳強抽抵息之陽壽（原定 82 載 − 實終 58 載 ＝ ？載）',
  culpritOptions: [
    { id: 'public_ledger', label: '青溪坳合村公契（總簿自行催息）', detail: '光緒七年全村簽訂集體借壽契，今滿廿年自動抽未入契者陽壽' },
    { id: 'former_clerk', label: '前任老帳房死而作祟', detail: '前任從黑棺爬出偷走趙伯陽壽' },
    { id: 'zhao_self', label: '趙伯私改義莊名冊遭反噬', detail: '趙伯私自挪用棺木香火錢' },
  ],
  methodOptions: [
    { id: 'twenty_year_interest', label: '公契廿年期滿強抽抵息＋竄改字跡嫁禍', detail: '自動抽取守門人廿四載填補公帳，並偽造字跡栽贓前任' },
    { id: 'coffin_swap', label: '黑棺換魂陣', detail: '前任將自己與趙伯互換肉身' },
    { id: 'bridge_curse', label: '第一夜古井水厄餘波', detail: '純屬前案延燒所致' },
  ],
  flowOptions: [
    { id: 'zhao_to_village_24', label: '趙伯短少 24 載 → 全數注入《青溪合村公帳》', detail: '抵充光緒七年借壽契之廿年息口' },
    { id: 'zhao_to_former_24', label: '趙伯短少 24 載 → 流入前任老帳房續命', detail: '令前任從黑棺復生' },
    { id: 'split_12_12', label: '趙伯短少 24 載 → 宗祠與義莊平分各 12 載', detail: '維持兩處陰氣平衡' },
  ],
  solution: {
    culprit: 'public_ledger',
    method: 'twenty_year_interest',
    flow: 'zhao_to_village_24',
  },
  hints: [
    '今夜文書會自動竄改假字！請務必點擊「提燈照暗帳」並按下「鎖燈定字」，才能看見《青溪總簿》裡兩段真實的硃砂真跡。',
    '用核對夾連結趙伯的「燈定真跡（短少廿四載）」與《合村借壽公契》，再連結「合村公帳」與「斷珠算盤（廿四）」。',
    '算盤撥出「24」（十位下珠 2 顆 ＝ 20；個位下珠 4 顆 ＝ 4）。',
  ],
  outcomes: {
    vermilion: {
      seal: 'vermilion',
      title: '照章勾銷（硃砂正印）',
      stampText: '正印追公',
      summary: '不認總簿的強抽抵息，依鐵律駁回公帳所吞的廿四載並立即啟動全村總追討——明天子夜，青溪坳將迎來最終總清。',
      costNote: '公契震裂，全村活人同時陷入恐慌；帳亂度小幅上升（+1）。',
      anomalyDelta: 1,
      oilDelta: 0,
      villageShiftHeadline: '村道異聞：鐘鼓無風齊鳴，公契血字浮現牌坊',
      villageShiftDetail: '前任老帳房化作一縷青煙散去，留下一句「明日總清，你自己的名字也在最後一頁」。整座青溪坳的石牆都滲出了暗紅濕痕。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '硃砂正印落紙',
          text: '正印蓋在「合村公帳」四字之上，整本厚重的《青溪總簿》劇烈震顫，彷彿一頭被戳中死穴的怪獸。',
          sfx: 'stamp',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「既是全村合謀吃人的死帳，明日便做一次徹底的青溪總清。」',
        },
      ],
    },
    black: {
      seal: 'black',
      title: '移花平帳（黑墨偏印）',
      stampText: '偏印認息',
      summary: '順從總簿規矩，正式核准將趙伯的廿四載入帳充息，並抹去前任老帳房所有殘存記錄以平息異動。',
      costNote: '暫時壓住全村崩毀，但你徹底踏入了糊塗活村的深淵（帳亂度 +2）。',
      anomalyDelta: 2,
      oilDelta: 0,
      villageShiftHeadline: '村道異聞：趙伯仍提著梆子巡街，眼白全黑',
      villageShiftDetail: '次日清晨，趙伯竟然還站在義莊門口向你笑著點頭——只是他一開口，喉嚨裡發出的全都是撥動算盤的喀啦聲。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '黑墨偏印落紙',
          text: '黑印落定，窗外漫天濃霧竟乖順地退了半尺。總簿書頁自己往後翻動，停在了寫有你生辰八字的最後一頁。',
          sfx: 'anomaly_shift',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「……這本帳本，已經在把我當成下一任死帳飼主了。」',
        },
      ],
    },
    self: {
      seal: 'self',
      title: '以身貼補（滴油押指）',
      stampText: '燈油破障',
      summary: '不讓趙伯冤死替村還債，亦不認公契吃人，你再燃一截壽元燈油，硬生生撬開總簿最後一頁被封死的夾頁暗帳！',
      costNote: '消耗主角 30% 壽元燈油，揭開終章「火焚總簿」與「以身平帳」的關鍵真相，帳亂度 +0。',
      anomalyDelta: 0,
      oilDelta: -30,
      villageShiftHeadline: '村道異聞：總簿夾頁焦痕浮現，終局在即',
      villageShiftDetail: '燈油滴穿了公帳的假頁，一張半焦的暗頁從書脊裡滑了出來——那是前任當年沒燒完的真正帳尾。明日，該做個了斷了。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '燈油滴落宣紙',
          text: '案頭黃銅燈火搖曳欲滅，卻把書脊夾層裡一張半焦的黑紙照得通明。趙伯在霧中朝你深深作了一揖，緩緩闔上了雙眼。',
          sfx: 'lamp',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「安心去罷，趙伯。明天這筆橫跨二十年的總帳，我親自來結。」',
        },
      ],
    },
  },
};
