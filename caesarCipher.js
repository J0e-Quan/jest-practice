const alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
const ALPHABET = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']


export function caesarCipher(string, shift) {
  const stringArr = string.split('')
  const shiftedArr = []
  const letters = /[a-zA-Z]/
  stringArr.forEach(element => {
    if (letters.test(element)) {
      if(element === element.toLowerCase() || element !== element.toUpperCase()) {
        const originalIndex = alphabet.findIndex((letter) => {
          return letter === element
        })
        let shiftedIndex = originalIndex + shift
        if (shiftedIndex > 25) {
          shiftedIndex = shiftedIndex - 26
        }
        element = alphabet[(shiftedIndex)]
      } else if (element !== element.toLowerCase() || element === element.toUpperCase()) {
        const originalIndex = ALPHABET.findIndex((letter) => {
          return letter === element
        })
        let shiftedIndex = originalIndex + shift
        if (shiftedIndex > 25) {
          shiftedIndex = shiftedIndex - 26
        }
        element = ALPHABET[(shiftedIndex)]        
      }
    }
    shiftedArr.push(element)
  })
  return shiftedArr.join('')
}