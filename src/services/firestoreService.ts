import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreErrorHandler';
import { BLUEPRINT_LIMITS, sanitizeText } from '../lib/validators';
import type {
  AwarenessArticle,
  CommunityInitiative,
  EnergyLogRecord,
  SolarEstimateRecord,
  UserPrivateInfo,
  UserProfile,
} from '../types/domain';

export const userService = {
  async ensureUserProvisioned(user: User): Promise<UserProfile> {
    const userRef = doc(db, 'users', user.uid);
    const privateRef = doc(db, 'users', user.uid, 'private', 'profile');

    try {
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        return snap.data() as UserProfile;
      }

      const displayName = sanitizeText(
        user.displayName || user.email?.split('@')[0] || 'Community Member',
        BLUEPRINT_LIMITS.displayNameMax
      );

      const newProfile: Record<string, unknown> = {
        uid: user.uid,
        displayName,
        role: 'member',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (user.photoURL) {
        newProfile.photoURL = user.photoURL.slice(0, 512);
      }

      await setDoc(userRef, newProfile);

      if (user.email) {
        const privatePayload: UserPrivateInfo = {
          uid: user.uid,
          email: user.email.slice(0, 160),
          updatedAt: serverTimestamp(),
        };
        await setDoc(privateRef, privatePayload);
      }

      return {
        uid: user.uid,
        displayName,
        photoURL: user.photoURL ?? undefined,
        role: 'member',
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
    }
  },

  async checkIsAdmin(uid: string): Promise<boolean> {
    const adminRef = doc(db, 'admins', uid);
    try {
      const snap = await getDoc(adminRef);
      return snap.exists();
    } catch {
      return false;
    }
  },
};

export const solarEstimateService = {
  async listForUser(userId: string): Promise<SolarEstimateRecord[]> {
    const path = 'solarEstimates';
    try {
      const q = query(
        collection(db, path),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
        limit(20)
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<SolarEstimateRecord, 'id'>),
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  async create(
    userId: string,
    payload: Omit<SolarEstimateRecord, 'id' | 'userId' | 'createdAt'>
  ): Promise<string> {
    const path = 'solarEstimates';
    try {
      const docRef = await addDoc(collection(db, path), {
        userId,
        label: sanitizeText(payload.label, BLUEPRINT_LIMITS.solarLabelMax),
        stateCode: sanitizeText(payload.stateCode, 16),
        roofAreaSqFt: Number(payload.roofAreaSqFt),
        monthlyBillInr: Number(payload.monthlyBillInr),
        estimatedSystemKw: Number(payload.estimatedSystemKw),
        estimatedAnnualKwh: Number(payload.estimatedAnnualKwh),
        assumptionVersion: sanitizeText(payload.assumptionVersion, 32),
        createdAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  async remove(estimateId: string): Promise<void> {
    const path = `solarEstimates/${estimateId}`;
    try {
      await deleteDoc(doc(db, 'solarEstimates', estimateId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  },
};

export const energyLogService = {
  async listForUser(userId: string): Promise<EnergyLogRecord[]> {
    const path = 'energyLogs';
    try {
      const q = query(
        collection(db, path),
        where('userId', '==', userId),
        orderBy('billingMonth', 'desc'),
        limit(24)
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<EnergyLogRecord, 'id'>),
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },
};

export const initiativeService = {
  async listPublic(): Promise<CommunityInitiative[]> {
    const path = 'initiatives';
    try {
      const q = query(collection(db, path), limit(24));
      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<CommunityInitiative, 'id'>),
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  async joinInitiative(
    initiativeId: string,
    userId: string,
    displayName: string
  ): Promise<void> {
    const path = `initiatives/${initiativeId}/participants/${userId}`;
    try {
      await setDoc(doc(db, 'initiatives', initiativeId, 'participants', userId), {
        userId,
        initiativeId,
        displayName: sanitizeText(displayName, BLUEPRINT_LIMITS.displayNameMax),
        joinedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },
};

export const awarenessService = {
  async listPublished(): Promise<AwarenessArticle[]> {
    const path = 'awarenessArticles';
    try {
      const q = query(
        collection(db, path),
        where('published', '==', true),
        limit(24)
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<AwarenessArticle, 'id'>),
      })) as AwarenessArticle[];
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },
};
