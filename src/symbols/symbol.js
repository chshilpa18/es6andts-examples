let s = Symbol( "First Symbbol");

console.log(typeof s);

console.log(s.toString());

let s2 = Symbol();
let s3 = Symbol();

console.log(s2 === s3)

let s4 = Symbol("Test");
let s5 = Symbol("Test");

console.log(s4 === s5)


let s6 = Symbol.for("RegSymbol") 
let s7 = Symbol.for("RegSymbol")

console.log(s6 === s7)

console.log(Symbol.keyFor(s7));



let fname = Symbol("FirstName");

let person = {
    [fname] : "Chandler"
}

console.log(Object.getOwnPropertyNames(person));
console.log(Object.getOwnPropertySymbols(person));