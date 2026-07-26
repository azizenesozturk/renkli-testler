import { db } from './firebaseConfig';
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  deleteDoc,
  doc,
} from 'firebase/firestore';

// Yeni bir test şablonunu kaydeder (konu + sorular + profiller)
export async function saveTestTemplate(topic, testData) {
  const docRef = await addDoc(collection(db, 'testTemplates'), {
    topic,
    profiles: testData.profiles,
    questions: testData.questions,
    createdAt: new Date().toISOString(),
  });
  return docRef.id;
}

// Kullanıcının çözdüğü bir testin sonucunu kaydeder (geçmiş için)
export async function saveTestResult(topic, winnerLabel, percentage, comment) {
  await addDoc(collection(db, 'testResults'), {
    topic,
    winnerLabel,
    percentage,
    comment,
    createdAt: new Date().toISOString(),
  });
}

// Kullanıcının geçmiş test sonuçlarını getirir (en yeniden eskiye)
export async function getTestHistory(limitCount = 10) {
  const q = query(
    collection(db, 'testResults'),
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }));
}

// Geçmişten bir testi siler
export async function deleteTestResult(resultId) {
  await deleteDoc(doc(db, 'testResults', resultId));
}