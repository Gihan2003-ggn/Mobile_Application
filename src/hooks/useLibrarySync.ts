import { collection, onSnapshot } from 'firebase/firestore';
import { useEffect } from 'react';
import { db } from '../config/firebaseConfig';
import { setFavorites, setLists, setWatched, useAppDispatch } from '../context/store';

export function useLibrarySync(uid?: string) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (!uid) {
      dispatch(setFavorites([]));
      dispatch(setWatched([]));
      dispatch(setLists([]));
      return;
    }
    const watch = (name: string, set: (d: any[]) => void) =>
      onSnapshot(collection(db, 'users', uid, name), (snap) => set(snap.docs.map((d) => ({ ...d.data(), id: d.id }))), console.warn);
    const a = watch('favorites', (d) => dispatch(setFavorites(d)));
    const b = watch('watched', (d) => dispatch(setWatched(d)));
    const l = watch('lists', (d) => dispatch(setLists(d)));
    return () => { a(); b(); l(); };
  }, [uid, dispatch]);
}
