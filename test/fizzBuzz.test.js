import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { fizzBuzzUntil, labelFor } from "../src/FizzBuzz/fizzBuzz.js";

describe("FizzBuzz", () => {
  it("returns the number when no rule matches", () => {
    assert.equal(labelFor(1), "1");
    assert.equal(labelFor(2), "2");
  });

  it("returns Fizz for multiples of 3", () => {
    assert.equal(labelFor(3), "Fizz");
    assert.equal(labelFor(6), "Fizz");
  });

  it("returns Buzz for multiples of 5", () => {
    assert.equal(labelFor(5), "Buzz");
    assert.equal(labelFor(10), "Buzz");
  });

  it("returns FizzBuzz for multiples of 3 and 5", () => {
    assert.equal(labelFor(15), "FizzBuzz");
    assert.equal(labelFor(30), "FizzBuzz");
  });

  it("displays numbers from 1 to N", () => {
    assert.deepEqual(fizzBuzzUntil(15), [
      "1",
      "2",
      "Fizz",
      "4",
      "Buzz",
      "Fizz",
      "7",
      "8",
      "Fizz",
      "Buzz",
      "11",
      "Fizz",
      "13",
      "14",
      "FizzBuzz",
    ]);
  });

  it("rejects invalid limits", () => {
    assert.throws(() => fizzBuzzUntil(0), /positive integer/);
    assert.throws(() => fizzBuzzUntil(1.5), /positive integer/);
  });
});
