import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { DISTRICTS } from '../data/locations';
import { CategoryId, NewsArticle } from '../types/news';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'fivestarcabletvnetwork@gmail.com';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export type UserRole = 'admin' | 'reporter' | 'reader';

export async function signInWithGoogleAccount(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

export async function resolveUserRole(user: User | null): Promise<UserRole> {
  if (!user) return 'reader';
  if (user.emailVerified && user.email === BOOTSTRAPPED_ADMIN_EMAIL) {
    return 'admin';
  }
  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    if (adminSnap.exists()) return 'admin';
  } catch {
    // Non-admin or unverified check falls through safely
  }
  try {
    const repSnap = await getDoc(doc(db, 'reporters', user.uid));
    if (repSnap.exists() && repSnap.data().status === 'active') {
      return 'reporter';
    }
  } catch {
    // Reader role
  }
  return 'reader';
}

export interface FirestoreArticleRecord {
  id: string;
  districtId: string;
  talukaId: string;
  category: Exclude<CategoryId, 'all'>;
  status: 'draft' | 'published' | 'archived';
  isBreaking: boolean;
  titleGu: string;
  titleHi: string;
  titleEn: string;
  summaryGu: string;
  summaryHi: string;
  summaryEn: string;
  bodyGu: string;
  bodyHi: string;
  bodyEn: string;
  imageUrl: string;
  reporterName: string;
  authorId: string;
  viewsCount: number;
  createdAt?: Timestamp | null;
}

function getLocationLabels(districtId: string, talukaId: string) {
  const dist = DISTRICTS.find((d) => d.id === districtId) ?? DISTRICTS[1];
  const tal = dist.talukas.find((t) => t.id === talukaId) ?? dist.talukas[0];
  return {
    gu: `${dist.label.gu} • ${tal.label.gu}`,
    hi: `${dist.label.hi} • ${tal.label.hi}`,
    en: `${dist.label.en} • ${tal.label.en}`,
  };
}

export function mapRecordToNewsArticle(rec: FirestoreArticleRecord): NewsArticle {
  const loc = getLocationLabels(rec.districtId, rec.talukaId);
  return {
    id: rec.id,
    districtId: rec.districtId,
    talukaId: rec.talukaId,
    category: rec.category,
    isBreaking: rec.isBreaking,
    publishedMinutesAgo: 5,
    viewsCount: rec.viewsCount,
    viewsLabel: {
      gu: `${rec.viewsCount} વ્યૂ`,
      hi: `${rec.viewsCount} व्यूज`,
      en: `${rec.viewsCount} views`,
    },
    timeLabel: { gu: 'હમણાં જ', hi: 'अभी', en: 'Just now' },
    locationLabel: loc,
    badgeLabel: rec.isBreaking
      ? { gu: 'બ્રેકિંગ ન્યૂઝ', hi: 'ब्रेकिंग न्यूज़', en: 'BREAKING NEWS' }
      : undefined,
    title: { gu: rec.titleGu, hi: rec.titleHi, en: rec.titleEn },
    summary: { gu: rec.summaryGu, hi: rec.summaryHi, en: rec.summaryEn },
    body: {
      gu: rec.bodyGu.split('\n').filter(Boolean),
      hi: rec.bodyHi.split('\n').filter(Boolean),
      en: rec.bodyEn.split('\n').filter(Boolean),
    },
    reporter: {
      gu: rec.reporterName,
      hi: rec.reporterName,
      en: rec.reporterName,
    },
    readTime: { gu: '૨ મિનિટ વાંચન', hi: '2 मिनट पठन', en: '2 min read' },
    imageUrl: rec.imageUrl,
    imageAlt: { gu: rec.titleGu, hi: rec.titleHi, en: rec.titleEn },
  };
}

