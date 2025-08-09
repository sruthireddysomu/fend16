// Arrow function to return the cube of a number
const cube = (n) => {
  // Validate input
  if (typeof n !== 'number' || isNaN(n)) {
    return 'Invalid input: Please enter a valid number.';
  }

  // Return the cube
  return n ** 3; // or n * n * n
};

// Example usage:
console.log(cube(2));      
console.log(cube(5));    
console.log(cube(-3));     
console.log(cube('hello')); 
