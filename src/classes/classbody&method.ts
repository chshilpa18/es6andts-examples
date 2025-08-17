class Person5 {
    name10: string;
    // class body - it can contain only methods and not properties
    // 3 types of methods - constructor

    constructor(name10: string) {
        this.name10 = name10;
        console.log(this.name10 + " constructor");
    }
    
    static staticMethod(){
        console.log("Static method");
        
    }
    
    // prototype method
    greetPerson(){
        console.log("Hello " + this.name10);
    }
}

let p5 = new Person5("Chandler")
p5.greetPerson();
Person5.staticMethod();
