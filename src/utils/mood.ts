import type { Emotion } from '@types';
export type Mood = Emotion;

export const moodColor = (m: Mood) => {
  switch (m) {
    case 'happy':   return '#22c55e';
    case 'panic':   return '#ef4444';
    case 'fear':    return '#f59e0b';
    case 'sad':     return '#3b82f6';
    case 'bored':   return '#a78bfa';
    case 'in_love': return '#fb7185';
    case 'neutral':
    default:        return '#94a3b8';
  }
};

export const moodLabel = (m: Mood) => {
  switch (m) {
    case 'happy': return 'Happy';
    case 'panic': return 'Panic';
    case 'fear': return 'Fear';
    case 'sad': return 'Sad';
    case 'bored': return 'Bored';
    case 'in_love': return 'In Love';
    default: return 'Neutral';
  }
};
