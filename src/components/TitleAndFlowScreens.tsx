import React, { useEffect, useState } from 'react';
import { EndingData, GameState, NightCaseData, SealOutcome } from '../types/game';
import { PROLOGUE_LINES } from '../data/prologueAndEndings';
import { soundEngine } from '../audio/soundEngine';
import { AnomalyOverlay } from './AnomalyOverlay';
import { BookIcon, LampIcon, SealIcon, SoundIcon } from './PixelIcons';

interface TitleScreenProps {
  hasSave: boolean;
  muted: boolean;
  onStartNew: () => void;
  onContinue: () => void;
  onToggleMute: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasSave,
  muted,
  onStartNew,
  onContinue,
  onToggleMute,
}) => (
  <div
    style={{
      flex: 1,
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      overflow: 'hidden',
      background: '#120f0d',
    }}
  >
    <img
      src="./assets/cover.png"
      alt="陰司查賬主視覺"
      className="pixel-art"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        opacity: 0.72,
      }}
    />
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'linear-gradient(180deg, rgba(16,12,10,0.78) 0%, rgba(16,12,10,0.34) 45%, rgba(16,12,10,0.94) 100%)',
      }}
    />
    <AnomalyOverlay anomaly={3} nightMode />

    {/* 頂部聲音鈕 */}
    <div
      style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 16px',
      }}
    >
      <span className="hud-badge">光緒廿七年・青溪坳</span>
      <button className="btn-ink" style={{ minHeight: 40 }} onClick={onToggleMute}>
        <SoundIcon size={16} muted={muted} />
        <span>{muted ? '靜音' : '聲景開'}</span>
      </button>
    </div>

    {/* 中央標題牌匾 */}
    <div
      style={{
        position: 'relative',
        zIndex: 10,
        textAlign: 'center',
        padding: '0 20px',
      }}
    >
      <div
        className="pixel-heading"
        style={{
          display: 'inline-block',
          padding: '4px 12px',
          marginBottom: 12,
          border: '2px solid var(--cinnabar-bright)',
          background: 'rgba(24, 18, 15, 0.85)',
          color: '#e8c49a',
          fontSize: 13,
          letterSpacing: '0.2em',
        }}
      >
        民俗文字解謎 × 陰陽案頭推理
      </div>

      <h1
        className="pixel-heading"
        style={{
          margin: '0 0 10px',
          fontSize: 'clamp(40px, 11vw, 66px)',
          letterSpacing: '0.18em',
          color: 'var(--paper-bright)',
          textShadow: '0 4px 0 #161210, 0 0 18px rgba(168, 56, 44, 0.45)',
        }}
      >
        陰司查賬
      </h1>

      <p
        style={{
          margin: '0 auto',
          maxWidth: 420,
          fontSize: 15,
          lineHeight: 1.7,
          color: 'var(--paper-base)',
          textShadow: '0 2px 4px #000',
        }}
      >
        案頭一本泛黃舊簿，燭火下滲出全村人的陽壽與因果債。
        白日問詢勘驗，夜半核數落印——每一次銷帳，青溪坳都更不像人間。
      </p>
    </div>

    {/* 底部開始操作區（手機大拇指區） */}
    <div
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '18px 20px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        maxWidth: 400,
        width: '100%',
        margin: '0 auto',
      }}
    >
      {hasSave && (
        <button
          className="btn-ink btn-cinnabar"
          style={{ width: '100%', minHeight: 50, fontSize: 17 }}
          onClick={() => {
            soundEngine.unlock();
            soundEngine.playSfx('page_turn');
            onContinue();
          }}
        >
          <BookIcon size={18} />
          <span>續查舊帳（讀取進度）</span>
        </button>
      )}
      <button
        className={`btn-ink ${hasSave ? '' : 'btn-cinnabar'}`}
        style={{ width: '100%', minHeight: 50, fontSize: 17 }}
        onClick={() => {
          soundEngine.unlock();
          soundEngine.playSfx('lamp');
          onStartNew();
        }}
      >
        <LampIcon size={18} />
        <span>{hasSave ? '重開新簿（從第一夜開始）' : '點燈開帳（踏入青溪坳）'}</span>
      </button>
      <div
        className="pixel-heading"
        style={{ textAlign: 'center', fontSize: 11, color: 'var(--paper-aged)', marginTop: 2 }}
      >
        建議開啟聲音體驗多層次民俗聲景・支援手機直式與平板雙開書案
      </div>
    </div>
  </div>
);

