import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { splitEqually } from "../src/splitExpense.js";

describe("splitEqually", () => {
  it("Exact division", () => {
    assert.deepEqual(splitEqually(900, 3), [300, 300, 300]);
  });

  it("Remainder = 1", () => {
    assert.deepEqual(splitEqually(1000, 3), [334, 333, 333]);
  });

  it("Remainder = 2", () => {
    assert.deepEqual(splitEqually(1001, 3), [334, 334, 333]);
  });

  it("Ammount = 0", () => {
    assert.deepEqual(splitEqually(0, 4), [0, 0, 0, 0]);
  });

  it("One person", () => {
    assert.deepEqual(splitEqually(550, 1), [550]);
  });

  it("People less than one", () => {
    assert.throws(() => splitEqually(1000, 0));
    assert.throws(() => splitEqually(1000, -2));
  });

  it("Ammount is negative", () => {
    assert.throws(() => splitEqually(-100, 2));
  });

  it("Ammount or people not integers", () => {
    assert.throws(() => splitEqually(10.5, 2));
    assert.throws(() => splitEqually(100, 2.5));
  });

  it("Ammount not numbers", () => {
    assert.throws(() => splitEqually("1000", 2));
    assert.throws(() => splitEqually(NaN, 2));
    assert.throws(() => splitEqually(null, 2));
  });
});
