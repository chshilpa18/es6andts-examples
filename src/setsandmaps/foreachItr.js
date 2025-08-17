// var arr = [1,2,3,4,5,6]

// arr.forEach(arrayFunction)

// function arrayFunction(element, index, array){
//     console.log("arr["+index+"]=" +element );
// }


let myMap = new Map([
    ["fname", "Chandler"],
    ["lname", "Bing"]
]);

myMap.forEach(mapFunction)

function mapFunction(value, key, callingmap){
    console.log(key + " "+ value);
    console.log(myMap === callingmap)
}


// Set

let mySet = new Set([1,2,3])

mySet.forEach(setFunction)

function setFunction(value, key, callingSet) {
    console.log(`${key} -> ${value}`)
    console.log(mySet === callingSet);
}

