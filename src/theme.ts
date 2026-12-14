/**
 * Design tokens sampled from the reference recording (1920x1080, 30fps).
 */
export const theme = {
  background: '#090E16',
  candle: {
    up: '#FE5C5B', // 涨 (red) — A-share convention
    down: '#4ADD80', // 跌 (green)
  },
  ma: {
    ma5: '#F5A93F',
    ma10: '#33C79B',
    ma20: '#BCA0F0',
    ma30: '#7099EA',
  },
  text: {
    primary: '#F4F7FB',
    secondary: '#8A8F9E',
    muted: '#7D828A',
    danger: '#B85268',
    positive: '#7BD3A6',
    disclaimer: '#717889',
  },
  grid: 'rgba(255, 255, 255, 0.055)',
  highlight: {
    inner: '#FF5A64',
    outer: 'rgba(255, 95, 100, 0.25)',
    fill: 'rgba(255, 95, 100, 0.055)',
  },
  glow: {
    core: '#FFFFFF',
    halo: '#C3B3FF',
  },
  font: '"Helvetica Neue", Helvetica, Arial, "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif',
} as const;