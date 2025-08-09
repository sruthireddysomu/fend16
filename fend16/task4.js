/**
 * Greets the user by name.
 * @param {string} name - The name of the person to greet.
 */
function greetUser(name) {
  if (typeof name !== 'string' || name.trim() === '') {
    console.log('Error: Please provide a valid name.');
    return;
  }

  const trimmedName = name.trim();
  console.log(`Hello, ${trimmedName}! Welcome aboard.`);
}

// Example usage:
greetUser('Sruthi');     
greetUser('  Alex  ');   
greetUser('');           
greetUser(123);          
