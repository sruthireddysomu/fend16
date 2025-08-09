function sumArrayElements(arr) {
  // Validate input: must be an array
  if (!Array.isArray(arr)) {
    return 'Invalid input: Please provide an array.';
  }

  // Check that all elements are numbers
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== 'number' || isNaN(arr[i])) {
      return `Invalid element at index ${i}: All elements must be valid numbers.`;
    }
  }

  // Calculate the sum
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return `The sum of the array elements is ${sum}.`;
}

// Example usage:
console.log(sumArrayElements([1, 2, 3, 4, 5]));       
console.log(sumArrayElements([-10, 20, 5]));          
console.log(sumArrayElements([2, 'hello', 4]));      
console.log(sumArrayElements('not an array'));        
