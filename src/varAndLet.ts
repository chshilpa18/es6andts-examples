// var  is hoisted functional  scoped
function greetPerson8(name: string) {
    if(name === "Chandler") {
        var greet = "Hello Chandler";
    } else  {
        var greet = "Hi There";
    }
    console.log(greet);
}

greetPerson8("Chandle");



var a= 1;
var b = 2;
if(a == 1) {
    var a = 10;
    let b = 20;
    console.log(a)
    console.log(b)
}
 console.log(a)
 console.log(b)