import React, { useEffect, useState } from 'react';
import { EndingData, GameState, RelicHotspot, SealType } from './types/game';
import { ALL_NIGHTS, TOTAL_NIGHTS } from './data/nightsIndex';
import { ENDINGS } from './data/prologueAndEndings';
import { soundEngine } from './audio/soundEngine';
import { DayInvestigation } from './components/DayInvestigation';
import { NightLedgerDesk } from './components/NightLedgerDesk';
import {
  ConsequenceScreen,
  EndingScreen,
  PrologueScreen,
  TitleScreen,
} from './components/TitleAndFlowScreens';
import { IncenseIcon, LampIcon, SoundIcon } from './components/PixelIcons';

const STORAGE_KEY = 'yin_yang_accounts_save_v1';

function createInitialState(muted = false): GameState {
  return {
    screen: 'title',
    nightIndex: 1,
    anomaly: 0,
    lampOil: 100,
    strictCount: 0,
    bendCount: 0,
    selfCount: 0,
    decisions: {},
    currentLocationId: ALL_NIGHTS[1].locations[0].id,
    unlockedClues: [],
    readTopics: [],
    confrontedIds: [],
    inspectedHotspots: [],
    foundContradictions: [],
    revealedCinnabar: [],
    abacusVerified: false,
    deductionSolved: false,
    selectedCulprit: '',
    selectedMethod: '',
    selectedFlow: '',
    lastSeal: null,
    endingId: null,
    muted,
  };
}

