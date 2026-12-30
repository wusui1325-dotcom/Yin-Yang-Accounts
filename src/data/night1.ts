import { NightCaseData } from '../types/game';

export const NIGHT_1: NightCaseData = {
  nightIndex: 1,
  chapterTitle: '第一夜・井邊的迎客鞋',
  dateLabel: '光緒廿七年 九月初三',
  weatherLabel: '薄霧・陰寒',
  victimSummary: '老木匠沈木清晨無病坐化於古井台，布鞋卻朝井外並排放成「迎客」之勢。',
  openingLines: [
    {
      speakerId: 'narrator',
      speakerName: '晨霧・青溪坳',
      text: '天剛蒙蒙亮，義莊的老卒趙伯便來敲響帳房門板：古井院落裡出事了。',
      sfx: 'clapper',
    },
    {
      speakerId: 'watchman',
      speakerName: '義莊老卒・趙伯',
      portrait: './assets/char_watchman.png',
      text: '「新來的先生，沈木老匠人坐在井台邊沒了氣。身上半點傷也沒有，可他那雙布鞋……擺得邪門，像是在請什麼東西上岸。」',
      emotion: 'nervous',
    },
    {
      speakerId: 'clerk',
      speakerName: '記帳先生（你）',
      portrait: './assets/char_clerk.png',
      text: '「先去古井院落看遺物，再找族裡人問話。記住，多聽他們說出口的年份與生辰，夜裡回帳房一一核對。」',
      emotion: 'calm',
    },
  ],
  locations: [
    {
      id: 'well',
      name: '古井院落',
      subtitle: '老木匠坐化處・遺物現場',
      background: './assets/scene_well.png',
      description: '青石井台還泛著夜露，柳枝垂在井口上方。老木匠的屍身剛被抬走，唯獨那雙布鞋還原封不動擺在石沿。',
      npcIds: ['watchman'],
      relicId: 'relic_shoes',
    },
    {
      id: 'village',
      name: '青溪村道',
      subtitle: '沈氏牌坊下・族叔候著',
      background: './assets/scene_village_day.png',
      corruptedBackground: './assets/scene_village_eerie.png',
      description: '石板路潮濕陰冷，族叔沈富貴手裡捻著一串油亮的念珠，正在祠堂轉角處張望。',
      npcIds: ['fugui'],
    },
    {
      id: 'hall',
      name: '沈氏宗祠',
      subtitle: '調閱族譜與修橋功德碑',
      background: './assets/scene_ancestral_hall.png',
      description: '香案上青煙細細，兩側書櫃存放著本村《沈氏族譜》與歷年《功德簿》。你順手抄錄了相關條目。',
      npcIds: [],
      autoUnlockClue: 'n1_bridge_merit',
    },
  ],
  npcs: {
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
          text: '「沈木這老實人，上個月還替村口修好石橋，身子骨硬朗得很，怎麼說走就走了？先生，你細看看井邊那雙鞋吧。」',
        },
      ],
      topics: [
        {
          id: 'n1_zhao_body',
          label: '問詢死狀與時辰',
          unlocksClue: 'n1_wet_hem',
          lines: [
            {
              speakerId: 'watchman',
              speakerName: '義莊老卒・趙伯',
              portrait: './assets/char_watchman.png',
              text: '「卯時頭上發現的，人靠在井沿上，臉色發青，像是被什麼冰東西抽乾了熱氣。」',
            },
            {
              speakerId: 'watchman',
              speakerName: '義莊老卒・趙伯',
              portrait: './assets/char_watchman.png',
              text: '「奇怪的是，天沒下雨，井繩也是乾的，可沈木的褲腳卻濕得能擰出水來——而他明明沒掉進井裡。」',
              emotion: 'eerie',
            },
          ],
        },
        {
          id: 'n1_zhao_fugui',
          label: '問詢昨晚井邊有何異動',
          unlocksClue: 'n1_midnight_visitor',
          lines: [
            {
              speakerId: 'watchman',
              speakerName: '義莊老卒・趙伯',
              portrait: './assets/char_watchman.png',
              text: '「我三更打更經過巷口時，遠遠瞧見一個人提著白燈籠從這院子溜出去，身形圓胖，走路一拐一拐的，手裡還抱著本紅皮簿子。」',
            },
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「紅皮簿子……那是宗祠裡放生辰八字帖的夾冊。村裡腿腳微跛又掌鑰匙的，只有族叔沈富貴。」',
              emotion: 'calm',
            },
          ],
        },
      ],
      confrontations: [
        {
          clueId: 'n1_shoe_lime',
          unlocksClue: 'n1_water_substitute',
          lines: [
            {
              speakerId: 'watchman',
              speakerName: '義莊老卒・趙伯',
              portrait: './assets/char_watchman.png',
              text: '「鞋底沾著白石灰與硃砂灰？！哎呀……老一輩講過，那是鄉下邪門術士擺『替水陣』用的！把鞋尖朝外擺在井邊，就能讓該遭水厄的人逃過一劫，拉另一個人替他填命！」',
              emotion: 'shocked',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「這事我一個看義莊的粗人說不準，先生不妨去問問沈富貴，或者仔細查查古井遺物。」',
    },
    fugui: {
      id: 'fugui',
      name: '沈富貴',
      title: '沈氏族叔・管事',
      portrait: './assets/char_fugui.png',
      corruptedPortrait: './assets/char_fugui_eerie.png',
      corruptAtAnomaly: 3,
      greeting: [
        {
          speakerId: 'fugui',
          speakerName: '族叔・沈富貴',
          portrait: './assets/char_fugui.png',
          text: '「新來的帳房先生啊。沈木年紀大了，壽數到了也是天命，你照規矩在總簿上劃掉名字便是，何必大清早四處打聽？」',
        },
      ],
      topics: [
        {
          id: 'n1_fugui_age',
          label: '探問沈木的年紀與生辰',
          unlocksClue: 'n1_fugui_lie_age',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「沈管事掌管祠堂鑰匙多年，可記得沈木今年高壽？我翻舊帳時，見他名下似乎還剩幾年餘數。」',
            },
            {
              speakerId: 'fugui',
              speakerName: '族叔・沈富貴',
              portrait: './assets/char_fugui.png',
              text: '「嗐，哪有什麼餘數！沈木生於道光十九年己亥，今年實打實六十二歲，命中本就該止於此數。倒是你別信前任那老糊塗記的亂帳！」',
              emotion: 'nervous',
            },
          ],
        },
        {
          id: 'n1_fugui_illness',
          label: '問起他近來的身體與官司',
          unlocksClue: 'n1_fugui_drown_dream',
          lines: [
            {
              speakerId: 'fugui',
              speakerName: '族叔・沈富貴',
              portrait: './assets/char_fugui.png',
              text: '「我？我硬朗得很！前陣子是有點咳水痰，算命的瞎說我今年犯『丙申水厄』過不去這道坎……可你看，我昨晚睡得踏實極了，今早氣色多好！」',
            },
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「（氣色雖好，袖口裡卻隱約飄著一股井底青苔與白石灰的味道。）」',
              emotion: 'cold',
            },
          ],
        },
      ],
      confrontations: [
        {
          clueId: 'n1_midnight_visitor',
          unlocksClue: 'n1_fugui_confession_slip',
          lines: [
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「沈管事說昨晚睡得踏實？可三更打更時，趙伯親眼看見你抱著宗祠的紅皮生辰冊，從古井院子一瘸一拐地出來。」',
            },
            {
              speakerId: 'fugui',
              speakerName: '族叔・沈富貴',
              portrait: './assets/char_fugui.png',
              text: '「胡、胡說！那老頭眼花！我……我只是半夜去祠堂鎖門，順道借個路！生辰八字帖墨跡陳舊，我幫著描了一遍字，能算什麼大事？！」',
              emotion: 'shocked',
            },
            {
              speakerId: 'clerk',
              speakerName: '記帳先生（你）',
              portrait: './assets/char_clerk.png',
              text: '「幫著描字，卻把別人的己亥年描成了自己的癸卯年。這筆口供，我記下了。」',
              emotion: 'cold',
            },
          ],
        },
      ],
      wrongEvidenceReply: '「先生拿這東西給我看作甚？沒憑沒據的，別污衊長輩清白！」',
    },
  },
  relics: {
    relic_shoes: {
      id: 'relic_shoes',
      name: '井邊迎客布鞋',
      subtitle: '老木匠沈木遺物・古井石沿發現',
      image: './assets/relic_shoes.png',
      intro: '一雙手工納底的舊黑布鞋，並排擺在潮濕的井台邊，鞋頭筆直朝向院門之外。點擊鞋身可疑處細查。',
      hotspots: [
        {
          id: 'hs_shoe_sole',
          label: '細察鞋底灰跡',
          x: 54,
          y: 72,
          description: '鞋底縫線裡卡著新鮮的白石灰粉與細碎硃砂末——老木匠平日只沾木屑，這分明是有人刻意沾粉畫陣、將鞋挪至此處。',
          unlocksClue: 'n1_shoe_lime',
        },
        {
          id: 'hs_shoe_inside',
          label: '翻看鞋墊夾層',
          x: 42,
          y: 44,
          description: '右腳鞋墊底下壓著半張被井水浸軟的紅紙條，殘存墨跡寫著「己亥換癸卯，借六載」。',
          unlocksClue: 'n1_shoe_paper',
        },
      ],
    },
  },
  requiredCluesForNight: ['n1_shoe_paper', 'n1_fugui_lie_age'],
  clueCatalog: {
    n1_wet_hem: {
      title: '乾井濕褲腳',
      summary: '老木匠未落井，褲腳卻滴水冰冷，疑遭水厄轉嫁。',
      source: '趙伯口供',
    },
    n1_midnight_visitor: {
      title: '三更紅皮冊身影',
      summary: '趙伯三更見一微跛胖影抱著宗祠生辰冊離開古井院落。',
      source: '趙伯口供',
    },
    n1_shoe_lime: {
      title: '鞋底石灰與硃砂',
      summary: '迎客布鞋底沾滿新鮮白石灰與硃砂末，非木匠平日所沾。',
      source: '遺物勘驗',
    },
    n1_shoe_paper: {
      title: '鞋墊藏紅紙條',
      summary: '右鞋墊藏著半張紅紙條：「己亥換癸卯，借六載」。',
      source: '遺物勘驗',
    },
    n1_water_substitute: {
      title: '替水擺鞋邪陣',
      summary: '趙伯指出石灰配迎客鞋是「替水陣」，用以拉人代受水厄。',
      source: '質詢趙伯',
    },
    n1_fugui_lie_age: {
      title: '族叔咬定壽數已盡',
      summary: '沈富貴一口咬定沈木今年六十二歲本該壽盡，不許翻舊帳。',
      source: '沈富貴口供',
    },
    n1_fugui_drown_dream: {
      title: '族叔原犯水厄',
      summary: '沈富貴承認先前算命說他今年犯水厄，今日卻突然氣色紅潤。',
      source: '沈富貴口供',
    },
    n1_fugui_confession_slip: {
      title: '偷描生辰帖破綻',
      summary: '被戳破三更出行後，沈富貴失口承認半夜動過宗祠生辰八字帖。',
      source: '質詢沈富貴',
    },
    n1_bridge_merit: {
      title: '老木匠修橋功德',
      summary: '功德簿載：沈木獨力修繕青溪石橋，積陰德甚厚，尚未結算。',
      source: '沈氏宗祠',
    },
  },
  documents: [
    {
      id: 'n1_doc_ledger',
      tab: 'ledger',
      title: '《青溪總簿・木字柒號》',
      subtitle: '提油燈細照紙面，可顯出字縫中的硃砂暗行',
      stampMark: '虧空未平',
      lines: [
        {
          id: 'n1_l_mu',
          label: '戶名：沈木（老木匠）',
          text: '田租二畝，歲繳穀四石，本年已清。',
          hiddenCinnabar: '【暗帳】原定陽壽六十八載；實終六十二載。無故短少「六載」，去向不明。',
        },
        {
          id: 'n1_l_fugui',
          label: '戶名：沈富貴（宗祠管事）',
          text: '代收香油銀十二兩，帳面平。',
          hiddenCinnabar: '【暗帳】原定陽壽五十八載（今秋水厄當絕）；實存忽增至六十四載，多出「六載」！',
        },
        {
          id: 'n1_l_note',
          label: '帳尾批註',
          text: '凡陽壽盈虧不平者，三日內必牽連鄰戶生橫禍。',
        },
      ],
    },
    {
      id: 'n1_doc_genealogy',
      tab: 'genealogy',
      title: '《沈氏族譜・生辰錄》',
      subtitle: '宗祠紅皮生辰冊副本',
      lines: [
        {
          id: 'n1_g_mu',
          label: '沈木・生卒干支',
          text: '道光十九年（己亥）生，年六十二。頁角墨跡新重，似有刮改。',
          hiddenCinnabar: '【硃批原錄】原筆跡為「壽止六十八」，昨夜遭人以新墨塗改成六十二。',
        },
        {
          id: 'n1_g_fugui',
          label: '沈富貴・生卒干支',
          text: '道光廿三年（癸卯）生，今年五十八。八字旁被偷改為「己亥水避」。',
        },
      ],
    },
    {
      id: 'n1_doc_records',
      tab: 'records',
      title: '《青溪功德簿・近年存檔》',
      subtitle: '祠堂香火與善行錄',
      lines: [
        {
          id: 'n1_r_bridge',
          label: '光緒廿七年夏・修橋錄',
          text: '木匠沈木自費木石修青溪斷橋，活人無算。陰司記「善功一筆」，折合六載陰德。',
        },
        {
          id: 'n1_r_fugui',
          label: '光緒廿七年秋・捐獻錄',
          text: '管事沈富貴報捐燈油三斤，實則挪用祠堂公款，無功反虧。',
        },
      ],
    },
    {
      id: 'n1_doc_testimony',
      tab: 'testimony',
      title: '《口供箋與遺物錄》',
      subtitle: '白日走訪所得實證',
      lines: [
        {
          id: 'n1_t_shoe',
          label: '遺物・鞋墊紅紙條',
          text: '老木匠鞋墊暗藏紅紙條，上書「己亥換癸卯，借六載」，鞋底沾白石灰。',
          requiresClue: 'n1_shoe_paper',
        },
        {
          id: 'n1_t_fugui_lie',
          label: '口供・沈富貴證詞',
          text: '沈富貴咬定沈木命中只該活六十二歲，絕無餘數，卻否認動過生辰冊。',
          requiresClue: 'n1_fugui_lie_age',
        },
        {
          id: 'n1_t_slip',
          label: '質詢・沈富貴失口',
          text: '被趙伯證詞戳破後，沈富貴承認三更私入祠堂「描過生辰八字帖」。',
          requiresClue: 'n1_fugui_confession_slip',
        },
      ],
    },
  ],
  contradictions: [
    {
      id: 'n1_c1',
      lineA: 'n1_l_mu',
      lineB: 'n1_t_fugui_lie',
      title: '虛報壽盡之謊',
      summary: '沈富貴咬定老木匠命中止於六十二歲，但總簿暗帳明載其原定陽壽為六十八載，短少六載！',
    },
    {
      id: 'n1_c2',
      lineA: 'n1_l_fugui',
      lineB: 'n1_g_fugui',
      title: '偷改生辰轉水厄',
      summary: '沈富貴原定五十八載遇水厄而終，卻在族譜偷改「己亥水避」，帳面憑空多出六載陽壽！',
    },
  ],
  abacusTarget: 6,
  abacusPrompt: '核對老木匠短少與沈富貴暴增之陽壽差額（原壽 68 − 實終 62 ＝ ？載）',
  culpritOptions: [
    { id: 'fugui', label: '族叔・沈富貴', detail: '掌祠堂鑰匙，原犯水厄，半夜私改生辰冊' },
    { id: 'watchman', label: '義莊老卒・趙伯', detail: '三更打更途經古井，清晨最早報信' },
    { id: 'mu', label: '老木匠・沈木本人', detail: '自願在井台擺鞋坐化' },
  ],
  methodOptions: [
    { id: 'swap_birth', label: '偷改生辰帖＋井邊擺鞋替水陣', detail: '以己亥換癸卯，將自身水厄轉嫁給老木匠' },
    { id: 'poison_well', label: '井水投毒偽造壽盡', detail: '在井水中下藥害死老木匠' },
    { id: 'merit_theft', label: '私吞修橋香油錢', detail: '剋扣祠堂銀兩導致老木匠鬱結而亡' },
  ],
  flowOptions: [
    { id: 'mu_to_fugui_6', label: '沈木短少 6 載 → 全數流入沈富貴名下', detail: '58 載增至 64 載，收支差額正好 6 載' },
    { id: 'mu_to_clan_6', label: '沈木短少 6 載 → 撥入宗祠公帳', detail: '化作全村香火均分' },
    { id: 'fugui_to_mu_6', label: '沈富貴倒貼 6 載 → 歸還老木匠', detail: '陽壽倒流導致水厄反噬' },
  ],
  solution: {
    culprit: 'fugui',
    method: 'swap_birth',
    flow: 'mu_to_fugui_6',
  },
  hints: [
    '先點開「提燈照暗帳」，在《青溪總簿》用手指滑動油燈照亮沈木與沈富貴名下的硃砂暗行。',
    '試著用下方「核對夾」，把沈木暗帳的「原定六十八載」與沈富貴的口供「只該活六十二歲」勾連起來。',
    '老木匠原壽 68 實終 62，沈富貴原壽 58 實存 64——算盤上請撥出差額「6」（上珠 1 顆代表 5，下珠 1 顆代表 1）。',
  ],
  outcomes: {
    vermilion: {
      seal: 'vermilion',
      title: '照章勾銷（硃砂正印）',
      stampText: '正印追壽',
      summary: '嚴格依陰司鐵律，立刻從沈富貴名下抽回偷借的六載陽壽，令其當夜應驗原本的水厄。',
      costNote: '帳面秩序嚴明，但沈富貴當夜必死；帳亂度小幅上升（+1）。',
      anomalyDelta: 1,
      oilDelta: 0,
      villageShiftHeadline: '村道異聞：沈富貴「乾溺」於床榻',
      villageShiftDetail: '次日清晨，族人發現沈富貴死在乾燥的木床上，口鼻卻湧出混著水草的井水。村口石碑上，不知何時多刻了一行無人認得的細字。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '硃砂正印落紙',
          text: '印泥觸紙的一瞬，整張榆木書案發出低沉悶響。遠處村巷傳來一聲撕裂夜空的嗆水慘叫，旋即歸於死寂。',
          sfx: 'stamp',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「六載已抽回，木字柒號平帳。天理不欠人，人也別想欠天理。」',
        },
      ],
    },
    black: {
      seal: 'black',
      title: '移花平帳（黑墨偏印）',
      stampText: '偏印挪功',
      summary: '不取沈富貴性命，改將老木匠生前「修橋積下的六載陰德」私自劃撥填平這筆虧空。',
      costNote: '沈富貴保住一命，但帳簿規矩受損，村中陰異大增（帳亂度 +2）。',
      anomalyDelta: 2,
      oilDelta: 0,
      villageShiftHeadline: '村道異聞：古井夜半傳出刨木聲',
      villageShiftDetail: '沈富貴活下來了，卻整日臉色慘白、渾身濕冷。每逢入夜，古井裡便傳出空洞的刨木聲，而見過沈富貴的人都說——他走路再沒了腳步聲。',
      epilogueLines: [
        {
          speakerId: 'narrator',
          speakerName: '黑墨偏印落紙',
          text: '黑墨滲入宣紙，功德簿上「修橋善功」四字當場化作一團濕冷墨漬。窗外的白紙燈籠，悄悄泛起了一層慘淡的青霧。',
          sfx: 'anomaly_shift',
        },
        {
          speakerId: 'clerk',
          speakerName: '記帳先生（你）',
          portrait: './assets/char_clerk.png',
          text: '「帳面是平了……只是被我挪走功德的那口古井，今晚恐怕不會太安生。」',
        },
      ],
    },
  },
};
