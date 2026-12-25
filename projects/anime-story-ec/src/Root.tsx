import React from 'react';
import {Composition} from 'remotion';
import {AnimeStoryEc, TOTAL_FRAMES, FPS} from './AnimeStoryEc';

export const Root: React.FC = () => (
  <Composition id="AnimeStoryEc" component={AnimeStoryEc} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
);
