import { test, expect } from "@jest/globals";
import { fibs, fibsRec } from "../code/fibonacci.js";

test("0 return []", () => {
  expect(fibs(0)).toEqual([]);
  expect(fibsRec(0)).toEqual([]);
});

test("1 return [0]", () => {
  expect(fibs(1)).toEqual([0]);
  expect(fibsRec(1)).toEqual([0]);
});

test("2 returns [0, 1]", () => {
  expect(fibs(2)).toEqual([0, 1]);
  expect(fibsRec(2)).toEqual([0, 1]);
});

test("3 returns [0, 1, 1]", () => {
  expect(fibs(3)).toEqual([0, 1, 1]);
  expect(fibsRec(3)).toEqual([0, 1, 1]);
});

test("8 returns [0, 1, 1, 2, 3, 5, 8, 13]", () => {
  expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});
