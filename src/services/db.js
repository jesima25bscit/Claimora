export const DB_NAME = "claimora_db";
export const DB_VERSION = 1;

const STORES = {
  users: { keyPath: "email" },
  userState: { keyPath: "key" },
  meta: { keyPath: "key" },
};

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is not available in this environment."));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const [name, opts] of Object.entries(STORES)) {
        if (!db.objectStoreNames.contains(name)) {
          db.createObjectStore(name, opts);
        }
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Failed to open database."));
  });
}

async function withStore(storeName, mode, fn) {
  const db = await openDB();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      const store = tx.objectStore(storeName);
      let result;
      try {
        result = fn(store, tx);
      } catch (err) {
        reject(err);
        return;
      }
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error || new Error("Database transaction failed."));
      tx.onabort = () => reject(tx.error || new Error("Database transaction aborted."));
    });
  } finally {
    db.close();
  }
}

export async function dbGet(storeName, key) {
  const db = await openDB();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error || new Error("Database read failed."));
    });
  } finally {
    db.close();
  }
}

export async function dbPut(storeName, value) {
  const db = await openDB();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const req = store.put(value);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("Database write failed."));
    });
  } finally {
    db.close();
  }
}

export async function dbDelete(storeName, key) {
  const db = await openDB();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error || new Error("Database delete failed."));
    });
  } finally {
    db.close();
  }
}

export async function dbGetAll(storeName) {
  const db = await openDB();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error || new Error("Database read failed."));
    });
  } finally {
    db.close();
  }
}

export async function dbClear(storeName) {
  const db = await openDB();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const req = store.clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error || new Error("Database clear failed."));
    });
  } finally {
    db.close();
  }
}

const USERS_KEY = "claimora_users_v1";
const SESSION_KEY = "claimora_session_v1";
const DATA_PREFIX = "claimora_user_state_v2_";
const LEGACY_GUEST_KEY = "claimora_user_state_v1";
const MIGRATION_FLAG = "claimora_db_migrated_v1";

export async function migrateFromLocalStorage() {
  if (typeof localStorage === "undefined") return;
  try {
    if (localStorage.getItem(MIGRATION_FLAG) === "1") return;
  } catch {
    // continue and attempt migration
  }

  try {
    const rawUsers = localStorage.getItem(USERS_KEY);
    const users = rawUsers ? JSON.parse(rawUsers) : [];
    if (Array.isArray(users)) {
      for (const user of users) {
        if (user && user.email) {
          await dbPut("users", { ...user, email: String(user.email).toLowerCase() });
        }
      }
    }

    const rawSession = localStorage.getItem(SESSION_KEY);
    if (rawSession) {
      const session = JSON.parse(rawSession);
      if (session && typeof session === "object") {
        await dbPut("meta", { key: "session", value: session });
      }
    }

    // migrate per-user states
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.startsWith(DATA_PREFIX)) {
        const raw = localStorage.getItem(k);
        if (!raw) continue;
        try {
          const state = JSON.parse(raw);
          const dataKey = k.slice(DATA_PREFIX.length); // email or 'guest'
          await dbPut("userState", { key: dataKey, state });
        } catch {
          // skip malformed entry
        }
      }
    }

    // legacy guest state
    const legacyGuest = localStorage.getItem(LEGACY_GUEST_KEY);
    if (legacyGuest) {
      try {
        const state = JSON.parse(legacyGuest);
        const existing = await dbGet("userState", "guest");
        if (!existing) {
          await dbPut("userState", { key: "guest", state });
        }
      } catch {
        // ignore
      }
    }

    localStorage.setItem(MIGRATION_FLAG, "1");
  } catch {
    // Migration is best-effort; app can continue with DB defaults.
  }
}
