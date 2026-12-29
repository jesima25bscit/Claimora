import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeEmail,
  sanitizeText,
  clampText,
  validateRegistration,
  validateLogin,
  createPasswordRecord,
  verifyPassword,
  hashPassword,
} from "./authUtils.js";

test("PBKDF2 password records use unique salts and verify only the right password", async () => {
  const first = await createPasswordRecord("ClaimoraPass1");
  const second = await createPasswordRecord("ClaimoraPass1");

  assert.equal(first.hashVersion, "pbkdf2-sha256-v1");
  assert.equal(first.iterations, 120000);
  assert.match(first.salt, /^[0-9a-f]{32}$/);
  assert.match(first.passwordHash, /^[0-9a-f]{64}$/);
  assert.notEqual(first.salt, second.salt);
  assert.notEqual(first.passwordHash, second.passwordHash);

  assert.deepEqual(await verifyPassword("ClaimoraPass1", first), {
    ok: true,
    needsUpgrade: false,
  });
  assert.deepEqual(await verifyPassword("WrongPass9", first), {
    ok: false,
    needsUpgrade: false,
  });
});

test("legacy hashes verify with upgrade flag and invalid input fails closed", async () => {
  const salt = "00112233445566778899aabbccddeeff";
  const passwordHash = await hashPassword("LegacyPass1", salt);
  const legacyUser = { salt, passwordHash, hashVersion: "legacy-sha256" };

  assert.deepEqual(await verifyPassword("LegacyPass1", legacyUser), {
    ok: true,
    needsUpgrade: true,
  });
  assert.deepEqual(await verifyPassword("WrongPass1", legacyUser), {
    ok: false,
    needsUpgrade: false,
  });
  assert.deepEqual(await verifyPassword("anything", null), {
    ok: false,
    needsUpgrade: false,
  });
  assert.deepEqual(await verifyPassword("anything", {}), {
    ok: false,
    needsUpgrade: false,
  });
});

test("text sanitization and credential validation preserve documented boundaries", () => {
  assert.equal(normalizeEmail("  User@Example.COM "), "user@example.com");
  assert.equal(sanitizeText("  hello\u0000world\n  ", 20), "helloworld");
  assert.equal(clampText("  abcdef", 4), "  ab");

  assert.equal(
    validateRegistration({ name: "Asha", email: "asha@example.com", password: "Passw0rd" }),
    null
  );
  assert.equal(
    typeof validateRegistration({ name: "A", email: "bad", password: "short" }),
    "string"
  );

  assert.deepEqual(validateLogin({ email: " USER@Example.com ", password: "Passw0rd" }), {
    error: null,
    email: "user@example.com",
  });
  assert.equal(typeof validateLogin({ email: "bad-email", password: "Passw0rd" }).error, "string");
});
