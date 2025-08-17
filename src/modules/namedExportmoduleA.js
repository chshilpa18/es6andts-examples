// module imports are hoisted

//import {fname, lname} from "./moduleB.js"
//console.log(`${fname} ${lname}`)

// we can use alias as well
// import {fname as f, lname as l} from "./moduleB.js"
// console.log(`${f} ${l}`)

import {fname, lname, obj} from "./namedExportmoduleB.js"

//fname = "Ross"  // - Error because imports are read only
obj.name = "Ross"

console.log(obj)
console.log(`${fname} ${lname}` )