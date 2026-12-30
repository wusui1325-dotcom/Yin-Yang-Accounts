import { NightCaseData } from '../types/game';

export const NIGHT_3: NightCaseData = {
  nightIndex: 3,
  chapterTitle: '第三夜・嫁進空房的新娘',
  dateLabel: '光緒廿七年 九月初九（重陽）',
  weatherLabel: '紙灰漫天・冷風穿堂',
  victimSummary: '沈氏大房新過門的蘇姓新娘三日自縊於喜房；翻開族譜，她的名字竟寫在二十年前已故大少爺名下。',
  openingLines: [
    {
      speakerId: 'narrator',
      speakerName: '重陽・白晝飄紙灰',
      text: '明明還是大白天，青溪坳的天色卻灰黃得像燒過黃紙。沈氏大房門前大紅喜幛還沒撤下，裡頭已傳出了哭喪聲。',
      sfx: 'clapper',
    },
    {
      speakerId: 'watchman',
      speakerName: '義莊老卒・趙伯',
      portrait: './assets/char_watchman.png',
      text: '「先生，大房老太太剛派人封了喜房，說新過門的蘇姑娘想不開上吊了。可我進門解繩時看得分明——那間喜房從頭到尾只有一隻木頭牌位，哪來的新郎官？」',
      emotion: 'eerie',
    },
    {
      speakerId: 'clerk',
      speakerName: '記帳先生（你）',
      portrait: './assets/char_clerk.png',
      text: '「把活人嫁進死人房，這是拿人命續宗族香火。先去空喜房查遺物，再去宗祠會會沈氏大房老太太。」',
    },
  ],
  locations: [
    {
      id: 'bridal',
      name: '大房空喜房',
      subtitle: '蘇姑娘自縊處・紅簾冷燭',
      background: './assets/scene_bridal_room.png',
      description: '暗紅羅帳低垂，兩根紅燭只燃了一寸便凝住不動。梳妝台銅鏡積滿灰塵，鏡前壓著一紙折角撕裂的紅帖。',
      npcIds: ['watchman'],
      relicId: 'relic_red_card',
    },
    {
      id: 'hall',
      name: '沈氏宗祠',
      subtitle: '大房老太太正在上香',
      background: './assets/scene_ancestral_hall.png',
      description: '沈氏大房老太太手持三柱長香站在最前排牌位下，背後那幾塊老牌位竟隱隱歪斜，像是曾被人挪動重排過。',
      npcIds: ['matriarch'],
      autoUnlockClue: 'n3_tablet_shifted',
    },
    {
      id: 'village',
      name: '青溪村道',
      subtitle: '石牌坊下・異象漸深',
      background: './assets/scene_village_day.png',
      corruptedBackground: './assets/scene_village_eerie.png',
      description: '街巷裡冷清得詭異，幾戶門板上貼的門神竟不知何時被倒貼了過來。',
      npcIds: ['mother'],
    },
  ],
  npcs: {
    matriarch: {
      id: 'matriarch',
      name: '沈氏老太太',
      title: '沈氏大房掌家',
      portrait: './assets/char_matriarch.png',
      greeting: [
        {
          speakerId: 'matriarch',
          speakerName: '沈氏大房老太太',
          portrait: './assets/char_matriarch.png',
          text: '「一個外鄉請來的記帳先生，也管到我沈家內宅的婚喪嫁娶了？蘇氏是我明媒正娶過門的兒媳，她命薄自盡，與宗祠大帳何干？」',
          emotion: 'cold',
        },
      ],
      topics: [
        {
          id: 'n3_mat_groom',
          label: '質問大少爺早亡二十年，為何仍娶親',
          unlocksClue: 'n3_mat_claims_adoption',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「老太太，大少爺沈承宗光緒七年便已病故。你今年替他迎娶活人蘇氏，名義上是過繼香火，實則是辦活人冥婚罷？」',
            },
            {
              speakerId: 'matriarch',
              speakerName: '沈氏大房老太太',
              portrait: './assets/char_matriarch.png',
              text: '「放肆！我兒只是出遠門經商未歸，族譜上從未註明他亡故！大房香火不能斷，迎蘇氏進門衝喜過繼，合情合理！」',
              emotion: 'cold',
            },
          ],
        },
        {
          id: 'n3_mat_longevity',
          label: '問起老太太高壽八十四卻步履如飛',
          unlocksClue: 'n3_mat_six_years',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「老太太今年八十有四，前冬聽聞已臥床不起，怎的這半年反而耳聰目明、連拐杖都不用了？」',
            },
            {
              speakerId: 'matriarch',
              speakerName: '沈氏大房老太太',
              portrait: './assets/char_matriarch.png',
              text: '「我沈家祖宗庇佑，賜我多看幾年家業，輪不到外人說三道四！」',
            },
          ],
        },
      ],
      confrontations: [
        {
          clueId: 'n3_card_eighteen',
          unlocksClue: 'n3_mat_confession',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「老太太別再拿『經商未歸』騙人了。這張被蘇姑娘撕下一角的冥婚紅帖裡寫得清清楚楚：『嫁命十八載——十二載續大房絕嗣香火，六載奉堂上高壽』！你連同蘇姑娘這條命，拆成了兩筆陰帳！」',
            },
            {
              speakerId: 'matriarch',
              speakerName: '沈氏大房老太太',
              portrait: './assets/char_matriarch.png',
              text: '「……哼，你跟前任那個老頑固一樣多管閒事！我大房若斷了香火，整座沈氏宗祠的風水都要塌！我多活六年，是為了親眼看著大房把這道關撐過去——區區一個買來的外鄉丫頭，換我沈家百年基業，哪裡虧了？！」',
              emotion: 'shocked',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「拿這種不痛不癢的話來煩我，趁早回你的帳房撥算盤去！」',
    },
    watchman: {
      id: 'watchman',
      name: '趙伯',
      title: '義莊老卒',
      portrait: './assets/char_watchman.png',
      greeting: [
        {
          speakerId: 'watchman',
          speakerName: '義莊老卒・趙伯',
          portrait: './assets/char_watchman.png',
          text: '「蘇姑娘才二十歲，進門時還歡歡喜喜以為嫁了大戶人家。誰知道一拜完堂，就被鎖進這間只有木頭牌位的冷房裡……」',
        },
      ],
      topics: [
        {
          id: 'n3_zhao_heir',
          label: '問起二十年前大少爺的舊事',
          unlocksClue: 'n3_zhao_buried_heir',
          lines: [
            {
              speakerId: 'watchman',
              speakerName: '義莊老卒・趙伯',
              portrait: './assets/char_watchman.png',
              text: '「哪有什麼出門經商！光緒七年秋天，大少爺沈承宗染瘟病死在義莊，棺材是我親手釘上的！只是老太太不准寫進族譜，說寫上『絕嗣』兩字，大房的田產會被二房吞掉。」',
              emotion: 'nervous',
            },
          ],
        },
        {
          id: 'n3_zhao_prev_clerk',
          label: '問起前任老帳房是否查過大房',
          unlocksClue: 'n3_prev_clerk_hint',
          lines: [
            {
              speakerId: 'watchman',
              speakerName: '義莊老卒・趙伯',
              portrait: './assets/char_watchman.png',
              text: '「先生，你小心點。前任老帳房出事之前，最後查的就是大房老太太這本假族譜。他當時對我說過一句怪話——『青溪坳的帳，早從二十年前就開始爛了』。」',
              emotion: 'eerie',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「這事牽扯大房體面，我只曉得大少爺當年確是我親手入殮的。」',
    },
    mother: {
      id: 'mother',
      name: '林氏',
      title: '巷口婦人',
      portrait: './assets/char_mother.png',
      corruptedPortrait: './assets/char_mother_eerie.png',
      corruptAtAnomaly: 3,
      greeting: [
        {
          speakerId: 'mother',
          speakerName: '巷口婦人・林氏',
          portrait: './assets/char_mother.png',
          text: '「先生……今天街上飄的紙灰越來越厚了。昨夜我聽見祠堂裡頭有人在挪木頭牌位，喀啦喀啦響了一整晚……」',
          anomalyText: '「先生，今日重陽，青溪坳共欠香火十八載。牌位自己排好隊了，你聽見了嗎？」',
          anomalyMin: 4,
        },
      ],
      reactiveGreeting: [
        {
          nightIndex: 2,
          seal: 'vermilion',
          lines: [
            {
              speakerId: 'mother',
              speakerName: '巷口婦人・林氏',
              portrait: './assets/char_mother.png',
              text: '「……記帳先生。安兒走了，全按你的規矩走了。現在輪到大房了嗎？你這把算盤，究竟還要算走幾條命？」',
              emotion: 'cold',
            },
          ],
        },
        {
          nightIndex: 2,
          seal: 'self',
          lines: [
            {
              speakerId: 'mother',
              speakerName: '巷口婦人・林氏',
              portrait: './assets/char_mother.png',
              text: '「先生，你的臉色怎的比前兩日蒼白了這麼多？安兒現在睡得踏實極了……我偷偷聽說大房老太太把蘇姑娘關在喜房時，燒了兩張過繼契書，你快去查查罷。」',
              emotion: 'calm',
            },
          ],
        },
      ],
      topics: [
        {
          id: 'n3_mother_rumor',
          label: '問起蘇姑娘出嫁前的媒約',
          unlocksClue: 'n3_bride_dowry_lie',
          lines: [
            {
              speakerId: 'mother',
              speakerName: '巷口婦人・林氏',
              portrait: './assets/char_mother.png',
              text: '「蘇姑娘是外縣窮苦人家賣過來的，媒婆只說大少爺在省城做買賣，叫她先跟公雞拜堂。可拜堂那晚，大房連公雞都沒準備，直接讓她抱著一塊刻著死人生辰的木牌拜了天地。」',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「大房高門大院的，外頭只知蘇姑娘進門三日便沒了聲息……」',
    },
  },
  relics: {
    relic_red_card: {
      id: 'relic_red_card',
      name: '冥婚八字紅帖與銅簪',
      subtitle: '大房空喜房梳妝台遺物',
      image: './assets/relic_red_card.png',
      intro: '一張褪色暗紅的折疊婚帖，一角被指甲生生撕裂，纏著半截粗麻繩。點擊細查暗記。',
      hotspots: [
        {
          id: 'hs_card_tear',
          label: '翻開撕裂內頁夾字',
          x: 44,
          y: 46,
          description: '內頁新郎名欄寫著「沈承宗（光緒七年卒）」，紅紙夾層以濃墨批註：「借蘇氏陽壽十八載——十二載過繼承宗香火，六載奉慈堂添齡。」',
          unlocksClue: 'n3_card_eighteen',
        },
        {
          id: 'hs_card_pin',
          label: '檢視銅簪尖端刻痕',
          x: 72,
          y: 64,
          description: '銅簪尖端沾著黑蠟與血跡，蘇姑娘臨死前曾在紅帖背面劃出兩個字：「無郎」。',
          unlocksClue: 'n3_card_blood',
        },
      ],
    },
  },
  requiredCluesForNight: ['n3_card_eighteen', 'n3_zhao_buried_heir'],
  clueCatalog: {
    n3_tablet_shifted: {
      title: '宗祠牌位異位',
      summary: '沈氏宗祠前排牌位明顯遭人重排，大少爺沈承宗的牌位被暗藏於後匣。',
      source: '沈氏宗祠',
    },
    n3_mat_claims_adoption: {
      title: '老太太謊稱大少爺健在',
      summary: '老太太堅稱沈承宗只是出門經商未歸，族譜並無亡故之錄。',
      source: '老太太口供',
    },
    n3_mat_six_years: {
      title: '八旬老太太驟然回春',
      summary: '原已臥床不起的沈氏老太太，近半年忽能健步如飛。',
      source: '老太太觀察',
    },
    n3_zhao_buried_heir: {
      title: '趙伯親手入殮大少爺',
      summary: '趙伯證實沈承宗早於光緒七年病逝義莊，是他親手釘上棺蓋。',
      source: '趙伯口供',
    },
    n3_prev_clerk_hint: {
      title: '前任老帳房的遺言',
      summary: '前任查過大房假族譜後說：「青溪坳的帳，早從二十年前就開始爛了。」',
      source: '趙伯口供',
    },
    n3_bride_dowry_lie: {
      title: '抱牌拜堂騙婚',
      summary: '蘇姑娘被騙來與木牌拜堂，進門三日即遭活人借壽。',
      source: '林氏口供',
    },
    n3_card_eighteen: {
      title: '冥婚紅帖拆壽十八載',
      summary: '紅帖夾層明載：借蘇氏陽壽十八載，十二載續大房死人香火，六載奉老太太添齡。',
      source: '遺物勘驗',
    },
    n3_card_blood: {
      title: '銅簪血字「無郎」',
      summary: '蘇姑娘發現嫁予死人後，以銅簪在紅帖背面刻下「無郎」。',
      source: '遺物勘驗',
    },
    n3_mat_confession: {
      title: '老太太冷血認帳',
      summary: '面對紅帖鐵證，老太太承認以蘇氏性命續大房香火與自身壽元。',
      source: '質詢老太太',
    },
  },
  documents: [
    {
      id: 'n3_doc_ledger',
      tab: 'ledger',
      title: '《青溪總簿・婚字拾貳號》',
      subtitle: '以油燈細照大房名下暗帳',
      stampMark: '冥婚盜壽',
      lines: [
        {
          id: 'n3_l_su',
          label: '戶名：蘇晚娘（新過門媳）',
          text: '光緒廿七年九月初六入沈氏大房籍，嫁妝銀三十兩。',
          hiddenCinnabar: '【暗帳】原定陽壽卅八載；入籍三日驟終二十歲。短少「十八載」，拆作兩筆撥出！',
        },
        {
          id: 'n3_l_heir',
          label: '戶名：沈承宗（大房長子）',
          text: '註記：在外經商未歸，田產暫由慈堂代管。',
          hiddenCinnabar: '【暗帳】實卒於光緒七年！空殼戶名突得「十二載」過繼陽壽，藉以撐持大房風水。',
        },
        {
          id: 'n3_l_mat',
          label: '戶名：沈周氏（大房老太太）',
          text: '年八十四，掌大房田契與宗祠正祭。',
          hiddenCinnabar: '【暗帳】原定壽終七十八載；實存延至八十四載，私納「六載」活人陽壽！',
        },
      ],
    },
    {
      id: 'n3_doc_genealogy',
      tab: 'genealogy',
      title: '《沈氏族譜・大房世系》',
      subtitle: '光緒七年至廿七年重修本',
      lines: [
        {
          id: 'n3_g_heir',
          label: '大房・沈承宗條目',
          text: '「光緒七年遠遊經商，九月初六娶蘇氏為正室。」字跡明顯以刀刮去舊墨重填。',
          hiddenCinnabar: '【原譜硃痕】刮去處原寫：「光緒七年秋染疫卒，無嗣，大房絕」。',
        },
        {
          id: 'n3_g_mat',
          label: '大房・沈周氏條目',
          text: '咸豐年間入沈門，今歲八十四。頁尾加蓋了老太太私印。',
        },
      ],
    },
    {
      id: 'n3_doc_records',
      tab: 'records',
      title: '《大房田產與香火契》',
      subtitle: '宗祠公檔',
      lines: [
        {
          id: 'n3_r_estate',
          label: '宗族祖訓條文',
          text: '「凡長房絕嗣者，良田八十畝須歸宗祠公帳；唯大房連年重修祠堂，供奉半村香火。」',
        },
      ],
    },
    {
      id: 'n3_doc_testimony',
      tab: 'testimony',
      title: '《口供箋與遺物錄》',
      subtitle: '白日問詢實錄',
      lines: [
        {
          id: 'n3_t_zhao',
          label: '口供・趙伯親手入殮',
          text: '趙伯證實大少爺沈承宗二十年前便已死在義莊，絕非出門經商。',
          requiresClue: 'n3_zhao_buried_heir',
        },
        {
          id: 'n3_t_card',
          label: '遺物・冥婚紅帖夾字',
          text: '紅帖明記借蘇氏陽壽十八載：十二載續大房絕嗣香火，六載奉老太太添齡。',
          requiresClue: 'n3_card_eighteen',
        },
        {
          id: 'n3_t_mat',
          label: '口供・老太太辯詞',
          text: '老太太堅稱沈承宗健在且族譜從未記其亡故，斥責帳房多管閒事。',
          requiresClue: 'n3_mat_claims_adoption',
        },
      ],
    },
  ],
  contradictions: [
    {
      id: 'n3_c1',
      lineA: 'n3_g_heir',
      lineB: 'n3_t_zhao',
      title: '刮譜偽造活人籍',
      summary: '族譜寫沈承宗「遠遊經商」，但趙伯親手替他入殮，油燈下亦顯出刮去的「無嗣絕戶」原字！',
    },
    {
      id: 'n3_c2',
      lineA: 'n3_l_mat',
      lineB: 'n3_t_card',
      title: '兩代連環拆壽十八載',
      summary: '老太太暗帳私增六載，與紅帖夾字「十二載續大房香火、六載奉慈堂添齡」分毫不差！',
    },
  ],
  abacusTarget: 18,
  abacusPrompt: '核平新娘蘇晚娘遭拆走之總陽壽（續大房香火 12 載 ＋ 老太太私納 6 載 ＝ ？載）',
  culpritOptions: [
    { id: 'matriarch', label: '沈氏大房老太太（沈周氏）', detail: '刮改族譜、操辦活人冥婚並私吞六載陽壽' },
    { id: 'heir_ghost', label: '大少爺沈承宗鬼魂作祟', detail: '死人自行回村強娶新娘' },
    { id: 'matchmaker', label: '外縣媒婆騙財害命', detail: '僅為圖謀三十兩嫁妝銀' },
  ],
  methodOptions: [
    { id: 'ghost_marriage', label: '刮譜假過繼＋活人冥婚拆壽', detail: '將蘇氏嫁予死人牌位，把十八載陽壽拆為十二與六' },
    { id: 'hanging_suicide', label: '不堪家規自縊身亡', detail: '單純內宅悲劇，並無改命借壽' },
    { id: 'medicine_swap', label: '喜酒下買命藥', detail: '沿用藥房舊方毒殺新娘' },
  ],
  flowOptions: [
    { id: 'split_12_6', label: '蘇氏短少 18 載 → 12 載續大房空籍，6 載入老太太', detail: '12 + 6 = 18 載，兩筆陰帳相合' },
    { id: 'all_18_matriarch', label: '蘇氏短少 18 載 → 全歸老太太一人延壽', detail: '大房牌位並未分得壽數' },
    { id: 'split_10_8', label: '蘇氏短少 18 載 → 10 載入宗祠，8 載入二房', detail: '由全村宗族平分' },
  ],
  solution: {
    culprit: 'matriarch',
    method: 'ghost_marriage',
    flow: 'split_12_6',
  },
  hints: [
    '先在《青溪總簿》與《沈氏族譜》用油燈照亮暗字，會看見沈承宗其實早已亡故，且蘇氏短少 18 載（12 + 6）。',
    '把族譜中沈承宗「遠遊經商」與趙伯口供「二十年前已死」勾連，再把老太太暗帳「私納六載」與「冥婚紅帖夾字」勾連。',
    '算盤上撥出總數「18」（十位下珠 1 顆 ＝ 10；個位上珠 1 顆＋下珠 3 顆 ＝ 8）。',
  ],
  outcomes: {
    vermilion: {
      seal: 'vermilion',
      title: '照章勾銷（硃砂正印）',
      stampText: '正印絕嗣',
      summary: '當場勾銷老太太偷來的六載並打散大房空籍十二載。老太太當夜猝逝於蒲團上，沈氏大房百年香火就此斷絕。',
      costNote: '大房徹底傾頹，宗祠牌位連夜震落半排；帳亂度上升（+1）。',
      anomalyDelta: 1,
      oilDelta: 0,
      villageShiftHeadline: '村道異聞：沈氏大房一夜成廢宅',
      villageShiftDetail: '次日宗祠正梁無風裂開一線，沈氏老太太坐化在先人牌位前，大房高牆一夕之間生滿枯藤。村裡人開始不敢直視祠堂大門。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '硃砂正印落紙',
          text: '紅印蓋下，宗祠大堂傳來一連串木牌倒塌的清脆劈啪聲，宛如整座沈家的脊梁被人折斷。',
          sfx: 'stamp',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「活人不該給死人續香火。十八載已清，大房絕戶。」',
        },
      ],
    },
    black: {
      seal: 'black',
      title: '移花平帳（黑墨偏印）',
      stampText: '偏印保祠',
      summary: '只勾回老太太私吞的六載，將那十二載「大房香火虧空」暗中攤派到全村公帳之上，保住沈氏宗祠不倒。',
      costNote: '宗祠未塌，但全村人背上十二載無名陰債，青溪坳異變急劇惡化（帳亂度 +2）。',
      anomalyDelta: 2,
      oilDelta: 0,
      villageShiftHeadline: '村道異聞：全村紙燈皆轉慘青，族人互忘名姓',
      villageShiftDetail: '大房喜房的紅燭竟在天亮後重新點燃。村民走過街頭，彼此見面卻喊不出對方名字，只低頭嘀咕著各自的歲數。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '黑墨偏印落紙',
          text: '十二載陰債如墨水暈開，滲進了總簿裡每一個活人的名字之間。窗外紙灰像雪一樣飄進窗欞。',
          sfx: 'anomaly_shift',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「把一房的債分攤給整座村子……我開始明白前任老先生為何會想燒掉這本簿子了。」',
        },
      ],
    },
    self: {
      seal: 'self',
      title: '以身貼補（滴油押指）',
      stampText: '己壽贖魂',
      summary: '勾銷老太太偷借的六載，再以自身燈油補平蘇氏被綁在牌位上的十二載陰契，放蘇晚娘一縷孤魂脫離沈家名冊。',
      costNote: '消耗主角 30% 壽元燈油，不攤派給村民，帳亂度維持不變（+0）。',
      anomalyDelta: 0,
      oilDelta: -30,
      villageShiftHeadline: '村道異聞：空喜房紅燭自熄，紙灰暫歇',
      villageShiftDetail: '老太太壽盡歸西，喜房內那只冰冷的木牌位應聲裂成兩半。蘇晚娘的名字從沈氏族譜上乾淨消失。你的壽元燈又暗了一層。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '燈油滴落宣紙',
          text: '燈油滲透冥婚紅頁，似有一聲極輕的女聲在耳畔道了聲謝，隨風散出窗外。',
          sfx: 'lamp',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「這十二載債我替你接了。往後青溪坳的冊子上，再鎖不住你。」',
        },
      ],
    },
  },
};
