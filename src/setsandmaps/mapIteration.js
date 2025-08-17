let myMap = new Map([
    ["fname", "Chandler"],
    ["lname", "Bing"]
]);

for(let key of myMap.keys()) {
    console.log(key);
    //console.log(myMap.get(key));
}

for(let val of myMap.values()) {
    console.log(val);
}

for(let [key,value] of myMap.entries()) {
    console.log(`${key} -> ${value}`);
}