export async function fetchPublishedArticles(): Promise<FirestoreArticleRecord[]> {
  const path = 'articles';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<FirestoreArticleRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchDeskArticles(
  role: UserRole,
  uid: string
): Promise<FirestoreArticleRecord[]> {
  const path = 'articles';
  try {
    const q =
      role === 'admin'
        ? query(collection(db, path), orderBy('createdAt', 'desc'), limit(40))
        : query(collection(db, path), where('authorId', '==', uid), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<FirestoreArticleRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function publishOrDraftArticle(input: {
  districtId: string;
  talukaId: string;
  category: Exclude<CategoryId, 'all'>;
  status: 'draft' | 'published';
  isBreaking: boolean;
  titleGu: string;
  titleHi: string;
  titleEn: string;
  summaryGu: string;
  summaryHi: string;
  summaryEn: string;
  bodyGu: string;
  bodyHi: string;
  bodyEn: string;
  imageUrl: string;
  reporterName: string;
}): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const articleId = `art_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const path = `articles/${articleId}`;
  const clamp = (val: string, max: number) => val.trim().slice(0, max);

  try {
    await setDoc(doc(db, 'articles', articleId), {
      districtId: input.districtId.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 40),
      talukaId: input.talukaId.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 40),
      category: input.category,
      status: input.status,
      isBreaking: Boolean(input.isBreaking),
      titleGu: clamp(input.titleGu, 240),
      titleHi: clamp(input.titleHi, 240),
      titleEn: clamp(input.titleEn, 240),
      summaryGu: clamp(input.summaryGu, 600),
      summaryHi: clamp(input.summaryHi, 600),
      summaryEn: clamp(input.summaryEn, 600),
      bodyGu: clamp(input.bodyGu, 5000),
      bodyHi: clamp(input.bodyHi, 5000),
      bodyEn: clamp(input.bodyEn, 5000),
      imageUrl: clamp(input.imageUrl, 1000),
      reporterName: clamp(input.reporterName, 80),
      authorId: uid,
      viewsCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return articleId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateArticleStatus(
  articleId: string,
  status: 'draft' | 'published' | 'archived'
): Promise<void> {
  const path = `articles/${articleId}`;
  try {
    await updateDoc(doc(db, 'articles', articleId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteArticleById(articleId: string): Promise<void> {
  const path = `articles/${articleId}`;
  try {
    await deleteDoc(doc(db, 'articles', articleId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface ReporterRecord {
  uid: string;
  displayName: string;
  districtId: string;
  status: 'active' | 'suspended';
}

export async function fetchReporters(): Promise<ReporterRecord[]> {
  const path = 'reporters';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    return snap.docs.map((d) => d.data() as ReporterRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function registerReporterAccount(input: {
  uid: string;
  displayName: string;
  districtId: string;
}): Promise<void> {
  const cleanUid = input.uid.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const path = `reporters/${cleanUid}`;
  try {
    await setDoc(doc(db, 'reporters', cleanUid), {
      uid: cleanUid,
      displayName: input.displayName.trim().slice(0, 100),
      districtId: input.districtId.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 40),
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function toggleReporterStatus(
  uid: string,
  nextStatus: 'active' | 'suspended'
): Promise<void> {
  const path = `reporters/${uid}`;
  try {
    await updateDoc(doc(db, 'reporters', uid), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function syncUserBookmark(
  uid: string,
  articleId: string,
  save: boolean
): Promise<void> {
  const cleanId = articleId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const path = `users/${uid}/bookmarks/${cleanId}`;
  try {
    if (save) {
      await setDoc(doc(db, 'users', uid, 'bookmarks', cleanId), {
        articleId: cleanId,
        userId: uid,
        createdAt: serverTimestamp(),
      });
    } else {
      await deleteDoc(doc(db, 'users', uid, 'bookmarks', cleanId));
    }
  } catch (error) {
    handleFirestoreError(error, save ? OperationType.CREATE : OperationType.DELETE, path);
  }
}

export async function fetchUserBookmarks(uid: string): Promise<string[]> {
  const path = `users/${uid}/bookmarks`;
  try {
    const snap = await getDocs(
      query(collection(db, 'users', uid, 'bookmarks'), where('userId', '==', uid), limit(100))
    );
    return snap.docs.map((d) => d.id);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCitizenTipToFirestore(input: {
  senderName: string;
  districtId: string;
  headline: string;
  details: string;
}): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const tipId = `tip_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const path = `citizen_tips/${tipId}`;
  try {
    await setDoc(doc(db, 'citizen_tips', tipId), {
      authorId: uid,
      senderName: input.senderName.trim().slice(0, 80),
      districtId: input.districtId.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 40),
      headline: input.headline.trim().slice(0, 200),
      details: input.details.trim().slice(0, 2000),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return tipId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveAdInquiryToFirestore(input: {
  businessName: string;
  phone: string;
  districtId: string;
  message: string;
}): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const inquiryId = `ad_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const path = `ad_inquiries/${inquiryId}`;
  try {
    await setDoc(doc(db, 'ad_inquiries', inquiryId), {
      authorId: uid,
      businessName: input.businessName.trim().slice(0, 120),
      phone: input.phone.trim().slice(0, 20),
      districtId: input.districtId.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 40),
      message: input.message.trim().slice(0, 1000),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return inquiryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
