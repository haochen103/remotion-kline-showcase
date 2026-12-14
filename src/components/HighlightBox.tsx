import React from 'react';
import { theme } from '../theme';
import { layout } from '../data/chartData';

type Props = {
  /** 0..1 grow-in of the focus ring */
  progress: number;
};

/**
 * Focus ring around the latest candle: a translucent maroon outer ring plus a
 * bright inner stroke with a soft glow, both growing in around the bar.
 */
export const HighlightBox: React.FC<Props> = ({ progress }) => {
  const { highlight } = layout;
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0) return null;

  const scale = 0.35 + 0.65 * p;
  const opacity = Math.min(1, p * 2.4);
  const cx = highlight.cx;
  const cy = (highlight.top + highlight.bottom) / 2;

  return (
    <div
      style={{
        position: 'absolute',
        left: cx,
        top: cy,
        width: 0,
        height: 0,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: -highlight.outerW / 2,
          top: -highlight.outerH / 2,
          width: highlight.outerW,
          height: highlight.outerH,
          borderRadius: 15,
          border: `5px solid ${theme.highlight.outer}`,
          boxSizing: 'border-box',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: -highlight.innerW / 2,
          top: -highlight.innerH / 2,
          width: highlight.innerW,
          height: highlight.innerH,
          borderRadius: 10,
          border: `2px solid ${theme.highlight.inner}`,
          background: theme.highlight.fill,
          boxSizing: 'border-box',
          boxShadow:
            '0 0 6px rgba(255, 90, 100, 0.42), inset 0 0 8px rgba(255, 90, 100, 0.28)',
        }}
      />
    </div>
  );
};