import React from 'react';
import {Composition} from 'remotion';
import {AnimeStorySite, TOTAL_FRAMES, FPS} from './AnimeStorySite';

export const Root: React.FC = () => (
  <Composition id="AnimeStorySite" component={AnimeStorySite} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
);
