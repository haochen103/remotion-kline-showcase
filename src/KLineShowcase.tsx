import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from './theme';
import { layout, candles } from './data/chartData';
import { cameraToTransform, getCamera, TIMING } from './lib/camera';
import { clamp, easeOutCubic, easeOutQuad, progress } from './lib/easing';
import { GridLines, VolumePanel } from './components/ChartLayers';
import { MovingAverages } from './components/MovingAverages';
import { GlowPulse } from './components/GlowPulse';
import { Candles } from './components/Candles';
import { Header, PriceAxis, DateAxis } from './components/TextLayers';
import { HighlightBox } from './components/HighlightBox';

const GLOW_KEYS: [number, number][] = [
  [5.22, 0],
  [5.36, 1],
  [5.6, 1],
  [5.74, 0],
  [5.94, 0],
  [6.02, 1],
  [6.2, 1],
  [6.36, 0],
  [6.44, 0],
  [6.52, 1],
  [6.7, 1],
  [6.86, 0],
];

const glowIntensityAt = (t: number) => {
  if (t <= GLOW_KEYS[0][0]) return 0;
  for (let i = 0; i < GLOW_KEYS.length - 1; i++) {
    const [t0, v0] = GLOW_KEYS[i];
    const [t1, v1] = GLOW_KEYS[i + 1];
    if (t >= t0 && t <= t1) {
      return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
    }
  }
  return 0;
};

export const KLineShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const camera = getCamera(t);
  const glowReveal = easeOutCubic(
    clamp((t - TIMING.glowStart) / (TIMING.glowWipeEnd - TIMING.glowStart), 0, 1),
  );
  const glowIntensity = glowIntensityAt(t);

  const highlightProgress = easeOutQuad(
    progress(t, TIMING.highlightStart, TIMING.highlightEnd),
  );

  return (
    <AbsoluteFill style={{ backgroundColor: theme.background, overflow: 'hidden' }}>
      {/* camera layer — every chart element lives in the 1920x1080 world space */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: layout.width,
          height: layout.height,
          transformOrigin: '0 0',
          transform: cameraToTransform(camera),
          willChange: 'transform',
        }}
      >
        <svg
          width={layout.width}
          height={layout.height}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          style={{ position: 'absolute', left: 0, top: 0 }}
        >
          <GridLines />
        </svg>

        <HighlightBox progress={highlightProgress} />

        <svg
          width={layout.width}
          height={layout.height}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          style={{ position: 'absolute', left: 0, top: 0 }}
        >
          <MovingAverages />
          <GlowPulse reveal={glowReveal} intensity={glowIntensity} />
        </svg>

        <svg
          width={layout.width}
          height={layout.height}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          style={{ position: 'absolute', left: 0, top: 0 }}
        >
          <Candles candles={candles} />
          <VolumePanel />
        </svg>

        <Header />
        <PriceAxis />
        <DateAxis />
      </div>

      {/* fixed HUD — stays put while the camera moves */}
      <div
        style={{
          position: 'absolute',
          left: 19,
          top: 1049,
          fontFamily: theme.font,
          fontSize: 14,
          lineHeight: '15px',
          color: theme.text.disclaimer,
          whiteSpace: 'nowrap',
        }}
      >
        内容仅作科普，不构成投资建议
      </div>
    </AbsoluteFill>
  );
};