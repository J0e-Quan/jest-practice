import { caesarCipher } from "./caesarCipher";

test('abc becomes def with shift 3', () => {
  expect(caesarCipher('abc', 3)).toBe('def')
})

test('hi there! becomes ij uifsf! with shift 1', () => {
  expect(caesarCipher('hi there!', 1)).toBe('ij uifsf!')
})

test('...xyz? becomes ...zab? with shift 2', () => {
  expect(caesarCipher('...xyz?', 2)).toBe('...zab?')
})

test('I LOVE js! /s becomes X ADKT yh! with shift 15', () => {
  expect(caesarCipher('I LOVE js!', 15)).toBe('X ADKT yh!')
})

test('1 + 2 = 3 not 3!  becomes 1 + 2 = 3 sty 3! with shift 5', () => {
  expect(caesarCipher('1 + 2 = 3 not 3!', 5)).toBe('1 + 2 = 3 sty 3!')
})

