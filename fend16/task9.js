function calculateFactorial(n) {
  // Validate input: must be a non-negative integer
  if (typeof n !== 'number' || isNaN(n) || !Number.isInteger(n) || n < 0) {
    return 'Invalid input: Please enter a non-negative integer.';
  }

  // Special case: factorial of 0 is 1
  if (n === 0) {
    return 'The factorial of 0 is 1.';
  }

  // Calculate factorial using a loop
  let factorial = 1;
  for (let i = 1; i <= n; i++) {
    factorial *= i;
  }

  return `The factorial of ${n} is ${factorial}.`;
}

// Example usage:
console.log(calculateFactorial(5));   
console.log(calculateFactorial(0));    
console.log(calculateFactorial(-3));  
console.log(calculateFactorial(4.5));  
console.log(calculateFactorial('abc')); 
