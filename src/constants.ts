import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: 1,
    title: 'Cyberpulse Horizon',
    artist: 'AI Synth Orchestra',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://picsum.photos/seed/cyber1/400/400',
  },
  {
    id: 2,
    title: 'Neon Drift',
    artist: 'Digital Dreamer',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://picsum.photos/seed/neon2/400/400',
  },
  {
    id: 3,
    title: 'Void Runner',
    artist: 'Silicon Soul',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://picsum.photos/seed/void3/400/400',
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const MIN_SPEED = 50;
export const SPEED_INCREMENT = 2;
