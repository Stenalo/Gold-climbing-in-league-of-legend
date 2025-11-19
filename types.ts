export enum Champion {
  GAREN = 'Garen',
  DARIUS = 'Darius'
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface AdviceResponse {
  markdown: string;
  sources: GroundingSource[];
}

export type Tab = 'dashboard' | 'matchup' | 'macro';

export interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  sources?: GroundingSource[];
  timestamp: number;
}