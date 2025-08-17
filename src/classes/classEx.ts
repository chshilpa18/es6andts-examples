// classes are like functions except that they are not hoisted

// let p1 = new Person(); //- this gives error
class Person4 {
    greet4(){

    }
}

// employee() // - this does not give error because the functions are hoisted but classes are not 
// function employee() {}
// employee()

let p4 = new Person4();
console.log(typeof Person4); // function

console.log(p4.greet4() === Person4.prototype.greet4());



