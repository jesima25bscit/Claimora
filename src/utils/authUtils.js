export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function sanitizeText(value, maxLength = 500) {
  const str = String(value ?? "");
  // Remove control chars except newline/tab/carriage return
  const cleaned = str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  return cleaned.trim().slice(0, maxLength);
}

export function clampText(value, maxLength = 500) {
  const str = String(value ?? "");
  const cleaned = str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  return cleaned.slice(0, maxLength);
}

export function validateRegistration({ name, email, password }) {
  const cleanName = sanitizeText(name, 80);
  const cleanEmail = normalizeEmail(email);
  const pass = String(password || "");

  if (cleanName.length < 2) {
    return "Please enter your full name (at least 2 characters).";
  }
  if (cleanName.length > 80) {
    return "Name is too long (max 80 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 254) {
    return "Please enter a valid email address.";
  }
  if (pass.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (pass.length > 128) {
    return "Password is too long (max 128 characters).";
  }
  if (!/[A-Za-z]/.test(pass) || !/[0-9]/.test(pass)) {
    return "Password must include at least one letter and one number.";
  }
  return null;
}

export function validateLogin({ email, password }) {
  const cleanEmail = normalizeEmail(email);
  const pass = String(password || "");
  if (!cleanEmail || !pass) {
    return { error: "Please enter both email and password." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 254) {
    return { error: "Please enter a valid email address." };
  }
  if (pass.length > 128) {
    return { error: "Invalid email or password." };
  }
  return { error: null, email: cleanEmail };
}

function bytesToHex(bytes) {
  return Array.from(new Uint8Array(bytes))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBytes(hex) {
  const clean = String(hex || "");
  if (!/^[0-9a-fA-F]+$/.test(clean) || clean.length % 2 !== 0) return new Uint8Array();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.substr(i * 2, 2), 16);
  }
  return out;
}

function constantTimeEqualHex(a, b) {
  const aa = String(a || "").toLowerCase();
  const bb = String(b || "").toLowerCase();
  if (aa.length !== bb.length || aa.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < aa.length; i++) {
    diff |= aa.charCodeAt(i) ^ bb.charCodeAt(i);
  }
  return diff === 0;
}

function randomHex(bytes = 16) {
  const arr = new Uint8Array(bytes);
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(arr);
    return bytesToHex(arr);
  }
  // Fallback (less ideal, but keeps app functional)
  for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  return bytesToHex(arr);
}

async function sha256Hex(input) {
  if (globalThis.crypto?.subtle) {
    const data = new TextEncoder().encode(input);
    const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
    return bytesToHex(digest);
  }
  // Deterministic fallback for restricted non-secure contexts
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fnv_${(hash >>> 0).toString(16)}`;
}

async function pbkdf2Hash(password, saltHex, iterations = 120000) {
  if (!globalThis.crypto?.subtle) {
    // Fallback to legacy-style hash when PBKDF2 unavailable
    return sha256Hex(`${saltHex}:${String(password)}`);
  }
  const enc = new TextEncoder();
  const keyMaterial = await globalThis.crypto.subtle.importKey(
    "raw",
    enc.encode(String(password)),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const bits = await globalThis.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: enc.encode(saltHex),
      iterations,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );
  return bytesToHex(bits);
}

export async function createPasswordRecord(password) {
  const salt = randomHex(16);
  const iterations = 120000;
  const passwordHash = await pbkdf2Hash(password, salt, iterations);
  return {
    salt,
    passwordHash,
    hashVersion: "pbkdf2-sha256-v1",
    iterations,
  };
}

export async function verifyPassword(password, user) {
  if (!user || typeof user !== "object") return { ok: false, needsUpgrade: false };

  const pass = String(password || "");
  const version = user.hashVersion || "legacy-sha256";

  if (version === "pbkdf2-sha256-v1") {
    const iterations = Number(user.iterations) || 120000;
    const computed = await pbkdf2Hash(pass, String(user.salt || ""), iterations);
    return { ok: constantTimeEqualHex(computed, user.passwordHash), needsUpgrade: false };
  }

  // Legacy format: sha256(`${salt}:${password}`) or fnv fallback string
  const legacy = await sha256Hex(`${String(user.salt || "")}:${pass}`);
  const ok =
    typeof user.passwordHash === "string" &&
    (constantTimeEqualHex(legacy, user.passwordHash) || legacy === user.passwordHash);
  return { ok, needsUpgrade: ok };
}

// Backward-compatible export (used by older code paths if any remain)
export async function hashPassword(password, salt = "claimora_salt_v1") {
  return sha256Hex(`${salt}:${String(password)}`);
}
