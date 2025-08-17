let firstname = "Chandler"
let lastname = "Bing"

let person = {
    // firstname : firstname,
    // lastname : lastname
    // in ES6 we can do 
    firstname,
    lastname
};

console.log(person.firstname)
console.log(person.lastname)

function createPerson(firstname, lastname, age){
    let fullname = firstname + " " + lastname
    // return {
    //     firstname : firstname, 
    //     lastname : lastname, 
    //     fullname : fullname,
    //        isSenior : function(){
    //           return age > 60;
    //        }
    // }

    // IN ES6 you can do like this 
    return {
        firstname, 
        lastname, 
        fullname,
        isSenior(){
            return age>60
        }
    }
 }

let p = createPerson("Ross", "Galler", 42);

console.log(p.firstname)
console.log(p.lastname)
console.log(p.fullname)
console.log(p.isSenior());
