let mySet = new Set()

mySet.add("Hello")
mySet.add(1)
mySet.add(1) // this is not added to set because it already exist

let obj1 = {}
let obj2 = {}
mySet.add(obj1)
mySet.add(obj2)

console.log(mySet.size);

let chainSet = new Set().add("Hello").add("World")
console.log(chainSet);


let newSet = new Set([1,2,2,4,5,5,6]);
console.log(newSet.size);
console.log(newSet.has(1));

console.log(newSet.delete(6))
console.log(newSet.size);




