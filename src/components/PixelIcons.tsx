import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/** 嚴格零 Emoji：所有圖示皆為自繪復古像素風幾何 SVG */

export const LampIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="7" y="1" width="2" height="2" fill="#e5b869" />
    <rect x="6" y="3" width="4" height="2" fill="#c68f44" />
    <rect x="7" y="5" width="2" height="2" fill="#8a2a22" />
    <rect x="4" y="7" width="8" height="2" fill="#7c5427" />
    <rect x="3" y="9" width="10" height="3" fill="#5e3e1c" />
    <rect x="5" y="12" width="6" height="2" fill="#3a2d26" />
    <rect x="12" y="8" width="2" height="3" fill="#7c5427" />
  </svg>
);

export const BookIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="2" y="2" width="12" height="12" fill="#3a2d26" />
    <rect x="3" y="3" width="10" height="10" fill="#c5b28c" />
    <rect x="3" y="3" width="2" height="10" fill="#5a4332" />
    <rect x="4" y="5" width="1" height="1" fill="#ddd0b4" />
    <rect x="4" y="8" width="1" height="1" fill="#ddd0b4" />
    <rect x="4" y="11" width="1" height="1" fill="#ddd0b4" />
    <rect x="7" y="5" width="4" height="1" fill="#241d1a" />
    <rect x="7" y="7" width="4" height="1" fill="#8a2a22" />
    <rect x="7" y="9" width="3" height="1" fill="#241d1a" />
  </svg>
);

export const AbacusIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="1" y="2" width="14" height="12" fill="#5e3e1c" />
    <rect x="2" y="3" width="12" height="10" fill="#241d1a" />
    <rect x="2" y="6" width="12" height="1" fill="#7c5427" />
    <rect x="4" y="3" width="1" height="10" fill="#9e8b67" />
    <rect x="8" y="3" width="1" height="10" fill="#9e8b67" />
    <rect x="12" y="3" width="1" height="10" fill="#9e8b67" />
    <rect x="3" y="4" width="3" height="2" fill="#c68f44" />
    <rect x="7" y="8" width="3" height="2" fill="#c68f44" />
    <rect x="11" y="10" width="3" height="2" fill="#a8382c" />
  </svg>
);

export const SealIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="6" y="2" width="4" height="3" fill="#8a2a22" />
    <rect x="5" y="5" width="6" height="4" fill="#a8382c" />
    <rect x="3" y="9" width="10" height="4" fill="#8a2a22" />
    <rect x="2" y="13" width="12" height="2" fill="#5e1b16" />
    <rect x="5" y="10" width="2" height="2" fill="#ddd0b4" />
    <rect x="9" y="10" width="2" height="2" fill="#ddd0b4" />
  </svg>
);

export const IncenseIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="8" y="1" width="1" height="2" fill="#63736b" />
    <rect x="7" y="3" width="1" height="2" fill="#8ea097" />
    <rect x="7" y="5" width="2" height="1" fill="#a8382c" />
    <rect x="7" y="6" width="2" height="4" fill="#9e8b67" />
    <rect x="4" y="10" width="8" height="3" fill="#43534d" />
    <rect x="5" y="13" width="2" height="2" fill="#2d3834" />
    <rect x="9" y="13" width="2" height="2" fill="#2d3834" />
  </svg>
);

export const SoundIcon: React.FC<IconProps & { muted?: boolean }> = ({
  size = 18,
  muted = false,
  className,
}) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="2" y="6" width="3" height="4" fill="#c5b28c" />
    <rect x="5" y="4" width="2" height="8" fill="#c5b28c" />
    <rect x="7" y="2" width="2" height="12" fill="#ddd0b4" />
    {muted ? (
      <>
        <rect x="11" y="5" width="2" height="2" fill="#a8382c" />
        <rect x="13" y="7" width="2" height="2" fill="#a8382c" />
        <rect x="11" y="9" width="2" height="2" fill="#a8382c" />
        <rect x="13" y="5" width="2" height="2" fill="#a8382c" />
        <rect x="13" y="9" width="2" height="2" fill="#a8382c" />
      </>
    ) : (
      <>
        <rect x="11" y="5" width="1" height="6" fill="#c68f44" />
        <rect x="13" y="3" width="1" height="10" fill="#c68f44" />
      </>
    )}
  </svg>
);

export const CluePinIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="3" y="2" width="10" height="12" fill="#ddd0b4" />
    <rect x="3" y="2" width="10" height="2" fill="#8a2a22" />
    <rect x="5" y="6" width="6" height="1" fill="#241d1a" />
    <rect x="5" y="8" width="6" height="1" fill="#241d1a" />
    <rect x="5" y="10" width="4" height="1" fill="#8a2a22" />
  </svg>
);

export const MapPinIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="5" y="2" width="6" height="2" fill="#c68f44" />
    <rect x="4" y="4" width="8" height="4" fill="#c68f44" />
    <rect x="6" y="5" width="4" height="2" fill="#161210" />
    <rect x="5" y="8" width="6" height="2" fill="#a8382c" />
    <rect x="6" y="10" width="4" height="2" fill="#8a2a22" />
    <rect x="7" y="12" width="2" height="2" fill="#8a2a22" />
  </svg>
);

export const EyeRelicIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="4" y="4" width="8" height="2" fill="#c5b28c" />
    <rect x="2" y="6" width="12" height="4" fill="#ddd0b4" />
    <rect x="4" y="10" width="8" height="2" fill="#c5b28c" />
    <rect x="6" y="6" width="4" height="4" fill="#241d1a" />
    <rect x="7" y="7" width="2" height="2" fill="#a8382c" />
  </svg>
);

export const ThreadLinkIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
    <rect x="2" y="6" width="4" height="4" fill="#a8382c" />
    <rect x="10" y="6" width="4" height="4" fill="#a8382c" />
    <rect x="6" y="7" width="4" height="2" fill="#c68f44" />
    <rect x="3" y="7" width="2" height="2" fill="#ddd0b4" />
    <rect x="11" y="7" width="2" height="2" fill="#ddd0b4" />
  </svg>
);
