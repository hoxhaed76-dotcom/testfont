import React, { createContext, useContext, useState } from 'react';

export type Mood =
  | 'happy'
  | 'panic'
  | 'fear'
  | 'neutral'
  | 'sad'
  | 'bored'
  | 'in_love';

type MoodContextType = {
  mood: Mood;
  setMood: (m: Mood) => void;
  moodColor: string;
};

const MoodContext = createContext<MoodContextType | undefined>(undefined);

export const MoodProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mood, setMood] = useState<Mood>('neutral');

  const colorMap: Record<Mood, string> = {
    happy: '#FFD700',
    panic: '#FF4136',
    fear: '#5E35B1',
    neutral: '#3498db',
    sad: '#4F6D7A',
    bored: '#7f8c8d',
    in_love: '#e91e63',
  };

  const moodColor = colorMap[mood];

  return (
    <MoodContext.Provider value={{ mood, setMood, moodColor }}>
      {children}
    </MoodContext.Provider>
  );
};

export const useMood = () => {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error('useMood must be used within a MoodProvider');
  return ctx;
};
