import {
  collection,
  getDocs,
  doc,
  deleteDoc,
  addDoc,
} from "firebase/firestore";
import { db } from "../firestore/config";

const couponRef = collection(db, "coupons");

export const readCoupons = async () => {
  const res = await getDocs(couponRef);
  return res.docs.map((d) => ({ ...d.data(), id: d.id }));
};

export const createCoupon = async (coupon) => {
  const docRef = await addDoc(couponRef, coupon);
  return { ...coupon, id: docRef.id };
};

export const deleteCoupon = async (id) => {
  await deleteDoc(doc(db, "coupons", id));
};
