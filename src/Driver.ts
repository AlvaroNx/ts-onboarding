// Driver.ts
import { Customer } from "./Customer";

let myCustomer = new Customer();

myCustomer.firstName = "Martin";
myCustomer.lastName = "Dixon";

console.log(myCustomer.firstName);
console.log(myCustomer.lastName);

// Using constructor with parameters
let myCustomer2 = new Customer("Laura", "Gomez");
console.log(myCustomer2.firstName, myCustomer2.lastName);
