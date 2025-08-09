/**
 * Calculates the square of a number.
 * @param {number} num - The number to be squared.
 * @returns {number|string} - The square of the number, or an error message if input is invalid.
 */
function squareNumber(num) {
  if (typeof num !== 'number' || isNaN(num)) {
    return 'Error: Input must be a valid number.';
  }
  return num * num;
}

// Example usage:
console.log(squareNumber(5));     
console.log(squareNumber(-3));    
console.log(squareNumber('abc')); 