function loadSavedState(): GameState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    if (parsed && typeof parsed.nightIndex === 'number' && parsed.nightIndex >= 1) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export const App: React.FC = () => {
  const [savedExists, setSavedExists] = useState<boolean>(() => Boolean(loadSavedState()));
  const [state, setState] = useState<GameState>(() => createInitialState(false));

  // 自動存檔（非封面頁時寫入 localStorage）
  useEffect(() => {
    if (state.screen !== 'title') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        setSavedExists(true);
      } catch {
        // 忽略無痕模式配額錯誤
      }
    }
  }, [state]);

  // 同步多軌自適應環境聲景
  useEffect(() => {
    soundEngine.setMuted(state.muted);
    if (state.screen === 'day') {
      soundEngine.setSceneAudio('day', state.anomaly);
    } else if (
      state.screen === 'night' ||
      state.screen === 'prologue' ||
      state.screen === 'consequence' ||
      state.screen === 'ending'
    ) {
      soundEngine.setSceneAudio('night', state.anomaly);
    } else {
      soundEngine.setSceneAudio('none', 0);
    }
  }, [state.screen, state.anomaly, state.muted]);

  const currentNight = ALL_NIGHTS[state.nightIndex] || ALL_NIGHTS[1];

  const handleToggleMute = () => {
    soundEngine.unlock();
    setState((prev) => ({ ...prev, muted: !prev.muted }));
  };

  const handleStartNew = () => {
    const fresh = createInitialState(state.muted);
    fresh.screen = 'prologue';
    setState(fresh);
  };

  const handleContinue = () => {
    const loaded = loadSavedState();
    if (loaded) {
      setState({ ...loaded, muted: state.muted });
    } else {
      handleStartNew();
    }
  };

  const handleFinishPrologue = () => {
    setState((prev) => ({
      ...prev,
      screen: 'day',
      nightIndex: 1,
      currentLocationId: ALL_NIGHTS[1].locations[0].id,
    }));
  };

  const handleChangeLocation = (locationId: string) => {
    setState((prev) => ({ ...prev, currentLocationId: locationId }));
  };

  const handleUnlockClue = (clueId: string) => {
    setState((prev) =>
      prev.unlockedClues.includes(clueId)
        ? prev
        : { ...prev, unlockedClues: [...prev.unlockedClues, clueId] }
    );
  };

  const handleMarkTopicRead = (topicId: string) => {
    setState((prev) =>
      prev.readTopics.includes(topicId)
        ? prev
        : { ...prev, readTopics: [...prev.readTopics, topicId] }
    );
  };

  const handleMarkConfronted = (confrontKey: string, clueId: string) => {
    setState((prev) => ({
      ...prev,
      confrontedIds: prev.confrontedIds.includes(confrontKey)
        ? prev.confrontedIds
        : [...prev.confrontedIds, confrontKey],
      unlockedClues: prev.unlockedClues.includes(clueId)
        ? prev.unlockedClues
        : [...prev.unlockedClues, clueId],
    }));
  };

  const handleInspectHotspot = (hs: RelicHotspot) => {
    setState((prev) => ({
      ...prev,
      inspectedHotspots: prev.inspectedHotspots.includes(hs.id)
        ? prev.inspectedHotspots
        : [...prev.inspectedHotspots, hs.id],
      unlockedClues:
        hs.unlocksClue && !prev.unlockedClues.includes(hs.unlocksClue)
          ? [...prev.unlockedClues, hs.unlocksClue]
          : prev.unlockedClues,
    }));
  };

  const handleEnterNight = () => {
    setState((prev) => ({ ...prev, screen: 'night' }));
  };

  const handleRevealCinnabar = (lineId: string) => {
    setState((prev) =>
      prev.revealedCinnabar.includes(lineId)
        ? prev
        : { ...prev, revealedCinnabar: [...prev.revealedCinnabar, lineId] }
    );
  };

  const handleFoundContradiction = (cid: string) => {
    setState((prev) =>
      prev.foundContradictions.includes(cid)
        ? prev
        : { ...prev, foundContradictions: [...prev.foundContradictions, cid] }
    );
  };

  const handleAbacusVerified = () => {
    setState((prev) => ({ ...prev, abacusVerified: true }));
  };

  const handleUpdateDeduction = (
    field: 'culprit' | 'method' | 'flow',
    value: string
  ) => {
    setState((prev) => {
      if (field === 'culprit') return { ...prev, selectedCulprit: value };
      if (field === 'method') return { ...prev, selectedMethod: value };
      return { ...prev, selectedFlow: value };
    });
  };

  const handleDeductionSolved = () => {
    setState((prev) => ({ ...prev, deductionSolved: true }));
  };

  const handleApplySeal = (seal: SealType) => {
    const outcome = currentNight.outcomes[seal];
    if (!outcome) return;

    setState((prev) => {
      const nextAnomaly = Math.max(0, Math.min(10, prev.anomaly + outcome.anomalyDelta));
      const nextOil = Math.max(0, Math.min(100, prev.lampOil + outcome.oilDelta));
      const nextStrict = prev.strictCount + (seal === 'vermilion' ? 1 : 0);
      const nextBend = prev.bendCount + (seal === 'black' ? 1 : 0);
      const nextSelf = prev.selfCount + (seal === 'self' ? 1 : 0);
      const nextDecisions = { ...prev.decisions, [prev.nightIndex]: seal };

      // 若是第五夜終局，直接依落印進入對應結局
      if (prev.nightIndex >= TOTAL_NIGHTS) {
        let endingId: EndingData['id'] = 'iron_clerk';
        if (seal === 'self') endingId = 'self_balance';
        else if (seal === 'black') endingId = 'hollow_village';
        else endingId = 'iron_clerk';

        return {
          ...prev,
          anomaly: nextAnomaly,
          lampOil: nextOil,
          strictCount: nextStrict,
          bendCount: nextBend,
          selfCount: nextSelf,
          decisions: nextDecisions,
          lastSeal: seal,
          endingId,
          screen: 'ending',
        };
      }

      return {
        ...prev,
        anomaly: nextAnomaly,
        lampOil: nextOil,
        strictCount: nextStrict,
        bendCount: nextBend,
        selfCount: nextSelf,
        decisions: nextDecisions,
        lastSeal: seal,
        screen: 'consequence',
      };
    });
  };

  const handleTriggerBurnEnding = () => {
    setState((prev) => ({
      ...prev,
      endingId: 'burn_ledger',
      screen: 'ending',
    }));
  };

  const handleProceedNextNight = () => {
    setState((prev) => {
      const nextIdx = Math.min(TOTAL_NIGHTS, prev.nightIndex + 1);
      const nextNight = ALL_NIGHTS[nextIdx];
      return {
        ...prev,
        screen: 'day',
        nightIndex: nextIdx,
        currentLocationId: nextNight.locations[0].id,
        unlockedClues: [],
        readTopics: [],
        confrontedIds: [],
        inspectedHotspots: [],
        foundContradictions: [],
        revealedCinnabar: [],
        abacusVerified: false,
        deductionSolved: false,
        selectedCulprit: '',
        selectedMethod: '',
        selectedFlow: '',
        lastSeal: null,
      };
    });
  };

  const handleReturnTitle = () => {
    setState((prev) => ({ ...prev, screen: 'title' }));
  };

  const anomalyDescriptor =
    state.anomaly <= 1
      ? '平穩'
      : state.anomaly <= 3
      ? '微異'
      : state.anomaly <= 5
      ? '陰濃'
      : '崩壞';

  return (
    <div
      className="app-shell"
      onPointerDown={() => soundEngine.unlock()}
    >
      {/* 遊戲內頂部 HUD（封面不顯示） */}
      {state.screen !== 'title' && (
        <header className="top-hud">
          <div className="hud-group" style={{ overflow: 'hidden' }}>
            <span className="hud-badge cinnabar">
              {state.screen === 'prologue'
                ? '序幕'
                : state.screen === 'ending'
                ? '終局'
                : `${currentNight.chapterTitle.split('・')[0]}・${
                    state.screen === 'day' ? '白日走訪' : state.screen === 'night' ? '夜半查帳' : '銷帳'
                  }`}
            </span>
          </div>

          <div className="hud-group">
            <span className="hud-badge moss" title="青溪坳帳亂度">
              <IncenseIcon size={14} />
              <span>異:{anomalyDescriptor}({state.anomaly})</span>
            </span>
            <span className="hud-badge" title="主角壽元燈油">
              <LampIcon size={14} />
              <span>油:{state.lampOil}%</span>
            </span>
            <button
              type="button"
              aria-label="音效開關"
              className="btn-ink"
              style={{ minHeight: 34, padding: '2px 8px' }}
              onClick={handleToggleMute}
            >
              <SoundIcon size={15} muted={state.muted} />
            </button>
          </div>
        </header>
      )}

      {state.screen === 'title' && (
        <TitleScreen
          hasSave={savedExists}
          muted={state.muted}
          onStartNew={handleStartNew}
          onContinue={handleContinue}
          onToggleMute={handleToggleMute}
        />
      )}

      {state.screen === 'prologue' && (
        <PrologueScreen onFinish={handleFinishPrologue} />
      )}

      {state.screen === 'day' && (
        <DayInvestigation
          night={currentNight}
          state={state}
          onChangeLocation={handleChangeLocation}
          onUnlockClue={handleUnlockClue}
          onMarkTopicRead={handleMarkTopicRead}
          onMarkConfronted={handleMarkConfronted}
          onInspectHotspot={handleInspectHotspot}
          onEnterNight={handleEnterNight}
        />
      )}

      {state.screen === 'night' && (
        <NightLedgerDesk
          night={currentNight}
          state={state}
          onRevealCinnabar={handleRevealCinnabar}
          onFoundContradiction={handleFoundContradiction}
          onAbacusVerified={handleAbacusVerified}
          onUpdateDeduction={handleUpdateDeduction}
          onDeductionSolved={handleDeductionSolved}
          onApplySeal={handleApplySeal}
          onTriggerBurnEnding={handleTriggerBurnEnding}
        />
      )}

      {state.screen === 'consequence' &&
        state.lastSeal &&
        currentNight.outcomes[state.lastSeal] && (
          <ConsequenceScreen
            night={currentNight}
            outcome={currentNight.outcomes[state.lastSeal]!}
            state={state}
            onProceedNextNight={handleProceedNextNight}
          />
        )}

      {state.screen === 'ending' && state.endingId && ENDINGS[state.endingId] && (
        <EndingScreen
          ending={ENDINGS[state.endingId]}
          state={state}
          onRestart={handleReturnTitle}
        />
      )}
    </div>
  );
};

export default App;
