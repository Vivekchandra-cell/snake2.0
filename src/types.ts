export interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  coverUrl: string;
}

export type Point = { x: number; y: number };

export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

export type GameState = 'START' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
