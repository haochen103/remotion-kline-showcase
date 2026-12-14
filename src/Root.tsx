import React from 'react';
import { Composition } from 'remotion';
import { KLineShowcase } from './KLineShowcase';
import { layout } from './data/chartData';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KLineShowcase"
      component={KLineShowcase}
      durationInFrames={217}
      fps={30}
      width={layout.width}
      height={layout.height}
    />
  );
};