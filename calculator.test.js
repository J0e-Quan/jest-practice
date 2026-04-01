import * as calc from './calculator.js'

test('1 + 1 = 2', () => {
  expect(calc.add(1, 1)).toEqual(2)
})

test('99 + 1 = 100', () => {
  expect(calc.add(99, 1)).toEqual(100)
})

test('10 - 50 = -40', () => {
  expect(calc.subtract(10, 50)).toEqual(-40)
})

test('69 - 2 = 67', () => {
  expect(calc.subtract(69, 2)).toEqual(67)
})

test('2 * 4 = 8', () => {
  expect(calc.multiply(2,4)).toEqual(8)
})

test('9 / 3 = 3', () => {
  expect(calc.divide(9, 3)).toEqual(3)
})