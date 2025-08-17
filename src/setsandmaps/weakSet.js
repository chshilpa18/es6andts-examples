
// Strong Set
let mySet = new Set();
let key = {}
mySet.add(key)

console.log(mySet.size);

key = null;
console.log(mySet.size)  // this is still one because reference of key is still there in mySet, 
// its not removed even though we set key to null
key = [...mySet][0]
console.log(key)

// ES6 introduced weakSet - it is same as strong set , 
// but it only store obj refs and not primitive vals
// and obj references are weak - to allow for Garbeg collection

console.log("Weak Set");

let weakSet = new WeakSet();

key = {}
weakSet.add(key)

console.log(weakSet.has(key));

key = null
console.log("after setting key to null");

console.log(weakSet.has(key));






