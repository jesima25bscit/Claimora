import test from "node:test";
import assert from "node:assert/strict";
import { buildSearchCorpus, searchLegalContent } from "./searchIndex.js";

test("blank queries return the requested filter scope", () => {
  const corpus = buildSearchCorpus();

  assert.equal(searchLegalContent(corpus, "   ").length, corpus.length);

  const laws = searchLegalContent(corpus, "", "Consumer Law");
  assert.ok(laws.length > 0);
  assert.ok(laws.every((item) => item.type === "Consumer Law"));
  assert.deepEqual(searchLegalContent(corpus, "", "Unknown Type"), []);
});

test("queries are case-insensitive and trimmed", () => {
  const corpus = buildSearchCorpus();
  const lower = searchLegalContent(corpus, "refund");
  const upperSpaced = searchLegalContent(corpus, "  REFUND  ");

  assert.ok(lower.length > 0);
  assert.deepEqual(
    upperSpaced.map((item) => item.id),
    lower.map((item) => item.id)
  );
});

test("every current helpline search record is fully populated", () => {
  const helplines = buildSearchCorpus().filter((item) => item.type === "Official Support");

  assert.equal(helplines.length, 6);
  assert.ok(helplines.every((item) => !item.searchText.includes("undefined")));
});
