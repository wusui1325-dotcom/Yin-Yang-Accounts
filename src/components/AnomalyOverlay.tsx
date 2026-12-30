import React, { useMemo } from 'react';

interface AnomalyOverlayProps {
  anomaly: number;
  nightMode?: boolean;
}

/**
 * 像素風民俗異象覆蓋層：
 * 隨「帳亂度」逐步加入飄落紙灰、冷青薄霧暗角與微弱燭光脈動（嚴格無霓虹）
 */
export const AnomalyOverlay: React.FC<AnomalyOverlayProps> = ({
  anomaly,
  nightMode = false,
}) => {
  const ashCount = anomaly >= 5 ? 16 : anomaly >= 2 ? 8 : 0;

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 7) % 94}%`,
        delay: `${(i * 0.73) % 6}s`,
        duration: `${5.5 + (i % 4) * 1.4}s`,
        size: i % 3 === 0 ? 4 : 3,
      })),
    []
  );

  const fogOpacity = Math.min(0.45, Math.max(0, (anomaly - 1) * 0.055));

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 4,
      }}
    >
      {/* 陰青冷霧暗角 */}
      {fogOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 45%, transparent 38%, rgba(45, 62, 56, ${fogOpacity}) 100%)`,
          }}
        />
      )}

      {/* 帳房微弱暖燭光呼吸感 */}
      {nightMode && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 76% 18%, rgba(198, 143, 68, 0.14), transparent 55%)',
            animation: 'lanternBreath 4.2s ease-in-out infinite',
          }}
        />
      )}

      {/* 飄落紙灰像素點 */}
      {particles.slice(0, ashCount).map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            top: '-8%',
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.id % 2 === 0 ? '#cfc2a8' : '#7a8a82',
            animation: `ashFall ${p.duration} linear ${p.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
};
