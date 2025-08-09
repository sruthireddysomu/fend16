function printFibonacci(n) {
  // Validate input: must be a positive integer
  if (typeof n !== 'number' || isNaN(n) || !Number.isInteger(n) || n <= 0) {
    return 'Invalid input: Please enter a positive integer.';
  }

  // Initialize the first two Fibonacci numbers
  let fibSeries = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    fibSeries.push(a);
    let next = a + b;
    a = b;
    b = next;
  }

  return `Fibonacci series up to ${n} terms: ${fibSeries.join(', ')}`;
}

// Example usage:
console.log(printFibonacci(5));   
console.log(printFibonacci(10));  
console.log(printFibonacci(-3));  
console.log(printFibonacci('abc')); 
