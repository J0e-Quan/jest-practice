import { capitalise } from "./capitalize.js"

test('hi becomes Hi', () => {
  expect(capitalise('hi')).toBe('Hi')
})

test('hello becomes Hello', () => {
  expect(capitalise('hello')).toBe('Hello')
})

test("'' becomes ''", () => {
  expect(capitalise('')).toBe('')
})