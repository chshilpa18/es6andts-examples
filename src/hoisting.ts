// let is block scoped

//var is function scoped let is block scoped
// var is hoisted - let is not hoisted

// function greetPerson(name) {
     
//     if(name === "Chandler") {
//          var greet = "Hello Chandler";
//     } else  {
//          var greet = "Hi There";
//     }
//     console.log(greet);
// }

function greetPerson(name: string) {
     let greet
    if(name === "Chandler") {
         greet = "Hello Chandler";
    } else  {
         greet = "Hi There";
    }
    console.log(greet);
}

greetPerson("Chandler");