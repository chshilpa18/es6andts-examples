let employee = ["chandler", "Bing", "Male"]
let employee2 = ["chandler", "Bing"]


// let [fname, lname, gender] = employee;
// let [fname, lname, gender] = employee1;
// console.log(fname);
// console.log(lname);
// console.log(gender);


// let [ , , gender] = employee;
// console.log(gender);

// let [fname, ...elements] = employee;
// console.log(fname);
// console.log(elements);


let [fname, lname, gender = "Male"] = employee2;
console.log(fname);
console.log(lname);
console.log(gender);


