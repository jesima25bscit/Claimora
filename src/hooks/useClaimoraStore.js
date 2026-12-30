import { useState, useEffect, useCallback, useRef } from "react";
import { APP_UPDATE_NOTIFICATIONS, INITIAL_NOTIFICATIONS } from "../data/legalData";
import {
  buildSavedInfoNotification,
  buildSavedDraftNotification,
} from "../utils/notificationLogic";
import {
  normalizeEmail,
  sanitizeText,
  clampText,
  validateRegistration,
  validateLogin,
  createPasswordRecord,
  verifyPassword,
} from "../utils/authUtils";
import {
  dbGet,
  dbPut,
  dbGetAll,
  migrateFromLocalStorage,
} from "../services/db";

const SESSION_META_KEY = "session";

const DEFAULT_DRAFT = {
  complainantName: "",
  sellerName: "",
  category: "Consumer Complaints",
  subject: "",
  orderRef: "",
  purchaseDate: "",
  amount: "",
  issueSummary: "",
  remedySought: "Full refund to original payment method within 14 days",
};

const DEFAULT_STATE = {
  theme: "light",
  savedItems: [],
  savedDrafts: [],
  learnedIds: [],
  completedSteps: [],
  prepChecks: [],
  history: [],
  notifications: [...APP_UPDATE_NOTIFICATIONS, ...INITIAL_NOTIFICATIONS],
  seenAppUpdates: APP_UPDATE_NOTIFICATIONS.map((n) => n.id),
  complaintDraft: DEFAULT_DRAFT,
};

function getDataKey(session) {
  if (session?.email && !session.isGuest) {
    return normalizeEmail(session.email);
  }
  return "guest";
}

function normalizeState(parsed) {
  const base = parsed && typeof parsed === "object" ? parsed : {};
  const existingNotifications = Array.isArray(base.notifications)
    ? base.notifications
    : DEFAULT_STATE.notifications;
  const seenAppUpdates = Array.isArray(base.seenAppUpdates)
    ? base.seenAppUpdates
    : [];
  const freshUpdates = APP_UPDATE_NOTIFICATIONS.filter(
    (u) =>
      !seenAppUpdates.includes(u.id) &&
      !existingNotifications.some((n) => n?.id === u.id)
  );
  return {
    ...DEFAULT_STATE,
    ...base,
    savedItems: Array.isArray(base.savedItems) ? base.savedItems : [],
    savedDrafts: Array.isArray(base.savedDrafts) ? base.savedDrafts : [],
    learnedIds: Array.isArray(base.learnedIds) ? base.learnedIds : [],
    completedSteps: Array.isArray(base.completedSteps) ? base.completedSteps : [],
    prepChecks: Array.isArray(base.prepChecks) ? base.prepChecks : [],
    history: Array.isArray(base.history) ? base.history : [],
    seenAppUpdates: [
      ...new Set([...seenAppUpdates, ...APP_UPDATE_NOTIFICATIONS.map((n) => n.id)]),
    ],
    notifications: [...freshUpdates, ...existingNotifications].slice(0, 40),
    complaintDraft:
      base.complaintDraft && typeof base.complaintDraft === "object"
        ? { ...DEFAULT_DRAFT, ...base.complaintDraft }
        : DEFAULT_DRAFT,
  };
}

async function loadSessionFromDB() {
  const rec = await dbGet("meta", SESSION_META_KEY);
  return rec?.value || null;
}

async function loadUserStateFromDB(session) {
  const key = getDataKey(session);
  const rec = await dbGet("userState", key);
  if (rec?.state) return normalizeState(rec.state);
  return normalizeState(DEFAULT_STATE);
}

async function saveSessionToDB(session) {
  if (session) {
    await dbPut("meta", { key: SESSION_META_KEY, value: session });
  } else {
    await dbPut("meta", { key: SESSION_META_KEY, value: null });
  }
}

