// to know if a data type can be iterated using for of loop
// we can check if datatype[Symbol.iterator] is not undefined

let str = "abcd";
let arr = [1, 2, 3, 4]

let num = 5;
let obj = { name: "Chandler"}

console.log("For String -" + typeof str[Symbol.iterator]);
console.log("For Array -" + typeof arr[Symbol.iterator]);
console.log("For Number -" + typeof num[Symbol.iterator]);
console.log("For Object -" + typeof obj[Symbol.iterator]);
