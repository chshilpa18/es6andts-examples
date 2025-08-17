// let displayColors = function(){
//     console.log(message)
//     for(let i in arguments) {
//         console.log(arguments[i])
//     }
// }

// let message = "List of Colors"
// displayColors(message, 'Red')
// displayColors(message, 'Red', 'Blue')
// displayColors(message, 'Red', 'Blue', 'Green')


// This is where REST Parameter syntex comes into picture 
// Rest parameter represents an indefinite number of arguments as an indefinite array



let displayColors1 = function(message1, ...colors){
    console.log("----------");
    
    console.log(message1)
    console.log(colors)
    for(let i in colors) {
        console.log(colors[i])
    }
   
}

let message1 = "List of Colors"
displayColors1(message1, 'Red')
displayColors1(message1, 'Red', 'Blue')
displayColors1(message1, 'Red', 'Blue', 'Green')