class Person {
    // constructor(){
    //     console.log("Person Constructor");
    // }

    constructor(name){
        console.log(name + " Person Constructor");
    }

    getID(){
        return 10;
    }
}


class Employee extends Person{
    constructor(name){
        super(name);
        console.log(name + " Employee constructor");
    }
    getID(){
        //return 50;
        return super.getID();
    }
}

//let emp = new Employee();
let emp1 = new Employee("Chandler");
console.log(emp1.getID());