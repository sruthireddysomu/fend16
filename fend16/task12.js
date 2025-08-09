function isPrime(num) {
  // Validate input: must be a positive integer greater than 1
  if (typeof num !== 'number' || isNaN(num) || !Number.isInteger(num) || num < 2) {
    return 'Invalid input: Please enter an integer greater than 1.';
  }

  // Check for prime
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false; // Not prime
    }
  }

  return true; // Prime
}

// Example usage:
console.log(isPrime(2));     
console.log(isPrime(17));   
console.log(isPrime(20));    
console.log(isPrime(1));    
console.log(isPrime('abc')); 
