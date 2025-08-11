import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Colors = {
  background:string; card:string; text:string; subtle:string; primary:string; border:string; tabBar:string;
  success:string; danger:string; warning:string;
};
type ThemeValue = { mode:'light'|'dark'; colors: Colors; toggleTheme: ()=>void; };

const light: Colors = {
  background:'#F6F7FB', card:'#FFFFFF', text:'#111827', subtle:'#6B7280', primary:'#7C3AED', border:'#E5E7EB',
  tabBar:'rgba(15,16,28,0.92)', success:'#22c55e', danger:'#ef4444', warning:'#f59e0b'
};
const dark: Colors = {
  background:'#0A0F1E', card:'#141826', text:'#FFFFFF', subtle:'#9AA0AF', primary:'#7C3AED', border:'rgba(255,255,255,0.12)',
  tabBar:'rgba(15,16,28,0.92)', success:'#22c55e', danger:'#ef4444', warning:'#f59e0b'
};

const Ctx = createContext<ThemeValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }){
  const [mode, setMode] = useState<'light'|'dark'>('light');

  useEffect(()=>{ (async()=>{ const saved = await AsyncStorage.getItem('theme'); if(saved==='dark'||saved==='light') setMode(saved); })(); },[]);
  useEffect(()=>{ AsyncStorage.setItem('theme', mode).catch(()=>{}); },[mode]);

  const value: ThemeValue = {
    mode,
    colors: mode==='dark' ? dark : light,
    toggleTheme: ()=> setMode(m=> (m==='light'?'dark':'light')),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useTheme = ()=>{
  const v = useContext(Ctx);
  if(!v) throw new Error('useTheme must be used within ThemeProvider');
  return v;
};
