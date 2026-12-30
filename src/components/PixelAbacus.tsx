import React, { useState } from 'react';
import { soundEngine } from '../audio/soundEngine';
import { AbacusIcon } from './PixelIcons';

interface PixelAbacusProps {
  target: number;
  prompt: string;
  verified: boolean;
  anomaly: number;
  onVerify: () => void;
}

/**
 * 觸控友善紫檀復古像素算盤（十位與個位，上珠代表 5、下珠每顆代表 1）
 * 每次撥珠依左右檔位輸出不同立體聲聲像的實體建模木珠撞擊聲。
 */
export const PixelAbacus: React.FC<PixelAbacusProps> = ({
  target,
  prompt,
  verified,
  anomaly,
  onVerify,
}) => {
  // columns[0] = 十位, columns[1] = 個位
  const [upper, setUpper] = useState<[boolean, boolean]>([false, false]);
  const [lower, setLower] = useState<[number, number]>([0, 0]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const tensVal = (upper[0] ? 5 : 0) + lower[0];
  const onesVal = (upper[1] ? 5 : 0) + lower[1];
  const total = tensVal * 10 + onesVal;

  const toggleUpper = (col: 0 | 1) => {
    if (verified) return;
    soundEngine.playSfx('abacus', { pan: col === 0 ? -0.35 : 0.35 });
    setUpper((prev) => {
      const next: [boolean, boolean] = [...prev];
      next[col] = !next[col];
      return next;
    });
    setFeedback(null);
  };

  const tapLower = (col: 0 | 1, beadIdx: number) => {
    if (verified) return;
    soundEngine.playSfx('abacus', { pan: col === 0 ? -0.35 : 0.35 });
    setLower((prev) => {
      const next: [number, number] = [...prev];
      // beadIdx 是 1..4：若點已撥上的頂珠則退回一顆，否則撥至該顆
      next[col] = prev[col] === beadIdx ? beadIdx - 1 : beadIdx;
      return next;
    });
    setFeedback(null);
  };

  const resetAbacus = () => {
    if (verified) return;
    soundEngine.playSfx('abacus', { pan: 0 });
    setUpper([false, false]);
    setLower([0, 0]);
    setFeedback(null);
  };

  const handleCheck = () => {
    if (total === target) {
      soundEngine.playSfx('verify_ok');
      setFeedback(`算珠歸位，差額「${target} 載」收支核平！`);
      onVerify();
    } else {
      soundEngine.playSfx('verify_fail');
      setFeedback(`目前算盤示數為 ${total} 載，與本案陽壽虧空未平，請覆查帳頁數字。`);
    }
  };

  return (
    <div className="pixel-box" style={{ padding: 10, position: 'relative' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 6,
          gap: 8,
        }}
      >
        <div className="pixel-heading" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--amber-warm)' }}>
          <AbacusIcon size={16} />
          <span>紫檀算盤核數</span>
        </div>
        <div
          className="pixel-heading"
          style={{
            padding: '2px 8px',
            background: verified ? 'var(--moss-ghost)' : 'var(--ink-deep)',
            border: `1px solid ${verified ? '#9bb0a7' : 'var(--amber-dim)'}`,
            fontSize: 14,
            color: verified ? '#e8f0ec' : 'var(--amber-warm)',
          }}
        >
          {verified ? `已核平：${target} 載` : `示數：${total} 載`}
        </div>
      </div>

      <div style={{ fontSize: 12, color: 'var(--paper-aged)', marginBottom: 8, lineHeight: 1.5 }}>
        {prompt}
      </div>

      {/* 紫檀木算盤主體 */}
      <div
        style={{
          position: 'relative',
          background: '#1c1511',
          border: '4px solid #593c23',
          boxShadow: 'inset 0 0 12px rgba(0,0,0,0.75)',
          padding: '8px 12px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 14,
          maxWidth: 320,
          margin: '0 auto 10px',
        }}
      >
        {/* 高帳亂度時木框浮現濕冷硃砂指印 */}
        {anomaly >= 4 && (
          <div
            style={{
              position: 'absolute',
              right: 6,
              top: 4,
              width: 24,
              height: 12,
              background:
                'radial-gradient(circle, rgba(168,56,44,0.55) 28%, transparent 72%)',
              pointerEvents: 'none',
            }}
          />
        )}

        {([0, 1] as const).map((col) => {
          const isUp = upper[col];
          const lowCount = lower[col];
          const colLabel = col === 0 ? '十位' : '個位';
          const colDigit = (isUp ? 5 : 0) + lowCount;

          return (
            <div
              key={col}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
              }}
            >
              {/* 縱向竹檔 */}
              <div
                style={{
                  position: 'absolute',
                  top: 20,
                  bottom: 6,
                  width: 4,
                  background: '#8c6d4a',
                  zIndex: 1,
                }}
              />

              <div
                className="pixel-heading"
                style={{ fontSize: 11, color: 'var(--paper-aged)', marginBottom: 4, zIndex: 2 }}
              >
                {colLabel}（{colDigit}）
              </div>

              {/* 上檔（代表 5） */}
              <div
                style={{
                  height: 46,
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: isUp ? 'flex-end' : 'flex-start',
                  alignItems: 'center',
                  zIndex: 2,
                  paddingBottom: 4,
                }}
              >
                <button
                  type="button"
                  aria-label={`${colLabel}上珠（代表五）`}
                  onClick={() => toggleUpper(col)}
                  disabled={verified}
                  style={{
                    width: 58,
                    height: 24,
                    borderRadius: 6,
                    background: isUp
                      ? 'linear-gradient(180deg, #b84233 0%, #7d2219 100%)'
                      : 'linear-gradient(180deg, #b88446 0%, #754e24 100%)',
                    border: '2px solid #2a1a0f',
                    boxShadow: 'inset 0 2px 0 rgba(255,235,195,0.28)',
                    cursor: verified ? 'default' : 'pointer',
                    color: '#f2e6cf',
                    fontFamily: 'var(--font-pixel)',
                    fontSize: 11,
                  }}
                >
                  五
                </button>
              </div>

              {/* 中橫樑 */}
              <div
                style={{
                  width: '100%',
                  height: 6,
                  background: '#6e4a2b',
                  borderTop: '1px solid #966b43',
                  borderBottom: '1px solid #24170d',
                  margin: '2px 0 6px',
                  zIndex: 2,
                }}
              />

              {/* 下檔（四顆珠子，每顆代表 1） */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  width: '100%',
                  alignItems: 'center',
                  zIndex: 2,
                }}
              >
                {[1, 2, 3, 4].map((idx) => {
                  const active = idx <= lowCount;
                  return (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`${colLabel}下珠第${idx}顆`}
                      onClick={() => tapLower(col, idx)}
                      disabled={verified}
                      style={{
                        width: 58,
                        height: 24,
                        borderRadius: 6,
                        transform: active ? 'translateY(-3px)' : 'translateY(4px)',
                        transition: 'transform 0.08s steps(2)',
                        background: active
                          ? 'linear-gradient(180deg, #d19b4f 0%, #8f6028 100%)'
                          : 'linear-gradient(180deg, #7c5834 0%, #4b331d 100%)',
                        border: '2px solid #24170d',
                        boxShadow: 'inset 0 2px 0 rgba(255,235,195,0.2)',
                        cursor: verified ? 'default' : 'pointer',
                      }}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* 操作列 */}
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          className="btn-ink"
          disabled={verified}
          onClick={resetAbacus}
          style={{ flex: '0 0 auto', fontSize: 13 }}
        >
          歸零
        </button>
        <button
          type="button"
          className={`btn-ink ${verified ? 'btn-ghost' : 'btn-cinnabar'}`}
          disabled={verified}
          onClick={handleCheck}
          style={{ flex: 1, fontSize: 14 }}
        >
          {verified ? '算盤差額已核平' : `核對差額（${total} 載）`}
        </button>
      </div>

      {feedback && (
        <div
          style={{
            marginTop: 8,
            padding: '6px 8px',
            background: verified ? 'rgba(67, 83, 77, 0.35)' : 'rgba(141, 43, 34, 0.28)',
            borderLeft: `3px solid ${verified ? '#8ea097' : 'var(--cinnabar-bright)'}`,
            fontSize: 12,
            color: 'var(--paper-bright)',
          }}
        >
          {feedback}
        </div>
      )}
    </div>
  );
};
