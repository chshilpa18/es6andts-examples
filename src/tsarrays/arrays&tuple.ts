let strArr1 : string[] = ["Hello", "Chandler"];

let strArr2 : Array<string> = ["Hello", "World"];

let anyArr : any[] = ["Hello", 10, false];


// tuple

let myTuple : [string, number] = ["Hello", 10];

console.log(myTuple[0]);
console.log(myTuple[1]);

let tuple: [string, number?]; // second element optional
tuple = ["Bob"];   // 
tuple = ["Bob", 25]; // 

let tuple2: [string, ...number[]]; // rest elements
tuple2 = ["Alice", 10, 20, 30]; // 
