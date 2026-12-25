import React from 'react';
import {Composition} from 'remotion';
import {AnimeStoryV2, TOTAL_FRAMES, FPS} from './AnimeStoryV2';

export const Root: React.FC = () => (
  <Composition id="AnimeStoryV2" component={AnimeStoryV2} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
);
