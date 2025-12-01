// Driver2.ts
import { Customer2 } from "./Customer2";

let myCustomer = new Customer2("Martin", "Dixon");

console.log(myCustomer.firstName);
console.log(myCustomer.lastName);

// Change values using setters
myCustomer.firstName = "Alice";
myCustomer.lastName = "Williams";

console.log("Updated:");
console.log(myCustomer.firstName);
console.log(myCustomer.lastName);
