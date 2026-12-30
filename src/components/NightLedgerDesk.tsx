import React, { useMemo, useRef, useState } from 'react';
import {
  DocTab,
  GameState,
  LedgerPinLine,
  NightCaseData,
  SealType,
} from '../types/game';
import { soundEngine } from '../audio/soundEngine';
import { AnomalyOverlay } from './AnomalyOverlay';
import { PixelAbacus } from './PixelAbacus';
import {
  AbacusIcon,
  BookIcon,
  CluePinIcon,
  LampIcon,
  SealIcon,
  ThreadLinkIcon,
} from './PixelIcons';

interface NightLedgerDeskProps {
  night: NightCaseData;
  state: GameState;
  onRevealCinnabar: (lineId: string) => void;
  onFoundContradiction: (contradictionId: string) => void;
  onAbacusVerified: () => void;
  onUpdateDeduction: (field: 'culprit' | 'method' | 'flow', value: string) => void;
  onDeductionSolved: () => void;
  onApplySeal: (seal: SealType) => void;
  onTriggerBurnEnding: () => void;
}

type MobileTab = DocTab | 'verdict';

const DOC_TABS: { id: DocTab; label: string; mobileLabel: string }[] = [
  { id: 'ledger', label: '青溪總簿', mobileLabel: '總簿' },
  { id: 'genealogy', label: '族譜公契', mobileLabel: '族譜' },
  { id: 'records', label: '功德舊檔', mobileLabel: '舊檔' },
  { id: 'testimony', label: '口供遺物', mobileLabel: '口供' },
];

