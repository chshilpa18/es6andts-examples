// spread is opposite or REST
// rest is to combine , spread is to split

// rest operator is specified during function declaration
let displayColors2 = function(message6, ...colors){
    console.log("----------");
    
    console.log(message6)
    for(let i in colors) {
        console.log(colors[i])
    }
   
}

let message6 = "List of Colors"

let colorArray = ['Orange', 'Yellow', 'Indigo'];
// spread operator is specified during function call
// it is cconverting colorArray in to individual elements
displayColors2(message6, ...colorArray)