interface PrologueScreenProps {
  onFinish: () => void;
}

export const PrologueScreen: React.FC<PrologueScreenProps> = ({ onFinish }) => {
  const [idx, setIdx] = useState(0);
  const line = PROLOGUE_LINES[idx];

  useEffect(() => {
    if (line.sfx) {
      soundEngine.playSfx(line.sfx as Parameters<typeof soundEngine.playSfx>[0]);
    }
  }, [idx, line.sfx]);

  const handleNext = () => {
    soundEngine.playSfx('dialogue_brush', { volume: 0.4 });
    if (idx + 1 < PROLOGUE_LINES.length) {
      setIdx(idx + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div
      onClick={handleNext}
      style={{
        flex: 1,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 16,
        cursor: 'pointer',
        background: '#120f0d',
      }}
    >
      <img
        src="./assets/scene_ledger_room.png"
        alt="宗祠帳房"
        className="pixel-art"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.65,
        }}
      />
      <AnomalyOverlay anomaly={2} nightMode />

      <div
        className="paper-sheet"
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: 640,
          width: '100%',
          margin: '0 auto 12px',
          padding: '16px 18px',
        }}
      >
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          {line.portrait && (
            <img
              src={line.portrait}
              alt={line.speakerName}
              className="pixel-art"
              style={{
                width: 72,
                height: 72,
                border: '2px solid var(--ink-wood-light)',
                flexShrink: 0,
              }}
            />
          )}
          <div style={{ flex: 1 }}>
            <div
              className="pixel-heading"
              style={{
                display: 'inline-block',
                padding: '2px 8px',
                marginBottom: 8,
                background: 'var(--cinnabar)',
                color: 'var(--paper-bright)',
                fontSize: 13,
              }}
            >
              {line.speakerName}
            </div>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.75 }}>{line.text}</p>
          </div>
        </div>
        <div
          className="pixel-heading"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 12,
            paddingTop: 8,
            borderTop: '1px dashed var(--ink-wood-light)',
            fontSize: 12,
            color: 'var(--cinnabar)',
          }}
        >
          <span>
            序幕 {idx + 1} / {PROLOGUE_LINES.length}
          </span>
          <span>{idx + 1 < PROLOGUE_LINES.length ? '輕點繼續 >>' : '天亮・踏入第一夜 >>'}</span>
        </div>
      </div>
    </div>
  );
};

interface ConsequenceScreenProps {
  night: NightCaseData;
  outcome: SealOutcome;
  state: GameState;
  onProceedNextNight: () => void;
}

