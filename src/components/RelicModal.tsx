import React, { useState } from 'react';
import { RelicData, RelicHotspot } from '../types/game';
import { soundEngine } from '../audio/soundEngine';
import { CluePinIcon, EyeRelicIcon } from './PixelIcons';

interface RelicModalProps {
  relic: RelicData;
  inspectedHotspots: string[];
  onInspectHotspot: (hotspot: RelicHotspot) => void;
  onClose: () => void;
}

export const RelicModal: React.FC<RelicModalProps> = ({
  relic,
  inspectedHotspots,
  onInspectHotspot,
  onClose,
}) => {
  const [activeHotspot, setActiveHotspot] = useState<RelicHotspot | null>(null);

  const handleTapHotspot = (hs: RelicHotspot) => {
    soundEngine.playSfx(
      inspectedHotspots.includes(hs.id) ? 'page_turn' : 'contradiction',
      { volume: 0.72 }
    );
    setActiveHotspot(hs);
    onInspectHotspot(hs);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(12, 10, 9, 0.88)',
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
          maxWidth: 520,
          maxHeight: '92dvh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* 頂部標題列 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 14px',
            borderBottom: '2px solid var(--ink-border)',
            background: 'var(--ink-deep)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <EyeRelicIcon size={18} />
            <div>
              <div className="pixel-heading" style={{ fontSize: 16, color: 'var(--amber-warm)' }}>
                勘驗遺物：{relic.name}
              </div>
              <div style={{ fontSize: 12, color: 'var(--paper-aged)' }}>{relic.subtitle}</div>
            </div>
          </div>
          <button
            className="btn-ink"
            style={{ minHeight: 36, padding: '4px 12px', fontSize: 13 }}
            onClick={() => {
              soundEngine.playSfx('page_turn');
              onClose();
            }}
          >
            收起
          </button>
        </div>

        {/* 遺物像素特寫與可點擊熱點 */}
        <div
          className="scroll-y"
          style={{
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 320,
              aspectRatio: '1 / 1',
              margin: '0 auto',
              border: '2px solid var(--ink-border)',
              background: '#110e0c',
            }}
          >
            <img
              src={relic.image}
              alt={relic.name}
              className="pixel-art"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {relic.hotspots.map((hs) => {
              const found = inspectedHotspots.includes(hs.id);
              const isSelected = activeHotspot?.id === hs.id;
              return (
                <button
                  key={hs.id}
                  onClick={() => handleTapHotspot(hs)}
                  style={{
                    position: 'absolute',
                    left: `${hs.x}%`,
                    top: `${hs.y}%`,
                    transform: 'translate(-50%, -50%)',
                    minWidth: 44,
                    minHeight: 44,
                    padding: '4px 8px',
                    background: isSelected
                      ? 'rgba(174, 59, 46, 0.92)'
                      : found
                      ? 'rgba(67, 83, 77, 0.88)'
                      : 'rgba(24, 20, 17, 0.86)',
                    border: `2px solid ${found ? '#8ea097' : '#dfb165'}`,
                    color: '#dfd2b6',
                    fontFamily: 'var(--font-pixel)',
                    fontSize: 12,
                    cursor: 'pointer',
                    boxShadow: '0 2px 0 rgba(0,0,0,0.65)',
                  }}
                >
                  {found ? '已查' : '細察'}
                </button>
              );
            })}
          </div>

          {/* 說明或熱點詳情紙箋 */}
          <div className="paper-sheet" style={{ padding: '12px 14px' }}>
            {activeHotspot ? (
              <>
                <div
                  className="pixel-heading"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 15,
                    color: 'var(--cinnabar)',
                    marginBottom: 6,
                  }}
                >
                  <CluePinIcon size={16} />
                  <span>{activeHotspot.label}</span>
                </div>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7 }}>
                  {activeHotspot.description}
                </p>
                {activeHotspot.unlocksClue && (
                  <div
                    className="pixel-heading"
                    style={{
                      marginTop: 8,
                      fontSize: 12,
                      color: 'var(--cinnabar)',
                      borderTop: '1px dashed var(--ink-wood-light)',
                      paddingTop: 6,
                    }}
                  >
                    已收錄關鍵線索至《口供遺物夾》，可供質詢與夜半查帳使用。
                  </div>
                )}
              </>
            ) : (
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65 }}>
                {relic.intro}
              </p>
            )}
          </div>

          {/* 熱點快捷列表（方便手機大拇指點擊） */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {relic.hotspots.map((hs) => {
              const found = inspectedHotspots.includes(hs.id);
              return (
                <button
                  key={hs.id}
                  className={`btn-ink ${activeHotspot?.id === hs.id ? 'btn-cinnabar' : ''}`}
                  style={{ flex: '1 1 140px', fontSize: 14 }}
                  onClick={() => handleTapHotspot(hs)}
                >
                  <span>{hs.label}</span>
                  <span style={{ fontSize: 12, opacity: 0.8 }}>
                    {found ? '[已查]' : '[未查]'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
