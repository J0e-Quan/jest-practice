export function analyseArray(array) {
  const length = array.length
  const average = (array.reduce((total, num) => 
    total + num, 0
  ))/length
  const sortedArr = array.toSorted((a, b) => a - b)
  const min = sortedArr[0]
  const max = sortedArr[(sortedArr.length - 1)]
  return result = {
    average, min, max, length
  }
}