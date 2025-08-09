// 🌍 Global variable
let globalMessage = "Hello from the global scope!";

function showMessages() {
  // 📍 Local variable
  let localMessage = "Hello from inside the function!";

  console.log(globalMessage);  // Accessing global variable
  console.log(localMessage);   // Accessing local variable
}

// Call the function
showMessages();

// Trying to access local variable outside the function
console.log(globalMessage);     
console.log(typeof localMessage); 
