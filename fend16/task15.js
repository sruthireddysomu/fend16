function celsiusToFahrenheit(celsius) {
  // Validate input: must be a number
  if (typeof celsius !== 'number' || isNaN(celsius)) {
    return 'Invalid input: Please enter a valid number for Celsius temperature.';
  }

  // Convert to Fahrenheit
  const fahrenheit = (celsius * 9/5) + 32;
  return `${celsius}°C is equal to ${fahrenheit.toFixed(2)}°F.`;
}

// Example usage:
console.log(celsiusToFahrenheit(0));     
console.log(celsiusToFahrenheit(25));    
console.log(celsiusToFahrenheit(-10)); 
console.log(celsiusToFahrenheit('abc')); 