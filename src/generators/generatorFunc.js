// ES 6 introduced function that can pause its execution , 
// run some othe rcode and resume execution. 
// Pausing is possible using keyword - ' Yield'


function *createGenerator() {
    yield 1;
    console.log("After 1st yield");
    yield 2;
    console.log("after 2nd yield");
    
}

let myGen = createGenerator();
console.log(myGen.next());
console.log(myGen.next());
console.log(myGen.next());

