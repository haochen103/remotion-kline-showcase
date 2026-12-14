import React from 'react';
import { theme } from '../theme';
import { layout, volumeBars } from '../data/chartData';

/** Dashed price gridlines behind everything else. */
export const GridLines: React.FC = () => {
  return (
    <g>
      {layout.priceLabels.map((label) => (
        <line
          key={label.value}
          x1={layout.plotLeft - 18}
          x2={layout.plotRight + 40}
          y1={label.y}
          y2={label.y}
          stroke={theme.grid}
          strokeWidth={1}
          strokeDasharray="5 7"
        />
      ))}
    </g>
  );
};

/** Volume histogram under the price panel. */
export const VolumePanel: React.FC = () => {
  const w = layout.candleWidth;
  return (
    <g>
      {volumeBars.map((bar, index) => {
        const color = bar.color === 'red' ? theme.candle.up : theme.candle.down;
        return (
          <rect
            key={index}
            x={bar.x - w / 2}
            y={bar.top}
            width={w}
            height={Math.max(1, bar.bottom - bar.top)}
            fill={color}
            opacity={0.95}
          />
        );
      })}
    </g>
  );
};