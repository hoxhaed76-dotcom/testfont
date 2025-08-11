export type Emotion = 'happy' | 'panic' | 'fear' | 'neutral' | 'sad' | 'bored' | 'in_love';

export type Notification = {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
};
