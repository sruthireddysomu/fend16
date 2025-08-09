/**
 * Returns the length of an array.
 * @param {Array} arr - The array whose length is to be determined.
 * @returns {number|string} - The length of the array, or an error message if input is invalid.
 */
function getArrayLength(arr) {
  if (!Array.isArray(arr)) {
    return 'Error: Input must be an array.';
  }

  return arr.length;
}

// Example usage:
console.log(getArrayLength([1, 2, 3]));       
console.log(getArrayLength(['a', 'b', 'c']));  
console.log(getArrayLength([]));             
console.log(getArrayLength('not an array'));  
