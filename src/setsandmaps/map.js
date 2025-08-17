// map is an ordered list of key value pair - here key and the value can be of any type unlike objects

let myMap = new Map()

myMap.set("fname", "Chandler")
myMap.set("age", 35)

console.log(myMap.get("fname"));
console.log(myMap.get("age"));

let ob1 = {}
let ob2 = {}

myMap.set(ob1, 10)
myMap.set(ob2, 20)

console.log(myMap.get(ob1));
console.log(myMap.get(ob2));

console.log(myMap.size);

console.log(myMap.has(ob2));

myMap.delete("age")

console.log(myMap.size);

console.log(myMap.has("age"))



