import React, { useEffect, useMemo, useState } from 'react';
import {
  DialogueLine,
  DialogueTopic,
  GameState,
  NightCaseData,
  NpcData,
  RelicHotspot,
} from '../types/game';
import { soundEngine } from '../audio/soundEngine';
import { AnomalyOverlay } from './AnomalyOverlay';
import { RelicModal } from './RelicModal';
import {
  BookIcon,
  CluePinIcon,
  EyeRelicIcon,
  LampIcon,
  MapPinIcon,
} from './PixelIcons';

interface DayInvestigationProps {
  night: NightCaseData;
  state: GameState;
  onChangeLocation: (locationId: string) => void;
  onUnlockClue: (clueId: string) => void;
  onMarkTopicRead: (topicId: string) => void;
  onMarkConfronted: (confrontKey: string, clueId: string) => void;
  onInspectHotspot: (hotspot: RelicHotspot) => void;
  onEnterNight: () => void;
}

export const DayInvestigation: React.FC<DayInvestigationProps> = ({
  night,
  state,
  onChangeLocation,
  onUnlockClue,
  onMarkTopicRead,
  onMarkConfronted,
  onInspectHotspot,
  onEnterNight,
}) => {
  const currentLocation =
    night.locations.find((l) => l.id === state.currentLocationId) || night.locations[0];

  const [queue, setQueue] = useState<DialogueLine[]>(night.openingLines);
  const [lineIdx, setLineIdx] = useState(0);
  const [revealedChars, setRevealedChars] = useState(0);
  const [activeNpcId, setActiveNpcId] = useState<string | null>(
    currentLocation.npcIds[0] || null
  );
  const [showConfrontMenu, setShowConfrontMenu] = useState(false);
  const [showRelic, setShowRelic] = useState(false);
  const [showClueDrawer, setShowClueDrawer] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // 切換章節時重置開場白
  useEffect(() => {
    setQueue(night.openingLines);
    setLineIdx(0);
    setRevealedChars(0);
    setShowConfrontMenu(false);
    setShowRelic(false);
    setShowClueDrawer(false);
  }, [night.nightIndex, night.openingLines]);

  // 切換地點時同步選中該地第一位人物並收集自動線索
  useEffect(() => {
    const firstNpc = currentLocation.npcIds[0] || null;
    setActiveNpcId(firstNpc);
    setShowConfrontMenu(false);
    if (
      currentLocation.autoUnlockClue &&
      !state.unlockedClues.includes(currentLocation.autoUnlockClue)
    ) {
      onUnlockClue(currentLocation.autoUnlockClue);
      const info = night.clueCatalog[currentLocation.autoUnlockClue];
      if (info) {
        soundEngine.playSfx('page_turn');
        showToast(`調閱舊檔：已收錄「${info.title}」`);
      }
    }
  }, [currentLocation.id]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const activeLine = queue.length > 0 ? queue[lineIdx] : null;
  const resolvedLineText = useMemo(() => {
    if (!activeLine) return '';
    if (
      activeLine.anomalyText &&
      activeLine.anomalyMin !== undefined &&
      state.anomaly >= activeLine.anomalyMin
    ) {
      return activeLine.anomalyText;
    }
    return activeLine.text;
  }, [activeLine, state.anomaly]);

  // 逐字顯字動畫（觸控點擊可立刻顯示全文）
  useEffect(() => {
    if (!activeLine) return;
    setRevealedChars(0);
    if (activeLine.sfx) {
      soundEngine.playSfx(activeLine.sfx as Parameters<typeof soundEngine.playSfx>[0]);
    }
    let count = 0;
    const timer = window.setInterval(() => {
      count += 2;
      if (count >= resolvedLineText.length) {
        setRevealedChars(resolvedLineText.length);
        window.clearInterval(timer);
      } else {
        setRevealedChars(count);
        if (count % 10 === 0) {
          soundEngine.playSfx('dialogue_brush', { volume: 0.16 });
        }
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [activeLine, resolvedLineText]);

  const activeNpc: NpcData | null = activeNpcId ? night.npcs[activeNpcId] || null : null;
  const currentRelic = currentLocation.relicId
    ? night.relics[currentLocation.relicId] || null
    : null;

  const getNpcGreeting = (npc: NpcData): DialogueLine[] => {
    if (npc.reactiveGreeting) {
      for (const rg of npc.reactiveGreeting) {
        if (state.decisions[rg.nightIndex] === rg.seal) {
          return rg.lines;
        }
      }
    }
    return npc.greeting;
  };

  const startLines = (lines: DialogueLine[]) => {
    setQueue(lines);
    setLineIdx(0);
    setRevealedChars(0);
  };

  const handleAdvanceDialogue = () => {
    if (!activeLine) return;
    if (revealedChars < resolvedLineText.length) {
      setRevealedChars(resolvedLineText.length);
      return;
    }
    soundEngine.playSfx('dialogue_brush', { volume: 0.34 });
    if (lineIdx + 1 < queue.length) {
      setLineIdx(lineIdx + 1);
    } else {
      setQueue([]);
      setLineIdx(0);
    }
  };

  const handleSelectNpc = (npcId: string) => {
    soundEngine.playSfx('page_turn', { volume: 0.55 });
    setActiveNpcId(npcId);
    setShowConfrontMenu(false);
    const npc = night.npcs[npcId];
    if (npc) {
      startLines(getNpcGreeting(npc));
    }
  };

  const handleAskTopic = (topic: DialogueTopic) => {
    soundEngine.playSfx('dialogue_brush', { volume: 0.45 });
    setShowConfrontMenu(false);
    onMarkTopicRead(topic.id);
    if (topic.unlocksClue && !state.unlockedClues.includes(topic.unlocksClue)) {
      onUnlockClue(topic.unlocksClue);
      const info = night.clueCatalog[topic.unlocksClue];
      if (info) {
        showToast(`新口供收錄：「${info.title}」`);
      }
    }
    startLines(topic.lines);
  };

  const handlePresentClue = (clueId: string) => {
    if (!activeNpc) return;
    const match = activeNpc.confrontations?.find((c) => c.clueId === clueId);
    setShowConfrontMenu(false);
    if (match) {
      soundEngine.playSfx('contradiction', { volume: 0.85 });
      const key = `${activeNpc.id}:${match.clueId}`;
      onMarkConfronted(key, match.unlocksClue);
      const info = night.clueCatalog[match.unlocksClue];
      if (info) {
        showToast(`質詢突破！收錄「${info.title}」`);
      }
      startLines(match.lines);
    } else {
      soundEngine.playSfx('verify_fail', { volume: 0.55 });
      startLines([
        {
          speakerId: activeNpc.id,
          speakerName: `${activeNpc.title}・${activeNpc.name}`,
          portrait: activeNpc.portrait,
          text: activeNpc.wrongEvidenceReply,
        },
      ]);
    }
  };

  const missingRequiredClues = night.requiredCluesForNight.filter(
    (id) => !state.unlockedClues.includes(id)
  );
  const canEnterNight = missingRequiredClues.length === 0;

  // 決定舞台立繪
  const resolvePortrait = (): string | undefined => {
    if (activeLine?.portrait) {
      if (
        activeLine.corruptedPortrait &&
        state.anomaly >= 4
      ) {
        return activeLine.corruptedPortrait;
      }
      // 檢查該 speakerId 的 NPC 是否已進入異變態
      const speakerNpc = night.npcs[activeLine.speakerId];
      if (
        speakerNpc?.corruptedPortrait &&
        speakerNpc.corruptAtAnomaly !== undefined &&
        state.anomaly >= speakerNpc.corruptAtAnomaly
      ) {
        return speakerNpc.corruptedPortrait;
      }
      return activeLine.portrait;
    }
    if (activeNpc) {
      if (
        activeNpc.corruptedPortrait &&
        activeNpc.corruptAtAnomaly !== undefined &&
        state.anomaly >= activeNpc.corruptAtAnomaly
      ) {
        return activeNpc.corruptedPortrait;
      }
      return activeNpc.portrait;
    }
    return undefined;
  };

  const stageBg =
    currentLocation.corruptedBackground && state.anomaly >= 4
      ? currentLocation.corruptedBackground
      : currentLocation.background;

  const portraitSrc = resolvePortrait();
  const relicInspectedCount = currentRelic
    ? currentRelic.hotspots.filter((h) => state.inspectedHotspots.includes(h.id)).length
    : 0;

  return (
    <div className="day-layout">
      {/* 上半部（平板左半部）：復古像素場景舞台 + 立繪 + 遺物入口 */}
      <div className="day-stage" aria-label={currentLocation.name}>
        <img
          src={stageBg}
          alt=""
          className="pixel-art"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: state.anomaly >= 5 ? 'contrast(1.06) saturate(0.84)' : undefined,
          }}
        />
        <AnomalyOverlay anomaly={state.anomaly} />

        {/* 地點牌匾 */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            zIndex: 10,
            padding: '4px 10px',
            background: 'rgba(20, 16, 13, 0.86)',
            border: '2px solid var(--ink-border)',
          }}
        >
          <div className="pixel-heading" style={{ fontSize: 14, color: 'var(--amber-warm)' }}>
            {currentLocation.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--paper-aged)' }}>
            {currentLocation.subtitle}
          </div>
        </div>

        {/* 右上角口供夾快捷鈕 */}
        <button
          className="btn-ink"
          onClick={() => {
            soundEngine.playSfx('page_turn');
            setShowClueDrawer(true);
          }}
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 10,
            minHeight: 38,
            padding: '4px 10px',
            fontSize: 13,
          }}
        >
          <CluePinIcon size={15} />
          <span>口供夾 ({state.unlockedClues.length})</span>
        </button>

        {/* 左下角人物像素半身立繪框 */}
        {portraitSrc && (
          <div
            className={state.anomaly >= 6 ? 'anomaly-jitter' : undefined}
            style={{
              position: 'absolute',
              bottom: 8,
              left: 8,
              zIndex: 10,
              width: 92,
              height: 92,
              border: '2px solid var(--paper-dark)',
              background: 'var(--ink-deep)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.75)',
            }}
          >
            <img
              src={portraitSrc}
              alt=""
              className="pixel-art"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        )}

        {/* 右下角勘驗遺物入口 */}
        {currentRelic && (
          <button
            className="btn-ink btn-cinnabar"
            onClick={() => {
              soundEngine.playSfx('page_turn');
              setShowRelic(true);
            }}
            style={{
              position: 'absolute',
              bottom: 8,
              right: 8,
              zIndex: 10,
              minHeight: 40,
              padding: '6px 12px',
              fontSize: 13,
            }}
          >
            <EyeRelicIcon size={15} />
            <span>
              勘驗遺物 ({relicInspectedCount}/{currentRelic.hotspots.length})
            </span>
          </button>
        )}

        {/* 浮動線索提示條（置於中上方，避免遮擋底部立繪與勘驗遺物鈕） */}
        {toastMsg && (
          <div
            className="pixel-heading"
            style={{
              position: 'absolute',
              left: '50%',
              top: 56,
              transform: 'translateX(-50%)',
              zIndex: 15,
              padding: '5px 12px',
              background: 'rgba(141, 43, 34, 0.94)',
              border: '2px solid var(--amber-warm)',
              color: 'var(--paper-bright)',
              fontSize: 12,
              whiteSpace: 'nowrap',
              maxWidth: '92%',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              pointerEvents: 'none',
            }}
          >
            {toastMsg}
          </div>
        )}
      </div>

      {/* 下半部（平板右半部）：高度對話為主的問詢與質詢區 */}
      <div className="day-dialogue-pane">
        {/* 若正在播放對話序列，顯示大型閱讀對話框 */}
        {activeLine ? (
          <div
            onClick={handleAdvanceDialogue}
            style={{
              flex: 1,
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'pointer',
              background: 'var(--ink-deep)',
            }}
          >
            <div className="paper-sheet" style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div
                  className="pixel-heading"
                  style={{
                    display: 'inline-block',
                    padding: '2px 8px',
                    marginBottom: 10,
                    background:
                      activeLine.speakerId === 'narrator'
                        ? 'var(--ink-wood)'
                        : 'var(--cinnabar)',
                    color: 'var(--paper-bright)',
                    fontSize: 13,
                  }}
                >
                  {activeLine.speakerName}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 16,
                    lineHeight: 1.75,
                    fontWeight: 500,
                    color: 'var(--ink-deep)',
                  }}
                >
                  {resolvedLineText.slice(0, revealedChars)}
                </p>
              </div>

              <div
                className="pixel-heading"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 12,
                  paddingTop: 8,
                  borderTop: '1px dashed var(--ink-wood-light)',
                  fontSize: 12,
                  color: 'var(--cinnabar)',
                }}
              >
                <span>
                  第 {lineIdx + 1} / {queue.length} 段
                </span>
                <span>
                  {revealedChars < resolvedLineText.length
                    ? '輕點顯示全文'
                    : lineIdx + 1 < queue.length
                    ? '輕點繼續對話 >>'
                    : '輕點進入問詢 >>'}
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* 對話問詢與質詢主控面板 */
          <div className="scroll-y" style={{ flex: 1, padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* 場景簡述 */}
            <div
              style={{
                padding: '8px 10px',
                background: 'var(--ink-wood)',
                borderLeft: '3px solid var(--amber)',
                fontSize: 13,
                lineHeight: 1.6,
                color: 'var(--paper-bright)',
              }}
            >
              {currentLocation.description}
            </div>

            {/* 現場人物與問詢話題 */}
            {currentLocation.npcIds.length > 0 && activeNpc ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {currentLocation.npcIds.map((nid) => {
                      const npc = night.npcs[nid];
                      if (!npc) return null;
                      return (
                        <button
                          key={nid}
                          className={`btn-ink ${activeNpcId === nid ? 'btn-cinnabar' : ''}`}
                          style={{ minHeight: 38, padding: '4px 10px', fontSize: 13 }}
                          onClick={() => handleSelectNpc(nid)}
                        >
                          {npc.name}（{npc.title}）
                        </button>
                      );
                    })}
                  </div>

                  {/* 出示證物質詢切換 */}
                  {activeNpc.confrontations && activeNpc.confrontations.length > 0 && (
                    <button
                      className={`btn-ink ${showConfrontMenu ? 'btn-paper' : 'btn-ghost'}`}
                      style={{ minHeight: 38, padding: '4px 10px', fontSize: 13 }}
                      onClick={() => {
                        soundEngine.playSfx('page_turn', { volume: 0.5 });
                        setShowConfrontMenu((v) => !v);
                      }}
                    >
                      <CluePinIcon size={14} />
                      <span>{showConfrontMenu ? '返回問詢' : '出示證物質詢'}</span>
                    </button>
                  )}
                </div>

                {showConfrontMenu ? (
                  <div className="pixel-box" style={{ padding: 10 }}>
                    <div className="pixel-heading" style={{ fontSize: 13, color: 'var(--amber-warm)', marginBottom: 8 }}>
                      選擇一項線索或遺物，當面質詢 {activeNpc.name}：
                    </div>
                    {state.unlockedClues.length === 0 ? (
                      <div style={{ fontSize: 13, color: 'var(--paper-aged)' }}>
                        目前尚未蒐集到任何口供或遺物線索，請先問話或勘驗遺物。
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {state.unlockedClues.map((cid) => {
                          const info = night.clueCatalog[cid];
                          if (!info) return null;
                          const done = state.confrontedIds.includes(`${activeNpc.id}:${cid}`);
                          return (
                            <button
                              key={cid}
                              className="btn-ink"
                              style={{
                                justifyContent: 'space-between',
                                textAlign: 'left',
                                fontSize: 13,
                                padding: '8px 10px',
                              }}
                              onClick={() => handlePresentClue(cid)}
                            >
                              <div>
                                <div style={{ color: 'var(--amber-warm)' }}>{info.title}</div>
                                <div style={{ fontSize: 12, color: 'var(--paper-aged)', fontFamily: 'var(--font-serif)' }}>
                                  {info.summary}
                                </div>
                              </div>
                              <span style={{ fontSize: 11, color: done ? '#8ea097' : 'var(--paper-bright)', flexShrink: 0 }}>
                                {done ? '[已質詢]' : '出示'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    <button
                      className="btn-ink"
                      style={{ justifyContent: 'flex-start', fontSize: 14 }}
                      onClick={() => startLines(getNpcGreeting(activeNpc))}
                    >
                      <span>重聽 {activeNpc.name} 的開場話</span>
                    </button>
                    {activeNpc.topics
                      .filter(
                        (t) =>
                          !t.requiresClue || state.unlockedClues.includes(t.requiresClue)
                      )
                      .map((topic) => {
                        const isRead = state.readTopics.includes(topic.id);
                        return (
                          <button
                            key={topic.id}
                            className={`btn-ink ${isRead ? '' : 'btn-paper'}`}
                            style={{
                              justifyContent: 'space-between',
                              textAlign: 'left',
                              fontSize: 14,
                            }}
                            onClick={() => handleAskTopic(topic)}
                          >
                            <span>問：{topic.label}</span>
                            <span style={{ fontSize: 12, opacity: 0.78, flexShrink: 0 }}>
                              {isRead ? '[已問]' : '[新話題]'}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                )}
              </div>
            ) : (
              <div className="paper-sheet" style={{ padding: '10px 12px', fontSize: 14, lineHeight: 1.65 }}>
                此處四下無人，唯有香灰與舊檔靜置案上。
                {currentLocation.autoUnlockClue && night.clueCatalog[currentLocation.autoUnlockClue] && (
                  <div style={{ marginTop: 6, color: 'var(--cinnabar)', fontWeight: 700 }}>
                    已取得檔案：{night.clueCatalog[currentLocation.autoUnlockClue].title}——
                    {night.clueCatalog[currentLocation.autoUnlockClue].summary}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 底部地點切換與入夜查帳按鈕列 */}
        <div
          style={{
            flex: '0 0 auto',
            borderTop: '2px solid var(--ink-border)',
            background: 'var(--ink-deep)',
            padding: '6px 8px',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <div style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
            {night.locations.map((loc) => {
              const isHere = loc.id === currentLocation.id;
              return (
                <button
                  key={loc.id}
                  className={`btn-ink ${isHere ? 'btn-paper' : ''}`}
                  style={{
                    flex: '1 0 auto',
                    minHeight: 40,
                    padding: '4px 10px',
                    fontSize: 13,
                  }}
                  onClick={() => {
                    soundEngine.playSfx('page_turn', { volume: 0.45 });
                    onChangeLocation(loc.id);
                    setQueue([]);
                  }}
                >
                  <MapPinIcon size={14} />
                  <span>{loc.name}</span>
                </button>
              );
            })}
          </div>

          <button
            className={`btn-ink ${canEnterNight ? 'btn-cinnabar' : ''}`}
            disabled={!canEnterNight}
            onClick={() => {
              soundEngine.playSfx('clapper');
              onEnterNight();
            }}
            style={{ width: '100%', fontSize: 15 }}
          >
            <LampIcon size={16} />
            <span>
              {canEnterNight
                ? '線索已齊・子夜回帳房查帳'
                : `尚缺 ${missingRequiredClues.length} 項關鍵線索（請多問詢與勘驗遺物）`}
            </span>
          </button>
        </div>
      </div>

      {/* 遺物勘驗彈窗 */}
      {showRelic && currentRelic && (
        <RelicModal
          relic={currentRelic}
          inspectedHotspots={state.inspectedHotspots}
          onInspectHotspot={(hs) => {
            onInspectHotspot(hs);
            if (hs.unlocksClue && !state.unlockedClues.includes(hs.unlocksClue)) {
              const info = night.clueCatalog[hs.unlocksClue];
              if (info) showToast(`勘驗發現：「${info.title}」`);
            }
          }}
          onClose={() => setShowRelic(false)}
        />
      )}

      {/* 口供夾總覽抽屜 */}
      {showClueDrawer && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(12, 10, 9, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 14,
          }}
        >
          <div
            className="pixel-box"
            style={{
              width: '100%',
              maxWidth: 480,
              maxHeight: '86dvh',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 14px',
                borderBottom: '2px solid var(--ink-border)',
              }}
            >
              <div className="pixel-heading" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 15, color: 'var(--amber-warm)' }}>
                <BookIcon size={16} />
                <span>本夜口供與物證夾（{state.unlockedClues.length}）</span>
              </div>
              <button
                className="btn-ink"
                style={{ minHeight: 36, padding: '4px 10px', fontSize: 13 }}
                onClick={() => setShowClueDrawer(false)}
              >
                關閉
              </button>
            </div>
            <div className="scroll-y" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 12, color: 'var(--paper-aged)' }}>
                案情摘要：{night.victimSummary}
              </div>
              {state.unlockedClues.length === 0 ? (
                <div style={{ padding: 16, textAlign: 'center', color: 'var(--paper-aged)', fontSize: 14 }}>
                  尚未收錄線索。與村民對話、出示證物或勘驗遺物後將自動記於此處。
                </div>
              ) : (
                state.unlockedClues.map((cid) => {
                  const info = night.clueCatalog[cid];
                  if (!info) return null;
                  return (
                    <div key={cid} className="paper-sheet" style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <strong className="pixel-heading" style={{ fontSize: 14, color: 'var(--cinnabar)' }}>
                          {info.title}
                        </strong>
                        <span style={{ fontSize: 11, color: 'var(--ink-wood-light)' }}>
                          {info.source}
                        </span>
                      </div>
                      <div style={{ fontSize: 13, lineHeight: 1.55 }}>{info.summary}</div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
