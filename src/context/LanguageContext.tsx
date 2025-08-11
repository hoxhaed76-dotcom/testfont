import React, { createContext, useContext, useMemo, useState } from 'react';
type Lang = 'en' | 'fr' | 'al';
const dict: Record<Lang, Record<string,string>> = {
  en:{ shareMood:'Share Mood', darkMode:'Dark Mode' },
  fr:{ shareMood:'Partager l’humeur', darkMode:'Mode sombre' },
  al:{ shareMood:'Ndaj humorin', darkMode:'Modaliteti i errët' },
};
const Ctx = createContext<{lang:Lang; setLang:(l:Lang)=>void; t:(k:string)=>string} | null>(null);
export function LanguageProvider({children}:{children:React.ReactNode}){
  const [lang,setLang]=useState<Lang>('en');
  const t=(k:string)=>dict[lang][k] ?? k;
  const v=useMemo(()=>({lang,setLang,t}),[lang]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export function useLang(){ const c=useContext(Ctx); if(!c) throw new Error('useLang outside provider'); return c; }
