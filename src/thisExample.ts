var employee1 = {
    id: 1,
    greet: function() {
        // here this has context of function defined inside setTimeout
       // setTimeout(function(){ console.log(this.id)}, 1000)
       // so we use self
        var self = this;
       setTimeout(function(){ console.log(self.id)}, 1000)

       // there is another way with arrow function 
       setTimeout( () => {console.log(this.id)}, 1000)
       
    }
}

employee1.greet();