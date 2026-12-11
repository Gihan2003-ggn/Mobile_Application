import { deleteDoc, doc, setDoc, DocumentData } from 'firebase/firestore';
import { safe } from '../components/dialog';
import { auth, db } from '../config/firebaseConfig';
import { Movie } from '../DTO/movieDTO';

const toggle = (name: 'favorites' | 'watched') => (m: Movie, saved: boolean) => {
  const ref = doc(db, `users/${auth.currentUser!.uid}/${name}`, m.id);
  safe(saved ? deleteDoc(ref) : setDoc<DocumentData, DocumentData>(ref, m));
};

export const toggleFavorite = toggle('favorites');
export const toggleWatched = toggle('watched');
