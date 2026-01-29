import { db } from "./config";
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where,
  orderBy,
  serverTimestamp 
} from "firebase/firestore";

const COLLECTION_NAME = "places";

export const addPlace = async (data) => {
  return await addDoc(collection(db, COLLECTION_NAME), {
    ...data,
    createdAt: serverTimestamp()
  });
};

export const updatePlace = async (id, data) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  return await updateDoc(docRef, data);
};

export const deletePlace = async (id) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  return await deleteDoc(docRef);
};

export const getPlaces = async () => {
  const q = query(collection(db, COLLECTION_NAME), orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const searchPlaces = async (searchTerm) => {
  // Simple search by title (Note: Firestore prefix search is limited)
  const q = query(
    collection(db, COLLECTION_NAME), 
    where("title", ">=", searchTerm),
    where("title", "<=", searchTerm + "\uf8ff")
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
