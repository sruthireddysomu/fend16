// Function expression to reverse a string
const reverseString = function(str) {
  // Validate input
  if (typeof str !== 'string') {
    return 'Invalid input: Please enter a valid string.';
  }

  // Reverse the string
  const reversed = str.split('').reverse().join('');
  return `Reversed string: ${reversed}`;
};

// Example usage:
console.log(reverseString('hello'));     
console.log(reverseString('JavaScript')); 
console.log(reverseString(12345));    
