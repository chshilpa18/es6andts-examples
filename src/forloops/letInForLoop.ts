//for(var i = 1 ; i <= 5 ; i++) {
for(let i = 1 ; i <= 5 ; i++) {
    // Prints values fine
    // console.log(i)

    // adding setTimeout will not print correct values
    setTimeout(function(){console.log(i)}, 1000)

    //so we need to use IIFE immediatly invoked function expression 
    // or ES6 provides simple way to fix it by changing from var to let in for loop 



    
}