function checkEvenOrOdd(number) {
  // Validate input: must be a number
  if (typeof number !== 'number' || isNaN(number)) {
    return 'Invalid input: Please enter a valid number.';
  }

  // Check if the number is even or odd
  if (number % 2 === 0) {
    return `${number} is even.`;
  } else {
    return `${number} is odd.`;
  }
}

// Example usage:
console.log(checkEvenOrOdd(7));   
console.log(checkEvenOrOdd(12));  
console.log(checkEvenOrOdd('abc'));
