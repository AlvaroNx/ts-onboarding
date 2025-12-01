// Driver3.ts
import { Customer3 } from "./Customer3";

let myCustomer = new Customer3("Alice", "Johnson");

console.log(myCustomer.firstName);
console.log(myCustomer.lastName);

// Usando setters
myCustomer.firstName = "Laura";
myCustomer.lastName = "García";

console.log("Updated:");
console.log(myCustomer.firstName);
console.log(myCustomer.lastName);
