import {
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firestore/config";

const productRef = collection(db, "cards");

export const readProduct = async (id) => {
  const docRef = doc(db, "cards", id);
  const res = await getDoc(docRef);
  return res.exists() ? { ...res.data(), id: res.id } : null;
};

export const readProducts = async () => {
  const res = await getDocs(productRef);
  return res.docs.map((d) => ({ ...d.data(), id: d.id }));
};

export const readDiscountedProducts = async () => {
  const q = query(productRef, where("discount", "==", true));
  const res = await getDocs(q);
  return res.docs.map((d) => ({ ...d.data(), id: d.id }));
};

export const createProduct = async (product) => {
  const { id, ...productData } = product;
  if (!id?.trim()) throw new Error("El ID es obligatorio");

  const idClean = id.trim();
  const docRef = doc(db, "cards", idClean);
  const existingId = await getDoc(docRef);
  if (existingId.exists()) return null;

  await setDoc(docRef, productData);
  return { ...productData, id: idClean };
};

export const updateProduct = async (id, product) => {
  const { id: _omit, ...productData } = product;
  await updateDoc(doc(db, "cards", id), productData);
  return { ...productData, id };
};

export const deleteProduct = async (id) => {
  await deleteDoc(doc(db, "cards", id));
};
