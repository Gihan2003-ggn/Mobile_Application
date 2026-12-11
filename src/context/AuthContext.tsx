import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { auth } from '../config/firebaseConfig';
import { User } from '../DTO/userDTO';

const toUser = (u: FirebaseUser): User => ({ uid: u.uid, name: u.displayName ?? '', email: u.email ?? '' });
const Ctx = createContext({ user: null as User | null, ready: false, refresh: () => {} });
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({ user: null as User | null, ready: false });
  useEffect(() => onAuthStateChanged(auth, (u) => setState({ user: u ? toUser(u) : null, ready: true })), []);
  const value = useMemo(() => ({
    ...state,
    refresh: () => { if (auth.currentUser) setState({ user: toUser(auth.currentUser), ready: true }); },
  }), [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
