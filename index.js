// String Concatenation challenge
const dealerName = "Arakaza Olivier";
const location = "Nakivale Refugee Camp";
const product = "Maize";

const message1 = "Dealer: " + dealerName + " | Location: " + location + " | Product: " + product;

console.log("1) Concatenation Result:");
console.log(message1);

// Template Literal Practice
const message2 = `Dealer: ${dealerName} | Location: ${location}`;

console.log("2) Template Literal Result:");
console.log(message2);


// Type Checking and Converstion 
let weightString = "1234";  // String input
let priceNumber = 5000;   // Number input
let stockStatus = "true";  // sSring "true"

console.log("Before Conversion:");
console.log(typeof weightString, weightString);
console.log(typeof priceNumber, priceNumber);
console.log(typeof stockStatus, stockStatus);

// Convert values
let weight = Number(weightString);
let price = String(priceNumber);
let inStock = Boolean(stockStatus); // converts non-empty strings to TRUE

console.log("\nAfter Conversion:");
console.log(typeof weight, weight);
console.log(typeof price, price);
console.log(typeof inStock, inStock);


//  String Method Challenge
let rawInput = "Hello World";

let cleaned = rawInput.trim();              // remove spaces
let upper = cleaned.toUpperCase();          // convert to UPPERCASE
let lower = cleaned.toLowerCase();          // convert to lowercase
let words = cleaned.split(" ");             // split into array
let containsHello = cleaned.includes("Hello");
let replaced = cleaned.replace("World", "Refactory Academy Hub");

// Output results
console.log("4) String Method Challenge:");
console.log("Trimmed:", cleaned);
console.log("Uppercase:", upper);
console.log("Lowercase:", lower);
console.log("Split:", words);
console.log("Contains 'hello'?", containsHello);
console.log("Replace world:", replaced);