async function saveUserStateToDB(session, state) {
  const key = getDataKey(session);
  await dbPut("userState", {
    key,
    state,
    updatedAt: new Date().toISOString(),
    owner: session?.email ? normalizeEmail(session.email) : "guest",
  });
}

async function getAllUsers() {
  const users = await dbGetAll("users");
  return Array.isArray(users) ? users : [];
}

export function useClaimoraStore() {
  const [session, setSession] = useState(null);
  const [state, setState] = useState(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const hydratedRef = useRef(false);
  const sessionRef = useRef(null);
  const skipNextStateSaveRef = useRef(false);

  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  // Initial hydration from IndexedDB (with migration from localStorage)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await migrateFromLocalStorage();
        const loadedSession = await loadSessionFromDB();
        const loadedState = await loadUserStateFromDB(loadedSession);
        if (cancelled) return;
        sessionRef.current = loadedSession;
        setSession(loadedSession);
        skipNextStateSaveRef.current = true;
        setState(loadedState);
        hydratedRef.current = true;
        setHydrated(true);
      } catch {
        // Fallback: keep in-memory defaults so app remains usable
        if (!cancelled) {
          hydratedRef.current = true;
          setHydrated(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist session changes after hydration
  useEffect(() => {
    if (!hydratedRef.current) return;
    saveSessionToDB(session).catch(() => {});
  }, [session]);

  // Persist state changes after hydration
  useEffect(() => {
    if (!hydratedRef.current) return;
    if (skipNextStateSaveRef.current) {
      skipNextStateSaveRef.current = false;
      return;
    }
    saveUserStateToDB(sessionRef.current, state).catch(() => {});
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme);
  }, [state.theme]);

  const registerUser = useCallback(async ({ name, email, password }) => {
    try {
      const err = validateRegistration({ name, email, password });
      if (err) return { ok: false, error: err };

      const cleanEmail = normalizeEmail(email);
      const cleanName = sanitizeText(name, 80);
      const users = await getAllUsers();
      if (users.some((u) => normalizeEmail(u.email) === cleanEmail)) {
        return {
          ok: false,
          error: "An account with this email already exists. Please sign in.",
        };
      }

      const passwordRecord = await createPasswordRecord(String(password || ""));
      const newUser = {
        id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        name: cleanName,
        email: cleanEmail,
        ...passwordRecord,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await dbPut("users", newUser);

      const nextSession = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        isGuest: false,
      };
      const nextState = normalizeState({
        ...DEFAULT_STATE,
        complaintDraft: {
          ...DEFAULT_DRAFT,
          complainantName: cleanName,
        },
        notifications: [
          {
            id: `notif-reg-${Date.now()}`,
            title: `Welcome to Claimora, ${cleanName}!`,
            message:
              "Your account is ready. Your drafts, bookmarks, and learning records are stored securely in your local database on this device.",
            type: "Account",
            read: false,
            timestamp: new Date().toISOString(),
          },
          ...DEFAULT_STATE.notifications,
        ],
      });

      sessionRef.current = nextSession;
      skipNextStateSaveRef.current = true;
      setSession(nextSession);
      setState(nextState);
      await saveSessionToDB(nextSession);
      await saveUserStateToDB(nextSession, nextState);
      return { ok: true, user: nextSession };
    } catch {
      return { ok: false, error: "Unable to create account right now. Please try again." };
    }
  }, []);

  const loginUser = useCallback(async ({ email, password }) => {
    try {
      const validation = validateLogin({ email, password });
      if (validation.error) return { ok: false, error: validation.error };
      const cleanEmail = validation.email;

      const users = await getAllUsers();
      const found = users.find((u) => normalizeEmail(u.email) === cleanEmail);
      const genericError = "Invalid email or password.";
      if (!found) {
        return { ok: false, error: genericError };
      }

      const verification = await verifyPassword(String(password || ""), found);
      if (!verification.ok) {
        return { ok: false, error: genericError };
      }

      // Transparent upgrade for legacy password hashes
      if (verification.needsUpgrade) {
        try {
          const upgraded = await createPasswordRecord(String(password || ""));
          await dbPut("users", { ...found, ...upgraded, updatedAt: new Date().toISOString() });
        } catch {
          // Non-blocking: login can still proceed
        }
      }

      const nextSession = {
        id: found.id,
        name: sanitizeText(found.name, 80) || "User",
        email: normalizeEmail(found.email),
        isGuest: false,
      };
      const loaded = await loadUserStateFromDB(nextSession);
      const nextState = normalizeState({
        ...loaded,
        history: [
          {
            id: `login-${Date.now()}`,
            title: `Signed in as ${nextSession.name}`,
            type: "Account",
            view: "dashboard",
            action: "Authenticated session",
            timestamp: new Date().toISOString(),
          },
          ...loaded.history,
        ].slice(0, 80),
      });

      sessionRef.current = nextSession;
      skipNextStateSaveRef.current = true;
      setSession(nextSession);
      setState(nextState);
      await saveSessionToDB(nextSession);
      await saveUserStateToDB(nextSession, nextState);
      return { ok: true, user: nextSession };
    } catch {
      return { ok: false, error: "Unable to sign in right now. Please try again." };
    }
  }, []);

  const continueAsGuest = useCallback(async () => {
    const guestSession = {
      id: "guest",
      name: "Guest User",
      email: "",
      isGuest: true,
    };
    try {
      const loaded = await loadUserStateFromDB(guestSession);
      sessionRef.current = guestSession;
      skipNextStateSaveRef.current = true;
      setSession(guestSession);
      setState(loaded);
      await saveSessionToDB(guestSession);
      await saveUserStateToDB(guestSession, loaded);
    } catch {
      sessionRef.current = guestSession;
      skipNextStateSaveRef.current = true;
      setSession(guestSession);
      setState(normalizeState(DEFAULT_STATE));
    }
  }, []);

  const logoutUser = useCallback(() => {
    sessionRef.current = null;
    skipNextStateSaveRef.current = true;
    setSession(null);
    setState(normalizeState(DEFAULT_STATE));
    saveSessionToDB(null).catch(() => {});
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  }, []);

  const recordHistory = useCallback((entry) => {
    setState((prev) => {
      const now = new Date().toISOString();
      const top = prev.history[0];
      if (
        top &&
        top.id === entry.id &&
        top.action === entry.action &&
        Date.now() - new Date(top.timestamp).getTime() < 4000
      ) {
        return prev;
      }
      const nextHistory = [{ ...entry, timestamp: now }, ...prev.history].slice(
        0,
        80
      );
      return { ...prev, history: nextHistory };
    });
  }, []);

  const pushNotification = useCallback((notif) => {
    setState((prev) => ({
      ...prev,
      notifications: [
        {
          id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          read: false,
          timestamp: new Date().toISOString(),
          ...notif,
        },
        ...prev.notifications,
      ].slice(0, 40),
    }));
  }, []);

  const markNotificationRead = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const clearNotifications = useCallback(() => {
    setState((prev) => ({ ...prev, notifications: [] }));
  }, []);

  const removeNotification = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== id),
    }));
  }, []);

  const isSaved = useCallback(
    (id) => state.savedItems.some((item) => item.id === id),
    [state.savedItems]
  );

  const toggleSaveItem = useCallback((item) => {
    const exists = state.savedItems.some((s) => s.id === item.id);
    const now = new Date().toISOString();
    setState((prev) => {
      const currentlySaved = prev.savedItems.some((s) => s.id === item.id);
      if (currentlySaved) {
        return {
          ...prev,
          savedItems: prev.savedItems.filter((s) => s.id !== item.id),
          history: [
            {
              id: item.id,
              title: item.title,
              type: item.type,
              view: item.view,
              action: "Removed bookmark",
              timestamp: now,
            },
            ...prev.history,
          ].slice(0, 80),
        };
      }
      return {
        ...prev,
        savedItems: [
          {
            id: item.id,
            type: item.type,
            title: item.title,
            summary: item.summary,
            view: item.view,
            savedAt: now,
            note: "",
          },
          ...prev.savedItems,
        ],
        history: [
          {
            id: item.id,
            title: item.title,
            type: item.type,
            view: item.view,
            action: "Saved for reference",
            timestamp: now,
          },
          ...prev.history,
        ].slice(0, 80),
        notifications: [
          buildSavedInfoNotification(item, now),
          ...prev.notifications,
        ].slice(0, 40),
      };
    });
    return !exists;
  }, [state.savedItems]);

  const updateSavedNote = useCallback((id, note) => {
    const safeNote = clampText(note, 500);
    setState((prev) => ({
      ...prev,
      savedItems: prev.savedItems.map((item) =>
        item.id === id ? { ...item, note: safeNote } : item
      ),
    }));
  }, []);

  const saveComplaintDraft = useCallback((draftInput) => {
    const safeCategory = sanitizeText(draftInput?.category || "Consumer Complaints", 60) || "Consumer Complaints";
    const cleanSubject =
      sanitizeText(draftInput?.subject || "", 140) || `${safeCategory} Complaint`;
    const draftEntry = {
      complainantName: sanitizeText(draftInput?.complainantName, 80),
      sellerName: sanitizeText(draftInput?.sellerName, 120),
      category: safeCategory,
      subject: cleanSubject,
      orderRef: sanitizeText(draftInput?.orderRef, 80),
      purchaseDate: sanitizeText(draftInput?.purchaseDate, 20),
      amount: sanitizeText(draftInput?.amount, 40),
      issueSummary: clampText(draftInput?.issueSummary, 2000).trim(),
      remedySought: clampText(draftInput?.remedySought, 300).trim(),
      id: `draft_${Date.now()}`,
      savedAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      savedDrafts: [draftEntry, ...prev.savedDrafts].slice(0, 100),
      history: [
        {
          id: draftEntry.id,
          title: cleanSubject,
          type: "Complaint Draft",
          view: "saved",
          action: "Saved complaint draft",
          timestamp: draftEntry.savedAt,
        },
        ...prev.history,
      ].slice(0, 80),
      notifications: [
        buildSavedDraftNotification(draftEntry, draftEntry.savedAt),
        ...prev.notifications,
      ].slice(0, 40),
    }));
    return draftEntry;
  }, []);

  const deleteComplaintDraft = useCallback((draftId) => {
    setState((prev) => ({
      ...prev,
      savedDrafts: prev.savedDrafts.filter((d) => d.id !== draftId),
    }));
  }, []);

  const loadDraftIntoForm = useCallback((draftObj) => {
    const merged = { ...DEFAULT_DRAFT, ...(draftObj && typeof draftObj === "object" ? draftObj : {}) };
    setState((prev) => ({
      ...prev,
      complaintDraft: {
        complainantName: sanitizeText(merged.complainantName, 80),
        sellerName: sanitizeText(merged.sellerName, 120),
        category: sanitizeText(merged.category, 60) || DEFAULT_DRAFT.category,
        subject: clampText(merged.subject, 140),
        orderRef: sanitizeText(merged.orderRef, 80),
        purchaseDate: sanitizeText(merged.purchaseDate, 20),
        amount: sanitizeText(merged.amount, 40),
        issueSummary: clampText(merged.issueSummary, 2000),
        remedySought: clampText(merged.remedySought, 300),
      },
    }));
  }, []);

  const isLearned = useCallback(
    (id) => state.learnedIds.includes(id),
    [state.learnedIds]
  );

  const toggleLearned = useCallback((item) => {
    setState((prev) => {
      const already = prev.learnedIds.includes(item.id);
      const nextLearned = already
        ? prev.learnedIds.filter((x) => x !== item.id)
        : [...prev.learnedIds, item.id];

      const nextHistory = [
        {
          id: item.id,
          title: item.title,
          type: item.type,
          view: item.view,
          action: already ? "Unmarked as learned" : "Completed learning topic",
          timestamp: new Date().toISOString(),
        },
        ...prev.history,
      ].slice(0, 80);

      return {
        ...prev,
        learnedIds: nextLearned,
        history: nextHistory,
      };
    });
  }, []);

  const toggleStepCompleted = useCallback((step) => {
    setState((prev) => {
      const already = prev.completedSteps.includes(step.id);
      const nextSteps = already
        ? prev.completedSteps.filter((x) => x !== step.id)
        : [...prev.completedSteps, step.id];
      return {
        ...prev,
        completedSteps: nextSteps,
        history: [
          {
            id: step.id,
            title: `Step ${step.number}: ${step.title}`,
            type: "Complaint Guidance",
            view: "guidance",
            action: already ? "Reopened step" : "Completed guidance step",
            timestamp: new Date().toISOString(),
          },
          ...prev.history,
        ].slice(0, 80),
      };
    });
  }, []);

  const togglePrepCheck = useCallback((checkKey, label) => {
    setState((prev) => {
      const already = prev.prepChecks.includes(checkKey);
      const nextChecks = already
        ? prev.prepChecks.filter((x) => x !== checkKey)
        : [...prev.prepChecks, checkKey];
      return {
        ...prev,
        prepChecks: nextChecks,
        history: [
          {
            id: checkKey,
            title: label,
            type: "Complaint Preparation",
            view: "guidance",
            action: already ? "Unchecked document" : "Verified required document",
            timestamp: new Date().toISOString(),
          },
          ...prev.history,
        ].slice(0, 80),
      };
    });
  }, []);

  const clearHistory = useCallback(() => {
    setState((prev) => ({ ...prev, history: [] }));
  }, []);

  const updateComplaintDraft = useCallback((nextDraft) => {
    setState((prev) => {
      const raw = typeof nextDraft === "function" ? nextDraft(prev.complaintDraft) : nextDraft;
      const merged = { ...DEFAULT_DRAFT, ...(raw && typeof raw === "object" ? raw : {}) };
      return {
        ...prev,
        complaintDraft: {
          complainantName: sanitizeText(merged.complainantName, 80),
          sellerName: sanitizeText(merged.sellerName, 120),
          category: sanitizeText(merged.category, 60) || DEFAULT_DRAFT.category,
          subject: clampText(merged.subject, 140),
          orderRef: sanitizeText(merged.orderRef, 80),
          purchaseDate: sanitizeText(merged.purchaseDate, 20),
          amount: sanitizeText(merged.amount, 40),
          issueSummary: clampText(merged.issueSummary, 2000),
          remedySought: clampText(merged.remedySought, 300),
        },
      };
    });
  }, []);

  const resetComplaintDraft = useCallback(() => {
    setState((prev) => ({ ...prev, complaintDraft: DEFAULT_DRAFT }));
  }, []);

  return {
    hydrated,
    session,
    theme: state.theme,
    savedItems: state.savedItems,
    savedDrafts: state.savedDrafts,
    learnedIds: state.learnedIds,
    completedSteps: state.completedSteps,
    prepChecks: state.prepChecks,
    history: state.history,
    notifications: state.notifications,
    complaintDraft: state.complaintDraft,
    registerUser,
    loginUser,
    continueAsGuest,
    logoutUser,
    toggleTheme,
    recordHistory,
    pushNotification,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    removeNotification,
    isSaved,
    toggleSaveItem,
    updateSavedNote,
    saveComplaintDraft,
    deleteComplaintDraft,
    loadDraftIntoForm,
    isLearned,
    toggleLearned,
    toggleStepCompleted,
    togglePrepCheck,
    clearHistory,
    updateComplaintDraft,
    resetComplaintDraft,
  };
}
