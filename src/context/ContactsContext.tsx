import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Contact = { id:string; name:string; phone?:string; favorite?:boolean; note?:string; createdAt:number };

type Ctx = {
  contacts: Contact[];
  add: (c: Omit<Contact,'id'|'createdAt'>) => Promise<void>;
  update: (id:string, patch: Partial<Contact>) => Promise<void>;
  remove: (id:string) => Promise<void>;
  toggleFav: (id:string)=>Promise<void>;
};

const KEY = 'contacts_v1';
const Ctx = createContext<Ctx|undefined>(undefined);

export function ContactsProvider({ children }: { children: React.ReactNode }) {
  const [contacts, setContacts] = useState<Contact[]>([]);

  useEffect(()=>{ (async()=>{
    try {
      const raw = await AsyncStorage.getItem(KEY);
      if (raw) setContacts(JSON.parse(raw));
      else {
        const seed: Contact[] = [{ id:'seed1', name:'John Doe', phone:'+355', favorite:true, note:'', createdAt:Date.now() }];
        setContacts(seed); await AsyncStorage.setItem(KEY, JSON.stringify(seed));
      }
    } catch {}
  })(); },[]);

  useEffect(()=>{ AsyncStorage.setItem(KEY, JSON.stringify(contacts)).catch(()=>{}); },[contacts]);

  const add: Ctx['add'] = async (c) => setContacts(p => [{ id: Date.now().toString(), createdAt: Date.now(), ...c }, ...p]);
  const update: Ctx['update'] = async (id, patch) => setContacts(p => p.map(x => x.id===id ? { ...x, ...patch } : x));
  const remove: Ctx['remove'] = async (id) => setContacts(p => p.filter(x => x.id!==id));
  const toggleFav = async (id)=> setContacts(p=>p.map(x=>x.id===id?{...x,favorite:!x.favorite}:x));

  const value = useMemo(()=>({ contacts, add, update, remove, toggleFav }),[contacts]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useContacts = ()=>{
  const v = useContext(Ctx);
  if(!v) throw new Error('useContacts must be used within ContactsProvider');
  return v;
};
