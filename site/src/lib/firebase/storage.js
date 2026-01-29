import { storage } from "./config";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

export const uploadImage = async (file) => {
  const storageRef = ref(storage, `places/${Date.now()}_${file.name}`);
  const snapshot = await uploadBytes(storageRef, file);
  return await getDownloadURL(snapshot.ref);
};

export const deleteImage = async (imageUrl) => {
  const storageRef = ref(storage, imageUrl);
  return await deleteObject(storageRef);
};
