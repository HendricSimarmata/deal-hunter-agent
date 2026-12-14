import test from "node:test";
import assert from "node:assert";
import { DEALS, searchDeals, compareDeals, renewalWarnings, expiringSoon } from "../deals-data.js";

test("catalog size and shape", () => {
  assert.ok(DEALS.length >= 40, `only ${DEALS.length} deals`);
  for (const d of DEALS) for (const k of ["id","name","category","offer","renewal","eligibility","expiry","url","trap","checked"])
    assert.ok(d[k], `${d.id} missing ${k}`);
  assert.equal(new Set(DEALS.map(d=>d.id)).size, DEALS.length, "duplicate ids");
});
test("free AI search finds AI deals", () => {
  const r = searchDeals({query:"free AI tools"});
  assert.ok(r.deals.some(d=>d.category==="AI"));
});
test("student search finds student deals", () => {
  const r = searchDeals({query:"student discounts cloud"});
  assert.ok(r.deals.some(d=>d.category==="Student"));
});
test("NGO search finds NGO deals", () => {
  const r = searchDeals({query:"nonprofit email workspace"});
  assert.ok(r.deals.some(d=>d.category==="NGO"));
});
test("compare and warnings", () => {
  assert.equal(compareDeals(["gemini-api","groq"]).count, 2);
  assert.ok(renewalWarnings(["gemini-api"]).warnings[0].trap.length > 10);
  assert.ok(expiringSoon().count >= 3);
});
test("no HKBP Perawang anywhere in catalog", () => {
  assert.ok(!JSON.stringify(DEALS).toLowerCase().includes("hkbp"));
});
