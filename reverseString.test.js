import { reverseString } from "./reverseString.js"

test('hi becomes ih', () => {
  expect(reverseString('hi')).toBe('ih')
})

test('racecar becomes racecar', () => {
  expect(reverseString('racecar')).toBe('racecar')
})

test('hello becomes olleh', () => {
  expect(reverseString('hello')).toBe('olleh')
})

test('hi there becomes ereht ih', () => {
  expect(reverseString('hi there')).toBe('ereht ih')
})