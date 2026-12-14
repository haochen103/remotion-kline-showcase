import React from 'react';
import { theme } from '../theme';
import { layout, Candle as CandleData } from '../data/chartData';

type Props = {
  candles: CandleData[];
  opacity?: number;
};

/**
 * Candlestick layer. Bodies are drawn on top of their wicks so the thin
 * shadow lines never bleed through a filled body, exactly like the reference.
 */
export const Candles: React.FC<Props> = ({ candles }) => {
  const w = layout.candleWidth;
  return (
    <g>
      {candles.map((c, index) => {
        const color = c.color === 'red' ? theme.candle.up : theme.candle.down;
        const bodyTop = Math.min(c.top, c.bot);
        const bodyHeight = Math.max(2, Math.abs(c.bot - c.top));
        return (
          <g key={index}>
            <line
              x1={c.x}
              x2={c.x}
              y1={c.high}
              y2={c.low}
              stroke={color}
              strokeWidth={2}
            />
            <rect
              x={c.x - w / 2}
              y={bodyTop}
              width={w}
              height={bodyHeight}
              fill={color}
            />
          </g>
        );
      })}
    </g>
  );
};