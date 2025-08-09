function findMaxOfThree(a, b, c) {
  // Validate inputs
  if (
    typeof a !== 'number' || isNaN(a) ||
    typeof b !== 'number' || isNaN(b) ||
    typeof c !== 'number' || isNaN(c)
  ) {
    return 'Invalid input: All inputs must be valid numbers.';
  }

  // Find the maximum
  const max = Math.max(a, b, c);
  return `The maximum of ${a}, ${b}, and ${c} is ${max}.`;
}

// Example usage:
console.log(findMaxOfThree(10, 25, 17));    
console.log(findMaxOfThree(-5, -10, -3));    
console.log(findMaxOfThree(7, 'hello', 9));  
