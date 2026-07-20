import { test, expect } from "@jest/globals";
import { mergeSort } from "../code/mergeSort.js";

test("Empty array", () => {
  expect(mergeSort([])).toEqual([]);
});

test("Single element", () => {
  expect(mergeSort([73])).toEqual([73]);
});

test("Five elements sorted", () => {
  expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
});

test("Eight elements unsorted", () => {
  expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([
    0, 1, 1, 2, 3, 5, 8, 13,
  ]);
});

test("Four large elements unsorted", () => {
  expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
});

test("Ten elements unsorted with negatives", () => {
  expect(mergeSort([42, -15, 87, -63, 19, 0, -8, 105, -34, 56])).toEqual([
    -63, -34, -15, -8, 0, 19, 42, 56, 87, 105,
  ]);
});
