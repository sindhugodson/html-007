import { UserProfile, Project, ProgressUpdate, Notification } from "@/constants";
import { db, auth } from "@/firebase";
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  addDoc, 
  deleteDoc,
  serverTimestamp,
  Timestamp
} from "firebase/firestore";

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const convertDoc = (doc: any) => {
  const data = doc.data();
  // Convert Timestamps to ISO strings
  Object.keys(data).forEach(key => {
    if (data[key] instanceof Timestamp) {
      data[key] = data[key].toDate().toISOString();
    }
  });
  return { id: doc.id, ...data };
};

export const api = {
  // Users
  getUser: async (uid: string): Promise<UserProfile> => {
    const path = `users/${uid}`;
    try {
      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) throw new Error("User not found");
      return convertDoc(docSnap) as UserProfile;
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, path);
      throw err;
    }
  },
  createUser: async (user: Partial<UserProfile>): Promise<UserProfile> => {
    const path = `users/${user.uid}`;
    try {
      const docRef = doc(db, "users", user.uid!);
      const data = {
        ...user,
        createdAt: serverTimestamp(),
      };
      await setDoc(docRef, data);
      const snap = await getDoc(docRef);
      return convertDoc(snap) as UserProfile;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
      throw err;
    }
  },
  updateUser: async (uid: string, data: Partial<UserProfile>): Promise<UserProfile> => {
    const path = `users/${uid}`;
    try {
      const docRef = doc(db, "users", uid);
      await updateDoc(docRef, data as any);
      const snap = await getDoc(docRef);
      return convertDoc(snap) as UserProfile;
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
      throw err;
    }
  },

  // Projects
  getProjects: async (params?: { ownerId?: string; supporterId?: string; sdg?: number }): Promise<Project[]> => {
    const path = "projects";
    try {
      let q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
      
      // If we're not filtering by owner or supporter, we must filter by visibility
      // to comply with security rules that restrict reading private projects.
      if (params?.ownerId) {
        q = query(q, where("ownerId", "==", params.ownerId));
      } else if (params?.supporterId) {
        q = query(q, where("supporters", "array-contains", params.supporterId));
      } else {
        q = query(q, where("visibility", "==", "public"));
      }
      
      if (params?.sdg) {
        q = query(q, where("sdgGoals", "array-contains", params.sdg));
      }
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(convertDoc) as Project[];
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
      throw err;
    }
  },
  getProject: async (id: string): Promise<Project> => {
    const path = `projects/${id}`;
    try {
      const docRef = doc(db, "projects", id);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) throw new Error("Project not found");
      return convertDoc(docSnap) as Project;
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, path);
      throw err;
    }
  },
  createProject: async (project: Partial<Project>): Promise<Project> => {
    const path = "projects";
    try {
      const data = {
        ...project,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      const docRef = await addDoc(collection(db, "projects"), data);
      const snap = await getDoc(docRef);
      return convertDoc(snap) as Project;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
      throw err;
    }
  },
  updateProject: async (id: string, data: Partial<Project>): Promise<Project> => {
    const path = `projects/${id}`;
    try {
      const docRef = doc(db, "projects", id);
      const updateData = {
        ...data,
        updatedAt: serverTimestamp(),
      };
      await updateDoc(docRef, updateData as any);
      const snap = await getDoc(docRef);
      return convertDoc(snap) as Project;
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
      throw err;
    }
  },

  // Updates
  getUpdates: async (projectId: string): Promise<ProgressUpdate[]> => {
    const path = `projects/${projectId}/updates`;
    try {
      const q = query(
        collection(db, "updates"), 
        where("projectId", "==", projectId),
        orderBy("timestamp", "desc")
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(convertDoc) as ProgressUpdate[];
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
      throw err;
    }
  },
  createUpdate: async (projectId: string, update: Partial<ProgressUpdate>): Promise<ProgressUpdate> => {
    const path = "updates";
    try {
      const data = {
        ...update,
        projectId,
        timestamp: serverTimestamp(),
      };
      const docRef = await addDoc(collection(db, "updates"), data);
      const snap = await getDoc(docRef);
      return convertDoc(snap) as ProgressUpdate;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
      throw err;
    }
  },

  // Notifications
  getNotifications: async (userId: string): Promise<Notification[]> => {
    const path = "notifications";
    try {
      const q = query(
        collection(db, "notifications"), 
        where("userId", "==", userId),
        orderBy("timestamp", "desc")
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(convertDoc) as Notification[];
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
      throw err;
    }
  },
  updateNotification: async (id: string, data: Partial<Notification>): Promise<Notification> => {
    const path = `notifications/${id}`;
    try {
      const docRef = doc(db, "notifications", id);
      await updateDoc(docRef, data as any);
      const snap = await getDoc(docRef);
      return convertDoc(snap) as Notification;
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
      throw err;
    }
  },
  deleteNotification: async (id: string): Promise<void> => {
    const path = `notifications/${id}`;
    try {
      const docRef = doc(db, "notifications", id);
      await deleteDoc(docRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
      throw err;
    }
  },
};
