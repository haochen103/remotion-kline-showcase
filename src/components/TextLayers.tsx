import React from 'react';
import { theme } from '../theme';
import { dateLabels, layout } from '../data/chartData';

const baseText: React.CSSProperties = {
  position: 'absolute',
  fontFamily: theme.font,
  whiteSpace: 'nowrap',
  margin: 0,
};

/** Title row: index name, MA legend, close value. */
export const Header: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const legend = [
    { key: 'MA5', value: '3910.11', color: theme.ma.ma5, left: 477 },
    { key: 'MA10', value: '3897.92', color: theme.ma.ma10, left: 580 },
    { key: 'MA20(生命线)', value: '3920.31', color: theme.ma.ma20, left: 692 },
    { key: 'MA30', value: '3922.51', color: theme.ma.ma30, left: 850 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, opacity }}>
      <div
        style={{
          ...baseText,
          left: 274,
          top: 178,
          fontSize: 19,
          lineHeight: '18px',
          fontWeight: 700,
          letterSpacing: -0.2,
          color: theme.text.primary,
        }}
      >
        上证指数 (000001) 日K
      </div>

      {legend.map((item) => (
        <div
          key={item.key}
          style={{
            ...baseText,
            left: item.left,
            top: 179,
            fontSize: 13.5,
            lineHeight: '17px',
            fontWeight: 600,
            color: item.color,
          }}
        >
          <span style={{ letterSpacing: 0.1 }}>{item.key}: </span>
          <span>{item.value}</span>
        </div>
      ))}

      <div
        style={{
          ...baseText,
          left: 1508,
          top: 176,
          fontSize: 18,
          lineHeight: '20px',
          fontWeight: 600,
          color: theme.text.positive,
        }}
      >
        收盘 <span style={{ fontWeight: 700 }}>3823.62</span>
        <span style={{ opacity: 0.85 }}>{'  -1.67%'}</span>
      </div>
    </div>
  );
};

/** Right-hand price axis. */
export const PriceAxis: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {layout.priceLabels.map((label) => (
        <div
          key={label.value}
          style={{
            ...baseText,
            left: 1797,
            top: label.y,
            transform: 'translateY(-50%)',
            fontSize: 13,
            lineHeight: '14px',
            color: theme.text.secondary,
          }}
        >
          {label.value}
        </div>
      ))}
    </div>
  );
};

/** Trading dates under the volume panel. */
export const DateAxis: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {dateLabels.map((label, index) => (
        <div
          key={label.label}
          style={{
            ...baseText,
            left: label.x + 3,
            top: 944,
            transform: 'translateX(-50%)',
            fontSize: 12.5,
            lineHeight: '14px',
            color: index === dateLabels.length - 1 ? theme.text.danger : theme.text.muted,
          }}
        >
          {label.label}
        </div>
      ))}
      <div
        style={{
          ...baseText,
          left: 275,
          top: 796,
          fontSize: 12,
          lineHeight: '13px',
          color: '#6C7280',
        }}
      >
        成交量
      </div>
    </div>
  );
};