import React, { createContext, useContext, useState } from 'react';
import * as Location from 'expo-location';

export type AppNotification = {
  id: string;
  type: 'emo' | 'pulse';
  message: string;
  createdAt: number;
  latitude: number;
  longitude: number;
  // meta
  emotion?: string;   // p.sh. 'happy'
  level?: 0 | 1 | 2;  // pulse level
  read?: boolean;
};

type Ctx = {
  notifications: AppNotification[];
  createNotification: (p: { type: 'emo'|'pulse'; message: string; emotion?: string; level?: 0|1|2 }) => Promise<void>;
  markAsRead: (id: string) => void;
};

const Ctx = createContext<Ctx | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const createNotification: Ctx['createNotification'] = async ({ type, message, emotion, level }) => {
    let latitude = 41.3275, longitude = 19.8187; // default Tirana
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        latitude = loc.coords.latitude;
        longitude = loc.coords.longitude;
      }
    } catch {}

    const item: AppNotification = {
      id: Date.now().toString(),
      type, message, emotion, level,
      createdAt: Date.now(),
      latitude, longitude,
      read: false,
    };
    setNotifications(prev => [item, ...prev]);
  };

  const markAsRead = (id: string) => setNotifications(prev => prev.map(n => n.id===id ? { ...n, read:true } : n));

  return (
    <Ctx.Provider value={{ notifications, createNotification, markAsRead }}>
      {children}
    </Ctx.Provider>
  );
}

export const useNotifications = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('useNotifications must be used within NotificationProvider');
  return v;
};
