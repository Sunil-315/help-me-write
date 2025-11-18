import React from 'react';

export enum Tone {
  STORY = 'STORY',
  FORMAL = 'FORMAL',
  FRIEND = 'FRIEND',
  GRAMMAR = 'GRAMMAR'
}

export interface ToneOption {
  id: Tone;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export interface GenerationResult {
  original: string;
  rewritten: string;
  tone: Tone;
  timestamp: number;
}