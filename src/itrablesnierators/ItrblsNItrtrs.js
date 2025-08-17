
// Create own iterator


let iterable = [1,2,3]

function creatorIterator(array){
    let count = 0;
    return {
        next: function(){
            return count < array.length ?
            { value : array[count++] , done: false}:
            { value : undefined , done: true}
        }
    }
}

let myIterator = creatorIterator(iterable)

console.log(myIterator.next());
console.log(myIterator.next());
console.log(myIterator.next());
console.log(myIterator.next());


// Iterable is an object that implements a method with key [Symbol.iterator]

/*Iterable {
    [Symbol.iterator] : iterator
}

// Iterator is and object that is going to implement next() method

Iterator {
    next() : IResultObj// to knows how to access next element in data type
}

IResultObj{
    value : any
    done: bool
}
    */




