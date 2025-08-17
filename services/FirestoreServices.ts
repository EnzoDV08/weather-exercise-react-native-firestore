import {
  addDoc, collection, doc, getDocs, onSnapshot, orderBy, query, setDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { DayDoc, DayWithId, ReadingDoc, ReadingWithId } from "../types";

const daysCol = collection(db, "days");
const dayDoc = (id: string) => doc(daysCol, id);
const readingsCol = (dayId: string) => collection(dayDoc(dayId), "readings");

// Get all days (one-time)
export async function getAllDays(): Promise<DayWithId[]> {
  const snap = await getDocs(daysCol);
  return snap.docs.map(d => ({ id: d.id, ...(d.data() as DayDoc) }));
}

// Create a day with a specific id (e.g. "1234")
export async function createDay(id: string, data: DayDoc) {
  await setDoc(dayDoc(id), data);
}

// Add a reading under a specific day
export async function addReading(dayId: string, data: ReadingDoc) {
  await addDoc(readingsCol(dayId), { ...data, createdAt: Date.now() });
}

// Realtime listener for a day's readings (newest first)
export function listenToReadings(dayId: string, cb: (items: ReadingWithId[]) => void) {
  const q = query(readingsCol(dayId), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snap) => {
    cb(snap.docs.map(d => ({ id: d.id, ...(d.data() as ReadingDoc) })));
  });
}
