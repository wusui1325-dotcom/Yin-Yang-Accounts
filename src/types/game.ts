export type SealType = 'vermilion' | 'black' | 'self';

export type DocTab = 'ledger' | 'genealogy' | 'records' | 'testimony';

export type GameScreen =
  | 'title'
  | 'prologue'
  | 'day'
  | 'night'
  | 'consequence'
  | 'ending';

export interface DialogueLine {
  speakerId: string;
  speakerName: string;
  portrait?: string;
  corruptedPortrait?: string;
  text: string;
  /** 當帳亂度 >= anomalyMin 時替換成更詭異的台詞 */
  anomalyText?: string;
  anomalyMin?: number;
  sfx?: string;
  emotion?: 'calm' | 'nervous' | 'cold' | 'eerie' | 'shocked';
}

export interface DialogueTopic {
  id: string;
  label: string;
  /** 需要先取得的線索 ID 才會顯示（選填） */
  requiresClue?: string;
  /** 問完此話題後解鎖的線索／口供 ID */
  unlocksClue?: string;
  /** 對話內容 */
  lines: DialogueLine[];
}

export interface EvidenceConfrontation {
  /** 出示哪一條線索／口供 ID */
  clueId: string;
  /** 觸發成功後解鎖的新關鍵線索 ID */
  unlocksClue: string;
  /** 質詢成功後的對話 */
  lines: DialogueLine[];
}

export interface NpcData {
  id: string;
  name: string;
  title: string;
  portrait: string;
  corruptedPortrait?: string;
  /** 在哪個異變等級以上開始顯示異變立繪 */
  corruptAtAnomaly?: number;
  /** 初次見面或點擊時的開場白 */
  greeting: DialogueLine[];
  /** 若某夜做了特定選擇，優先替換的特殊開場白 */
  reactiveGreeting?: {
    nightIndex: number;
    seal: SealType;
    lines: DialogueLine[];
  }[];
  topics: DialogueTopic[];
  confrontations?: EvidenceConfrontation[];
  /** 出示錯誤證物時的預設回應 */
  wrongEvidenceReply: string;
}

export interface RelicHotspot {
  id: string;
  label: string;
  /** 百分比座標 (0-100) */
  x: number;
  y: number;
  description: string;
  unlocksClue?: string;
}

export interface RelicData {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  intro: string;
  hotspots: RelicHotspot[];
}

export interface LocationData {
  id: string;
  name: string;
  subtitle: string;
  background: string;
  corruptedBackground?: string;
  description: string;
  npcIds: string[];
  relicId?: string;
  /** 到達此地自動收集的檔案線索 ID */
  autoUnlockClue?: string;
}

export interface LedgerPinLine {
  id: string;
  /** 顯示於文書上的標題或欄位名 */
  label: string;
  /** 一般燈光下顯示的陽面文字 */
  text: string;
  /** 提油燈照射後浮現的硃砂暗行（若無則為一般文書行） */
  hiddenCinnabar?: string;
  /** 第四、五夜專屬：未鎖燈時文字會出現干擾幻象 */
  mutatesWithoutLamp?: boolean;
  /** 需要先收集某線索才會出現在口供遺物頁 */
  requiresClue?: string;
}

export interface LedgerSection {
  id: string;
  tab: DocTab;
  title: string;
  subtitle: string;
  stampMark?: string;
  lines: LedgerPinLine[];
}

export interface ContradictionRule {
  id: string;
  lineA: string;
  lineB: string;
  title: string;
  summary: string;
}

export interface DeductionOption {
  id: string;
  label: string;
  detail: string;
}

export interface SealOutcome {
  seal: SealType;
  title: string;
  stampText: string;
  summary: string;
  costNote: string;
  anomalyDelta: number;
  oilDelta: number;
  epilogueLines: DialogueLine[];
  villageShiftHeadline: string;
  villageShiftDetail: string;
}

export interface NightCaseData {
  nightIndex: number;
  chapterTitle: string;
  dateLabel: string;
  weatherLabel: string;
  victimSummary: string;
  /** 本夜開頭引子對話 */
  openingLines: DialogueLine[];
  locations: LocationData[];
  npcs: Record<string, NpcData>;
  relics: Record<string, RelicData>;
  /** 進入夜半查帳前至少需掌握的關鍵線索 ID 列表 */
  requiredCluesForNight: string[];
  /** 所有線索的簡短名稱與摘要（用於口供夾與出示證物選單） */
  clueCatalog: Record<string, { title: string; summary: string; source: string }>;
  /** 夜半查帳文書 */
  documents: LedgerSection[];
  /** 本夜所有可連結的矛盾規則 */
  contradictions: ContradictionRule[];
  /** 算盤需核平的陽壽差額 */
  abacusTarget: number;
  abacusPrompt: string;
  /** 結案三欄選項 */
  culpritOptions: DeductionOption[];
  methodOptions: DeductionOption[];
  flowOptions: DeductionOption[];
  solution: {
    culprit: string;
    method: string;
    flow: string;
  };
  /** 溫和提示（防卡關，分層給出） */
  hints: string[];
  /** 三種銷帳印信的後果（self 在第 2 夜起開放，第 1 夜僅前兩者） */
  outcomes: Partial<Record<SealType, SealOutcome>>;
}

export interface EndingData {
  id: 'iron_clerk' | 'hollow_village' | 'self_balance' | 'burn_ledger';
  title: string;
  stampLabel: string;
  subtitle: string;
  paragraphs: string[];
  closingQuote: string;
}

export interface GameState {
  screen: GameScreen;
  nightIndex: number;
  anomaly: number;
  lampOil: number;
  strictCount: number;
  bendCount: number;
  selfCount: number;
  decisions: Record<number, SealType>;
  /** 當前夜晚的探索進度 */
  currentLocationId: string;
  unlockedClues: string[];
  readTopics: string[];
  confrontedIds: string[];
  inspectedHotspots: string[];
  /** 當前夜晚的查帳進度 */
  foundContradictions: string[];
  revealedCinnabar: string[];
  abacusVerified: boolean;
  deductionSolved: boolean;
  selectedCulprit: string;
  selectedMethod: string;
  selectedFlow: string;
  /** 最後剛落下的印（供 consequence 畫面顯示） */
  lastSeal: SealType | null;
  /** 已觸發的結局 ID */
  endingId: EndingData['id'] | null;
  /** 音效開關 */
  muted: boolean;
}
