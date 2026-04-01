import { analyseArray } from "./analyseArray";

test('[1, 2, 3]', () => {
  const result = analyseArray([1, 2, 3])
  expect(result).toEqual({
    average: 2,
    min: 1,
    max: 3,
    length: 3
  })
})

test('[1, 8, 3, 4, 2, 6]', () => {
  const result = analyseArray([1, 8, 3, 4, 2, 6])
  expect(result).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6
  })
})