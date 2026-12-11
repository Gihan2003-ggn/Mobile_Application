import { addDoc, collection, deleteDoc, doc, DocumentData, updateDoc, UpdateData } from 'firebase/firestore';
import { safe } from '../components/dialog';
import { auth, db } from '../config/firebaseConfig';

const path = () => `users/${auth.currentUser!.uid}/lists`;

export const createList = (name: string) =>
  safe(addDoc(collection(db, path()), { name, movies: [] }));

export const updateList = (id: string, data: UpdateData<DocumentData>) =>
  safe(updateDoc(doc(db, path(), id), data));

export const deleteList = (id: string) =>
  safe(deleteDoc(doc(db, path(), id)));
