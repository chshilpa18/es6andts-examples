//let employee2 = ["chandler", "Bing", "Female"]

let employee4 = {
    fname4 : "Chandler",
    lname4: "Bing",
    gender4: "Male"
}

let {fname4, lname4, gender4 = "Male"} = employee4;


console.log(fname4);
console.log(lname4);
console.log(gender4);

// OR

let {fname4 : f, lname4 : l, gender4 :g = "Male"} = employee4;


console.log(f);
console.log(l);
console.log(g);
