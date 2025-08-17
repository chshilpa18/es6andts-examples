let person = {
    fname : "Chandler",
    lname : "Bing"
}


// person[Symbol.iterator] = function(){
//     let properties = Object.keys(person);
//     let count = 0;
//     let isDone = false;
//     let next = () => {
//         if(count > properties.length) {
//             isDone = true;
//         }
//         return {done : isDone, value : this[properties[count++]]};
//     }
//     return {next};
// }

// simplified version using generator
person[Symbol.iterator] = function *(){
    let properties = Object.keys(person);
    for(let p of properties){
        yield this[p]
    }
}


for(let p of person) {
    console.log(p);
}

/* Step-by-step explanation
1. Symbol.iterator
    In JavaScript, Symbol.iterator is a special built-in symbol.
    If an object has a [Symbol.iterator] method, that object becomes iterable, which means you can use it in a for...of loop, spread syntax (...), etc.
    Example: Arrays, strings, Maps, Sets already have [Symbol.iterator] defined.
    Here, you’re defining how person should be iterated.
2. Object.keys(person)
    Gets an array of all enumerable own property names of the person object.
    Example: if person = { name: "Stu", age: 35 }, then
    Object.keys(person) // ["name", "age"]
3. for (let p of properties)
    Loops over each property key, e.g. "name", "age".
4. yield this[p]
    this inside the function refers to the person object (since you assigned the function directly to person[Symbol.iterator]).
    p is the property name.
    So this[p] is the property value.
    The yield keyword in a generator function pauses execution and returns a value to the caller (e.g. for...of loop). */