import {
  collection,
  getDocs,
  doc,
  deleteDoc,
  addDoc,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firestore/config";

const couponRef = collection(db, "coupons");

export const readCoupons = async () => {
  const res = await getDocs(couponRef);
  return res.docs.map((d) => ({ ...d.data(), id: d.id }));
};

export const readCouponByCode = async (code) => {
  const q = query(couponRef, where("code", "==", code));
  const res = await getDocs(q);
  return res.empty ? null : { ...res.docs[0].data(), id: res.docs[0].id };
};

export const createCoupon = async (coupon) => {
  const docRef = await addDoc(couponRef, coupon);
  return { ...coupon, id: docRef.id };
};

export const deleteCoupon = async (id) => {
  await deleteDoc(doc(db, "coupons", id));
};