export const ConsequenceScreen: React.FC<ConsequenceScreenProps> = ({
  night,
  outcome,
  state,
  onProceedNextNight,
}) => (
  <div
    className="scroll-y"
    style={{
      flex: 1,
      position: 'relative',
      padding: '20px 16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#14110f',
    }}
  >
    <AnomalyOverlay anomaly={state.anomaly} nightMode />

    <div
      className="paper-sheet"
      style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: 560,
        padding: '18px 20px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '2px solid var(--ink-wood-light)',
          paddingBottom: 10,
          marginBottom: 14,
        }}
      >
        <div>
          <div className="pixel-heading" style={{ fontSize: 13, color: 'var(--ink-wood-light)' }}>
            {night.chapterTitle}・銷帳實錄
          </div>
          <div className="pixel-heading" style={{ fontSize: 20, fontWeight: 700, color: 'var(--cinnabar)' }}>
            {outcome.title}
          </div>
        </div>
        <div
          className="pixel-heading"
          style={{
            border: '3px solid var(--cinnabar)',
            color: 'var(--cinnabar)',
            padding: '4px 10px',
            fontSize: 14,
            fontWeight: 900,
            transform: 'rotate(-5deg)',
          }}
        >
          {outcome.stampText}
        </div>
      </div>

      {outcome.epilogueLines.map((ln, idx) => (
        <p key={idx} style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.75 }}>
          <strong className="pixel-heading" style={{ color: 'var(--cinnabar)' }}>
            {ln.speakerName}：
          </strong>
          {ln.text}
        </p>
      ))}

      <div
        style={{
          marginTop: 14,
          padding: '12px 14px',
          background: 'rgba(37, 48, 44, 0.16)',
          borderLeft: '4px solid var(--moss-ghost)',
        }}
      >
        <div className="pixel-heading" style={{ fontSize: 15, fontWeight: 700, color: 'var(--moss-deep)', marginBottom: 4 }}>
          {outcome.villageShiftHeadline}
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.65 }}>{outcome.villageShiftDetail}</div>
      </div>

      <div
        className="pixel-heading"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 14,
          paddingTop: 10,
          borderTop: '1px dashed var(--ink-wood-light)',
          fontSize: 12,
          color: 'var(--ink-wood-light)',
        }}
      >
        <span>青溪帳亂度：{state.anomaly} / 10</span>
        <span>壽元燈油：{state.lampOil}%</span>
      </div>

      <button
        className="btn-ink btn-cinnabar"
        style={{ width: '100%', marginTop: 16, minHeight: 48, fontSize: 16 }}
        onClick={() => {
          soundEngine.playSfx('clapper');
          onProceedNextNight();
        }}
      >
        <SealIcon size={16} />
        <span>翻過此頁・進入第 {night.nightIndex + 1} 夜</span>
      </button>
    </div>
  </div>
);

interface EndingScreenProps {
  ending: EndingData;
  state: GameState;
  onRestart: () => void;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({
  ending,
  state,
  onRestart,
}) => (
  <div
    className="scroll-y"
    style={{
      flex: 1,
      position: 'relative',
      padding: '22px 16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      background: '#120f0d',
    }}
  >
    <AnomalyOverlay anomaly={state.anomaly} nightMode />

    <div
      className="paper-sheet"
      style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: 600,
        padding: '22px 20px',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div
          className="pixel-heading"
          style={{
            display: 'inline-block',
            border: '3px solid var(--cinnabar)',
            color: 'var(--cinnabar)',
            padding: '4px 12px',
            fontSize: 13,
            marginBottom: 10,
          }}
        >
          {ending.stampLabel}
        </div>
        <h2 className="pixel-heading" style={{ margin: '0 0 6px', fontSize: 30, color: 'var(--ink-deep)' }}>
          結局・{ending.title}
        </h2>
        <div style={{ fontSize: 14, color: 'var(--cinnabar)', fontWeight: 700 }}>
          {ending.subtitle}
        </div>
      </div>

      <div style={{ borderTop: '2px solid var(--ink-wood-light)', paddingTop: 14 }}>
        {ending.paragraphs.map((p, i) => (
          <p key={i} style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.8 }}>
            {p}
          </p>
        ))}
      </div>

      <blockquote
        style={{
          margin: '14px 0',
          padding: '10px 14px',
          background: 'rgba(141, 43, 34, 0.1)',
          borderLeft: '4px solid var(--cinnabar)',
          fontSize: 15,
          fontWeight: 700,
          color: 'var(--cinnabar-deep)',
        }}
      >
        {ending.closingQuote}
      </blockquote>

      {/* 五夜帳目結算統計 */}
      <div
        className="pixel-heading"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
          marginTop: 14,
          padding: '10px 8px',
          background: 'rgba(24, 20, 17, 0.08)',
          border: '1px solid var(--paper-dark)',
          textAlign: 'center',
          fontSize: 12,
        }}
      >
        <div>硃砂正印：{state.strictCount} 次</div>
        <div>黑墨偏印：{state.bendCount} 次</div>
        <div>以身貼補：{state.selfCount} 次</div>
      </div>

      <button
        className="btn-ink btn-cinnabar"
        style={{ width: '100%', marginTop: 18, minHeight: 48, fontSize: 16 }}
        onClick={() => {
          soundEngine.playSfx('page_turn');
          onRestart();
        }}
      >
        <span>闔上總簿・重返封面（探索其餘結局）</span>
      </button>
    </div>
  </div>
);
