import React, { createContext, useContext, useState } from 'react';

type PulseLevel = 0|1|2; // 0=low,1=med,2=high
type Ctx = { level: PulseLevel; setLevel: (l:PulseLevel)=>void };
const Ctx = createContext<Ctx | undefined>(undefined);

export function PulseProvider({ children }: { children: React.ReactNode }) {
  const [level, setLevel] = useState<PulseLevel>(0);
  return <Ctx.Provider value={{ level, setLevel }}>{children}</Ctx.Provider>;
}
export const usePulse = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('usePulse must be used within PulseProvider');
  return v;
};
