import { getDocs, collection } from "firebase/firestore";
import { db } from "../firestore/config";

const employeeRef = collection(db, "employees");

export const readEmployees = async () => {
  const res = await getDocs(employeeRef);
  return res.docs.map((d) => ({ ...d.data(), id: d.id }));
};
