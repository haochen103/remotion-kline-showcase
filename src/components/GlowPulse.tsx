import React from 'react';
import { theme } from '../theme';
import { maPaths } from './MovingAverages';

type Props = {
  /** 0..1 reveal of the streak along the curve */
  reveal: number;
  /** 0..1 overall intensity */
  intensity: number;
};

/**
 * The "life line" emphasis: a white streak with a lavender halo that runs
 * along MA20 and then flashes three times before fading away.
 */
export const GlowPulse: React.FC<Props> = ({ reveal, intensity }) => {
  if (intensity <= 0.001) return null;
  const revealClamped = Math.max(0, Math.min(1, reveal));

  return (
    <g opacity={intensity}>
      <defs>
        <filter id="ma-glow-halo" x="-10%" y="-45%" width="120%" height="190%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="ma-glow-soft" x="-10%" y="-45%" width="120%" height="190%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>
      <path
        d={maPaths.ma20}
        fill="none"
        stroke={theme.glow.halo}
        strokeWidth={14}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.55}
        filter="url(#ma-glow-halo)"
        pathLength={1}
        strokeDasharray={`${revealClamped} 1`}
      />
      <path
        d={maPaths.ma20}
        fill="none"
        stroke={theme.glow.halo}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.85}
        filter="url(#ma-glow-soft)"
        pathLength={1}
        strokeDasharray={`${revealClamped} 1`}
      />
      <path
        d={maPaths.ma20}
        fill="none"
        stroke={theme.glow.core}
        strokeWidth={4.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.95}
        filter="url(#ma-glow-soft)"
        pathLength={1}
        strokeDasharray={`${revealClamped} 1`}
      />
    </g>
  );
};