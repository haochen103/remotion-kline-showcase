import React from 'react';
import { theme } from '../theme';
import { ma5, ma10, ma20, ma30, Point } from '../data/chartData';

const toPath = (points: Point[]) => {
  if (points.length === 0) return '';
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');
};

export const maPaths = {
  ma5: toPath(ma5),
  ma10: toPath(ma10),
  ma20: toPath(ma20),
  ma30: toPath(ma30),
};

type Props = {
  lineWidth?: number;
};

/** MA5 / MA10 / MA20(生命线) / MA30, painted underneath the candles. */
export const MovingAverages: React.FC<Props> = ({ lineWidth = 2 }) => {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={maPaths.ma30} stroke={theme.ma.ma30} strokeWidth={lineWidth} />
      <path d={maPaths.ma20} stroke={theme.ma.ma20} strokeWidth={lineWidth} />
      <path d={maPaths.ma10} stroke={theme.ma.ma10} strokeWidth={lineWidth} />
      <path d={maPaths.ma5} stroke={theme.ma.ma5} strokeWidth={lineWidth} />
    </g>
  );
};