export const NightLedgerDesk: React.FC<NightLedgerDeskProps> = ({
  night,
  state,
  onRevealCinnabar,
  onFoundContradiction,
  onAbacusVerified,
  onUpdateDeduction,
  onDeductionSolved,
  onApplySeal,
  onTriggerBurnEnding,
}) => {
  const [activeTab, setActiveTab] = useState<DocTab>('ledger');
  const [mobileView, setMobileView] = useState<MobileTab>('ledger');
  const [lampOn, setLampOn] = useState(false);
  const [lampLocked, setLampLocked] = useState(false);
  const [lampPos, setLampPos] = useState<{ x: number; y: number }>({ x: 50, y: 45 });

  // 核對夾（Slot A & Slot B）
  const [slotA, setSlotA] = useState<LedgerPinLine | null>(null);
  const [compareFeedback, setCompareFeedback] = useState<{
    type: 'ok' | 'fail' | 'info';
    text: string;
  } | null>(null);

  // 結案驗帳反饋與覆查提示
  const [verifyFeedback, setVerifyFeedback] = useState<string | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [stampingSeal, setStampingSeal] = useState<string | null>(null);

  const paperRef = useRef<HTMLDivElement | null>(null);

  // 檢視目前視口是否為平板／桌面雙欄模式（用簡單 matchMedia hook）
  const [isWide, setIsWide] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 860 : false
  );

  React.useEffect(() => {
    const mq = window.matchMedia('(min-width: 860px)');
    const handler = () => setIsWide(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const currentDocTab: DocTab = isWide
    ? activeTab
    : mobileView === 'verdict'
    ? activeTab
    : mobileView;

  const visibleSections = useMemo(
    () => night.documents.filter((d) => d.tab === currentDocTab),
    [night.documents, currentDocTab]
  );

  // 燈油決定油燈光暈半徑
  const lampRadiusPx = Math.max(95, Math.round(125 + (state.lampOil / 100) * 65));

  const toggleLamp = () => {
    soundEngine.playSfx('lamp');
    setLampOn((prev) => {
      if (prev) setLampLocked(false);
      return !prev;
    });
  };

  const toggleLampLock = () => {
    soundEngine.playSfx('lamp', { volume: 0.5 });
    if (!lampOn) setLampOn(true);
    setLampLocked((prev) => !prev);
  };

  const updateLampPointer = (clientX: number, clientY: number, isTouch: boolean) => {
    if (!lampOn || lampLocked || !paperRef.current) return;
    const rect = paperRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    // 觸控時向上偏移 36px，避免手指遮擋被照亮的硃砂字
    const yPx = clientY - rect.top - (isTouch ? 36 : 0);
    const y = (yPx / rect.height) * 100;
    setLampPos({
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(5, Math.min(95, y)),
    });
  };

  const isLineIlluminated = (line: LedgerPinLine): boolean => {
    if (!line.hiddenCinnabar) return false;
    if (line.mutatesWithoutLamp) {
      // 第四、五夜自變字：必須開燈且鎖燈（或正開燈照著）
      return lampOn && (lampLocked || state.revealedCinnabar.includes(line.id));
    }
    return lampOn || state.revealedCinnabar.includes(line.id);
  };

  const handleTapLine = (line: LedgerPinLine) => {
    // 若開燈且該行有硃砂暗字尚未記錄，先照亮它
    if (lampOn && line.hiddenCinnabar && !state.revealedCinnabar.includes(line.id)) {
      soundEngine.playSfx('lamp', { volume: 0.55 });
      onRevealCinnabar(line.id);
    }

    // 核對夾雙槽比對邏輯
    if (!slotA) {
      soundEngine.playSfx('page_turn', { volume: 0.55 });
      setSlotA(line);
      setCompareFeedback({
        type: 'info',
        text: `已夾入「${line.label}」——請翻閱另一頁文書或口供，點擊矛盾條目進行紅線勾連。`,
      });
      return;
    }

    if (slotA.id === line.id) {
      setSlotA(null);
      setCompareFeedback(null);
      return;
    }

    // 檢查是否命中本夜任何矛盾規則
    const matched = night.contradictions.find(
      (c) =>
        (c.lineA === slotA.id && c.lineB === line.id) ||
        (c.lineA === line.id && c.lineB === slotA.id)
    );

    if (matched) {
      if (state.foundContradictions.includes(matched.id)) {
        soundEngine.playSfx('page_turn', { volume: 0.5 });
        setCompareFeedback({
          type: 'info',
          text: `此處矛盾「${matched.title}」先前已勾連登錄。`,
        });
      } else {
        soundEngine.playSfx('contradiction');
        onFoundContradiction(matched.id);
        setCompareFeedback({
          type: 'ok',
          text: `紅線勾連成立【${matched.title}】：${matched.summary}`,
        });
      }
      setSlotA(null);
    } else {
      soundEngine.playSfx('verify_fail', { volume: 0.58 });
      setCompareFeedback({
        type: 'fail',
        text: `「${slotA.label}」與「${line.label}」尚無法構成直接帳目矛盾，請再細查硃砂暗行與口供。`,
      });
      setSlotA(null);
    }
  };

  const handleVerifyDeduction = () => {
    const errors: string[] = [];
    if (!state.abacusVerified) {
      errors.push('紫檀算盤差額尚未核平');
    }
    if (state.foundContradictions.length < night.contradictions.length) {
      errors.push(
        `尚餘 ${night.contradictions.length - state.foundContradictions.length} 處帳目矛盾未紅線勾連`
      );
    }
    if (state.selectedCulprit !== night.solution.culprit) {
      errors.push('「動手腳之人」帳實不符');
    }
    if (state.selectedMethod !== night.solution.method) {
      errors.push('「改命手法」與物證暗帳未合');
    }
    if (state.selectedFlow !== night.solution.flow) {
      errors.push('「陽壽流向」收支未平');
    }

    if (errors.length === 0) {
      soundEngine.playSfx('verify_ok');
      setVerifyFeedback('四柱俱合，帳實相符！請揀選官印，正式平銷此夜因果債。');
      onDeductionSolved();
    } else {
      soundEngine.playSfx('verify_fail');
      setVerifyFeedback(`驗帳未平：${errors.join('；')}。`);
    }
  };

  const triggerSeal = (seal: SealType, stampLabel: string) => {
    if (stampingSeal) return;
    soundEngine.playSfx(seal === 'black' ? 'anomaly_shift' : seal === 'self' ? 'lamp' : 'stamp');
    setStampingSeal(stampLabel);
    window.setTimeout(() => {
      setStampingSeal(null);
      onApplySeal(seal);
    }, 900);
  };

  const triggerBurn = () => {
    if (stampingSeal) return;
    soundEngine.playSfx('anomaly_shift');
    setStampingSeal('傾燈焚簿');
    window.setTimeout(() => {
      setStampingSeal(null);
      onTriggerBurnEnding();
    }, 950);
  };

  const canUseSelfSeal =
    night.outcomes.self !== undefined &&
    (night.nightIndex === 5
      ? state.lampOil > 0 || state.selfCount > 0
      : state.lampOil >= 30);

  const canBurnLedger =
    night.nightIndex === 5 &&
    (state.unlockedClues.includes('n5_burn_secret') ||
      state.unlockedClues.includes('n5_truth_unlocked') ||
      state.selfCount > 0);

  const renderDocumentsPane = () => (
    <div className="night-pane-left" style={{ position: 'relative', background: 'var(--ink-deep)' }}>
      {/* 文書分頁列（平板端固定顯示四本冊籍） */}
      {isWide && (
        <div className="tab-bar">
          {DOC_TABS.map((t) => (
            <button
              key={t.id}
              className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playSfx('page_turn', { volume: 0.55 });
                setActiveTab(t.id);
              }}
            >
              <BookIcon size={14} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* 油燈控制工具條 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 6,
          padding: '6px 10px',
          background: 'var(--ink-wood)',
          borderBottom: '2px solid var(--ink-border)',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className={`btn-ink ${lampOn ? 'btn-cinnabar' : ''}`}
            style={{ minHeight: 38, padding: '4px 10px', fontSize: 13 }}
            onClick={toggleLamp}
          >
            <LampIcon size={15} />
            <span>{lampOn ? '油燈已點亮' : '提燈照暗帳'}</span>
          </button>
          <button
            className={`btn-ink ${lampLocked ? 'btn-paper' : ''}`}
            style={{ minHeight: 38, padding: '4px 10px', fontSize: 13 }}
            onClick={toggleLampLock}
          >
            <span>{lampLocked ? '已鎖燈定字' : '鎖燈定字'}</span>
          </button>
        </div>

        <div className="pixel-heading" style={{ fontSize: 12, color: 'var(--amber-warm)' }}>
          矛盾勾連：{state.foundContradictions.length} / {night.contradictions.length}
        </div>
      </div>

      {/* 線裝宣紙文書捲動閱讀區（老榆木書案實圖底） */}
      <div
        ref={paperRef}
        className="scroll-y desk-wood-bg"
        onMouseMove={(e) => updateLampPointer(e.clientX, e.clientY, false)}
        onTouchMove={(e) => {
          if (e.touches[0]) {
            updateLampPointer(e.touches[0].clientX, e.touches[0].clientY, true);
          }
        }}
        style={{
          flex: 1,
          padding: 12,
          position: 'relative',
        }}
      >
        {/* 油燈點亮時的昏黃燭光罩 */}
        {lampOn && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 6,
              background: lampLocked
                ? 'radial-gradient(circle at 50% 45%, rgba(223, 177, 101, 0.14) 0%, rgba(18, 14, 11, 0.22) 85%)'
                : `radial-gradient(${lampRadiusPx}px circle at ${lampPos.x}% ${lampPos.y}%, rgba(223, 177, 101, 0.22) 0%, rgba(24, 18, 14, 0.56) 72%, rgba(14, 11, 9, 0.82) 100%)`,
            }}
          />
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, position: 'relative', zIndex: 2 }}>
          {visibleSections.map((section) => (
            <div key={section.id} className="paper-sheet" style={{ padding: '12px 14px', position: 'relative' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 8,
                  borderBottom: '2px solid var(--ink-wood-light)',
                  paddingBottom: 6,
                  marginBottom: 10,
                }}
              >
                <div>
                  <div className="pixel-heading" style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink-deep)' }}>
                    {section.title}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-wood-light)' }}>
                    {section.subtitle}
                  </div>
                </div>
                {section.stampMark && (
                  <span
                    className="pixel-heading"
                    style={{
                      border: '2px solid var(--cinnabar)',
                      color: 'var(--cinnabar)',
                      padding: '2px 6px',
                      fontSize: 11,
                      transform: 'rotate(-3deg)',
                      flexShrink: 0,
                    }}
                  >
                    {section.stampMark}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {section.lines
                  .filter(
                    (ln) =>
                      !ln.requiresClue || state.unlockedClues.includes(ln.requiresClue)
                  )
                  .map((line) => {
                    const isPinned = slotA?.id === line.id;
                    const linkedRules = night.contradictions.filter(
                      (c) =>
                        state.foundContradictions.includes(c.id) &&
                        (c.lineA === line.id || c.lineB === line.id)
                    );
                    const lit = isLineIlluminated(line);
                    const isMutating = Boolean(line.mutatesWithoutLamp && !lit);

                    return (
                      <button
                        key={line.id}
                        type="button"
                        onClick={() => handleTapLine(line)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '10px 11px',
                          background: isPinned
                            ? 'rgba(174, 59, 46, 0.16)'
                            : linkedRules.length > 0
                            ? 'rgba(67, 83, 77, 0.16)'
                            : 'rgba(223, 210, 182, 0.45)',
                          border: isPinned
                            ? '2px solid var(--cinnabar-bright)'
                            : linkedRules.length > 0
                            ? '2px solid var(--moss-ghost)'
                            : '1px solid var(--paper-dark)',
                          cursor: 'pointer',
                          color: 'var(--ink-deep)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 6,
                            marginBottom: 4,
                          }}
                        >
                          <span className="pixel-heading" style={{ fontSize: 13, fontWeight: 700 }}>
                            {line.label}
                          </span>
                          <span
                            className="pixel-heading"
                            style={{
                              fontSize: 11,
                              color: isPinned
                                ? 'var(--cinnabar)'
                                : linkedRules.length > 0
                                ? 'var(--moss-deep)'
                                : 'var(--ink-wood-light)',
                            }}
                          >
                            {isPinned
                              ? '[已夾入核對]'
                              : linkedRules.length > 0
                              ? '[已紅線勾連]'
                              : '點此核對'}
                          </span>
                        </div>

                        {/* 陽面文字（若為自變字且未鎖燈，加上抖動提示） */}
                        <div
                          className={isMutating ? 'anomaly-jitter' : undefined}
                          style={{
                            fontSize: 14,
                            lineHeight: 1.6,
                            color: isMutating ? '#54322a' : 'var(--ink-deep)',
                          }}
                        >
                          {line.text}
                        </div>

                        {/* 硃砂暗行：開油燈後顯現 */}
                        {line.hiddenCinnabar && (
                          <div
                            style={{
                              marginTop: 6,
                              padding: '6px 8px',
                              borderTop: '1px dashed var(--cinnabar)',
                              fontSize: 13,
                              lineHeight: 1.55,
                              color: lit ? 'var(--cinnabar)' : 'rgba(141, 43, 34, 0.24)',
                              fontWeight: lit ? 700 : 400,
                              filter: lit ? 'none' : 'blur(2.5px)',
                              transition: 'filter 0.2s, color 0.2s',
                            }}
                          >
                            {lit
                              ? line.hiddenCinnabar
                              : line.mutatesWithoutLamp
                              ? '【紙面字跡游移不定——請點擊「鎖燈定字」壓住頁角顯真！】'
                              : '【字縫滲出暗紅硃砂，請開啟「提燈照暗帳」細照顯形】'}
                          </div>
                        )}
                      </button>
                    );
                  })}

                {section.tab === 'testimony' &&
                  section.lines.every(
                    (ln) => ln.requiresClue && !state.unlockedClues.includes(ln.requiresClue)
                  ) && (
                    <div style={{ fontSize: 13, color: 'var(--ink-wood-light)', padding: 6 }}>
                      此卷尚無登錄條目。
                    </div>
                  )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部核對夾狀態列（手機與平板共用，一鍵比對矛盾） */}
      <div
        style={{
          flex: '0 0 auto',
          padding: '8px 10px',
          background: 'var(--ink-wood)',
          borderTop: '2px solid var(--ink-border)',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, minWidth: 0, flex: 1 }}>
            <span style={{ paddingTop: 2, flexShrink: 0 }}>
              <ThreadLinkIcon size={16} />
            </span>
            <span
              style={{
                fontSize: 13,
                lineHeight: 1.45,
                color: slotA ? 'var(--paper-bright)' : 'var(--paper-aged)',
                wordBreak: 'break-word',
              }}
            >
              <strong className="pixel-heading" style={{ color: 'var(--amber-warm)' }}>
                核對夾：
              </strong>
              {slotA ? `【${slotA.label}】＋ 請點另一處矛盾條目` : '點擊任一文書或口供條目即可夾入比對'}
            </span>
          </div>
          {slotA && (
            <button
              className="btn-ink"
              style={{ minHeight: 32, padding: '2px 8px', fontSize: 12 }}
              onClick={() => {
                setSlotA(null);
                setCompareFeedback(null);
              }}
            >
              清空
            </button>
          )}
        </div>

        {compareFeedback && (
          <div
            style={{
              padding: '6px 8px',
              fontSize: 12,
              lineHeight: 1.5,
              background:
                compareFeedback.type === 'ok'
                  ? 'rgba(67, 83, 77, 0.45)'
                  : compareFeedback.type === 'fail'
                  ? 'rgba(141, 43, 34, 0.35)'
                  : 'rgba(56, 44, 36, 0.65)',
              borderLeft: `3px solid ${
                compareFeedback.type === 'ok'
                  ? '#9bb0a7'
                  : compareFeedback.type === 'fail'
                  ? 'var(--cinnabar-bright)'
                  : 'var(--amber)'
              }`,
              color: 'var(--paper-bright)',
            }}
          >
            {compareFeedback.text}
          </div>
        )}
      </div>
    </div>
  );

  const renderVerdictPane = () => (
    <div className="night-pane-right scroll-y" style={{ background: 'var(--ink-deep)', padding: 12, gap: 12 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* 1. 已查明矛盾清單 */}
        <div className="pixel-box" style={{ padding: 10 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 6,
            }}
          >
            <div className="pixel-heading" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--amber-warm)' }}>
              <CluePinIcon size={15} />
              <span>已勾連之帳目矛盾（{state.foundContradictions.length}/{night.contradictions.length}）</span>
            </div>
            <button
              className="btn-ink"
              style={{ minHeight: 32, padding: '2px 8px', fontSize: 12 }}
              onClick={() => {
                soundEngine.playSfx('page_turn', { volume: 0.45 });
                setHintLevel((h) => Math.min(night.hints.length, h + 1));
              }}
            >
              覆查提示 ({hintLevel}/{night.hints.length})
            </button>
          </div>

          {state.foundContradictions.length === 0 ? (
            <div style={{ fontSize: 12, color: 'var(--paper-aged)', lineHeight: 1.55 }}>
              尚未勾連任何矛盾。請先在冊籍頁提燈照出硃砂暗行，再用下方「核對夾」連結兩處衝突。
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {night.contradictions
                .filter((c) => state.foundContradictions.includes(c.id))
                .map((c) => (
                  <div
                    key={c.id}
                    style={{
                      padding: '6px 8px',
                      background: 'rgba(67, 83, 77, 0.28)',
                      borderLeft: '3px solid var(--cinnabar-bright)',
                      fontSize: 12,
                      lineHeight: 1.5,
                    }}
                  >
                    <strong className="pixel-heading" style={{ color: 'var(--amber-warm)' }}>
                      {c.title}：
                    </strong>
                    {c.summary}
                  </div>
                ))}
            </div>
          )}

          {hintLevel > 0 && (
            <div
              style={{
                marginTop: 8,
                padding: '6px 8px',
                background: 'rgba(198, 143, 68, 0.14)',
                border: '1px dashed var(--amber-dim)',
                fontSize: 12,
                lineHeight: 1.55,
                color: 'var(--paper-bright)',
              }}
            >
              {night.hints.slice(0, hintLevel).map((h, i) => (
                <div key={i} style={{ marginBottom: i + 1 < hintLevel ? 4 : 0 }}>
                  提示 {i + 1}：{h}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 2. 紫檀互動算盤 */}
        <PixelAbacus
          target={night.abacusTarget}
          prompt={night.abacusPrompt}
          verified={state.abacusVerified}
          anomaly={state.anomaly}
          onVerify={onAbacusVerified}
        />

        {/* 3. 奧伯拉丁式結案三欄驗帳 */}
        <div className="paper-sheet" style={{ padding: '12px 14px' }}>
          <div className="pixel-heading" style={{ fontSize: 16, fontWeight: 700, color: 'var(--cinnabar)', marginBottom: 8 }}>
            結案填單・驗帳定讞
          </div>

          {/* 欄一：誰動了手腳 */}
          <div style={{ marginBottom: 10 }}>
            <div className="pixel-heading" style={{ fontSize: 13, fontWeight: 700, marginBottom: 5 }}>
              一、誰動了手腳（借壽／改命主謀）
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {night.culpritOptions.map((opt) => {
                const selected = state.selectedCulprit === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={state.deductionSolved}
                    onClick={() => {
                      soundEngine.playSfx('dialogue_brush', { volume: 0.4 });
                      onUpdateDeduction('culprit', opt.id);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      minHeight: 44,
                      background: selected ? 'var(--cinnabar)' : 'rgba(223, 210, 182, 0.72)',
                      color: selected ? 'var(--paper-bright)' : 'var(--ink-deep)',
                      border: `2px solid ${selected ? 'var(--ink-deep)' : 'var(--paper-dark)'}`,
                      cursor: state.deductionSolved ? 'default' : 'pointer',
                    }}
                  >
                    <div className="pixel-heading" style={{ fontSize: 13, fontWeight: 700 }}>
                      {opt.label}
                    </div>
                    <div style={{ fontSize: 11, opacity: 0.88 }}>{opt.detail}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 欄二：用了何種手法 */}
          <div style={{ marginBottom: 10 }}>
            <div className="pixel-heading" style={{ fontSize: 13, fontWeight: 700, marginBottom: 5 }}>
              二、改命借壽之手法
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {night.methodOptions.map((opt) => {
                const selected = state.selectedMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={state.deductionSolved}
                    onClick={() => {
                      soundEngine.playSfx('dialogue_brush', { volume: 0.4 });
                      onUpdateDeduction('method', opt.id);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      minHeight: 44,
                      background: selected ? 'var(--cinnabar)' : 'rgba(223, 210, 182, 0.72)',
                      color: selected ? 'var(--paper-bright)' : 'var(--ink-deep)',
                      border: `2px solid ${selected ? 'var(--ink-deep)' : 'var(--paper-dark)'}`,
                      cursor: state.deductionSolved ? 'default' : 'pointer',
                    }}
                  >
                    <div className="pixel-heading" style={{ fontSize: 13, fontWeight: 700 }}>
                      {opt.label}
                    </div>
                    <div style={{ fontSize: 11, opacity: 0.88 }}>{opt.detail}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 欄三：陽壽流向 */}
          <div style={{ marginBottom: 12 }}>
            <div className="pixel-heading" style={{ fontSize: 13, fontWeight: 700, marginBottom: 5 }}>
              三、虧空陽壽之流向
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {night.flowOptions.map((opt) => {
                const selected = state.selectedFlow === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={state.deductionSolved}
                    onClick={() => {
                      soundEngine.playSfx('dialogue_brush', { volume: 0.4 });
                      onUpdateDeduction('flow', opt.id);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      minHeight: 44,
                      background: selected ? 'var(--cinnabar)' : 'rgba(223, 210, 182, 0.72)',
                      color: selected ? 'var(--paper-bright)' : 'var(--ink-deep)',
                      border: `2px solid ${selected ? 'var(--ink-deep)' : 'var(--paper-dark)'}`,
                      cursor: state.deductionSolved ? 'default' : 'pointer',
                    }}
                  >
                    <div className="pixel-heading" style={{ fontSize: 13, fontWeight: 700 }}>
                      {opt.label}
                    </div>
                    <div style={{ fontSize: 11, opacity: 0.88 }}>{opt.detail}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {!state.deductionSolved && (
            <button
              type="button"
              className="btn-ink btn-cinnabar"
              style={{ width: '100%', fontSize: 15 }}
              onClick={handleVerifyDeduction}
            >
              <AbacusIcon size={16} />
              <span>提交驗帳・核定真相</span>
            </button>
          )}

          {verifyFeedback && (
            <div
              style={{
                marginTop: 10,
                padding: '8px 10px',
                background: state.deductionSolved
                  ? 'rgba(67, 83, 77, 0.22)'
                  : 'rgba(141, 43, 34, 0.18)',
                borderLeft: `3px solid ${state.deductionSolved ? 'var(--moss-deep)' : 'var(--cinnabar)'}`,
                fontSize: 13,
                lineHeight: 1.55,
                fontWeight: 700,
              }}
            >
              {verifyFeedback}
            </div>
          )}
        </div>

        {/* 4. 落印銷帳（驗帳核定後解鎖！） */}
        {state.deductionSolved && (
          <div className="pixel-box" style={{ padding: 12, borderColor: 'var(--cinnabar-bright)' }}>
            <div
              className="pixel-heading"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 16,
                color: 'var(--amber-warm)',
                marginBottom: 8,
              }}
            >
              <SealIcon size={18} />
              <span>落印平帳・抉擇因果</span>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--paper-aged)', lineHeight: 1.55 }}>
              真相既明，此筆因果債該如何結清？落印無悔，青溪坳的格局將隨之改寫。
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {night.outcomes.vermilion && (
                <button
                  type="button"
                  className="btn-ink btn-cinnabar"
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', textAlign: 'left', padding: '10px 12px', gap: 12 }}
                  onClick={() => triggerSeal('vermilion', night.outcomes.vermilion!.stampText)}
                >
                  <img
                    src="./assets/ui_seal_vermilion.png"
                    alt=""
                    className="pixel-art"
                    style={{ width: 54, height: 54, border: '2px solid var(--amber)', flexShrink: 0, objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>
                      【落印】{night.outcomes.vermilion.title}
                    </div>
                    <div style={{ fontSize: 12, fontFamily: 'var(--font-serif)', opacity: 0.92, marginTop: 2 }}>
                      {night.outcomes.vermilion.summary}
                    </div>
                    <div style={{ fontSize: 11, color: '#f3d19e', marginTop: 2 }}>
                      代價：{night.outcomes.vermilion.costNote}
                    </div>
                  </div>
                </button>
              )}

              {night.outcomes.black && (
                <button
                  type="button"
                  className="btn-ink btn-ghost"
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', textAlign: 'left', padding: '10px 12px', gap: 12 }}
                  onClick={() => triggerSeal('black', night.outcomes.black!.stampText)}
                >
                  <img
                    src="./assets/ui_seal_black.png"
                    alt=""
                    className="pixel-art"
                    style={{ width: 54, height: 54, border: '2px solid var(--moss-pale)', flexShrink: 0, objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>
                      【落印】{night.outcomes.black.title}
                    </div>
                    <div style={{ fontSize: 12, fontFamily: 'var(--font-serif)', opacity: 0.92, marginTop: 2 }}>
                      {night.outcomes.black.summary}
                    </div>
                    <div style={{ fontSize: 11, color: '#b7cdc4', marginTop: 2 }}>
                      代價：{night.outcomes.black.costNote}
                    </div>
                  </div>
                </button>
              )}

              {night.outcomes.self && (
                <button
                  type="button"
                  disabled={!canUseSelfSeal}
                  className="btn-ink btn-paper"
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', textAlign: 'left', padding: '10px 12px', gap: 12 }}
                  onClick={() => triggerSeal('self', night.outcomes.self!.stampText)}
                >
                  <img
                    src="./assets/ui_oil_lamp.png"
                    alt=""
                    className="pixel-art"
                    style={{ width: 54, height: 54, border: '2px solid var(--ink-wood-light)', flexShrink: 0, objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>
                      【隱藏】{night.outcomes.self.title}
                    </div>
                    <div style={{ fontSize: 12, fontFamily: 'var(--font-serif)', opacity: 0.92, marginTop: 2 }}>
                      {night.outcomes.self.summary}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--cinnabar)', marginTop: 2 }}>
                      {canUseSelfSeal
                        ? night.outcomes.self.costNote
                        : '壽元燈油不足，已無法再以己身貼補。'}
                    </div>
                  </div>
                </button>
              )}

              {canBurnLedger && (
                <button
                  type="button"
                  className="btn-ink"
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    padding: '10px 12px',
                    gap: 12,
                    background: '#3d1511',
                    borderColor: '#dfb165',
                  }}
                  onClick={triggerBurn}
                >
                  <img
                    src="./assets/relic_charred_page.png"
                    alt=""
                    className="pixel-art"
                    style={{ width: 54, height: 54, border: '2px solid #dfb165', flexShrink: 0, objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#f3d19e' }}>
                      【破局】傾倒油燈・火焚《青溪總簿》
                    </div>
                    <div style={{ fontSize: 12, fontFamily: 'var(--font-serif)', color: '#dfd2b6', marginTop: 2 }}>
                      不落任何官印，趁三十六載算盤歸零之際引火焚簿，徹底打破二十年借壽死局。
                    </div>
                  </div>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="night-layout" style={{ position: 'relative' }}>
      <AnomalyOverlay anomaly={state.anomaly} nightMode />

      {/* 手機端頂部切換列（冊籍 4 頁 ＋ 結案算盤頁，精準適配 360px+ 寬度零裁切） */}
      {!isWide && (
        <div className="tab-bar" style={{ zIndex: 12 }}>
          {DOC_TABS.map((t) => (
            <button
              key={t.id}
              className={`tab-btn ${mobileView === t.id ? 'active' : ''}`}
              style={{ padding: '6px 4px', fontSize: 13, flex: '1 1 0' }}
              onClick={() => {
                soundEngine.playSfx('page_turn', { volume: 0.5 });
                setActiveTab(t.id);
                setMobileView(t.id);
              }}
            >
              <span>{t.mobileLabel}</span>
            </button>
          ))}
          <button
            className={`tab-btn cinnabar-tab ${mobileView === 'verdict' ? 'active' : ''}`}
            style={{ padding: '6px 6px', fontSize: 13, flex: '1.35 1 0' }}
            onClick={() => {
              soundEngine.playSfx('abacus', { volume: 0.5 });
              setMobileView('verdict');
            }}
          >
            <SealIcon size={13} />
            <span>算盤結案</span>
          </button>
        </div>
      )}

      {/* 響應式書案區：平板左右對開，手機單頁全屏無擠壓 */}
      <div className="night-desk-grid" style={{ zIndex: 10 }}>
        {isWide ? (
          <>
            {renderDocumentsPane()}
            {renderVerdictPane()}
          </>
        ) : mobileView === 'verdict' ? (
          renderVerdictPane()
        ) : (
          renderDocumentsPane()
        )}
      </div>

      {/* 落印全屏動畫層 */}
      {stampingSeal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(12, 9, 8, 0.78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            className="stamp-slam pixel-heading"
            style={{
              padding: '22px 30px',
              border: '6px solid var(--cinnabar-bright)',
              background: 'rgba(223, 210, 182, 0.94)',
              color: 'var(--cinnabar)',
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: '0.2em',
              boxShadow: '0 0 0 4px var(--cinnabar-deep), 0 12px 28px rgba(0,0,0,0.8)',
            }}
          >
            {stampingSeal}
          </div>
        </div>
      )}
    </div>
  );
};
