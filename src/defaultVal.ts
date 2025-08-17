// let getValue = function(value){
// let getValue = function(value = 10, bonus = 5){

//let bonusPercent = 0.1
//let getValue = function(value = 10, bonus = value * bonusPercent){
let bonusPercent = () => 0.1
let getValue = function(value = 10, bonus = value * bonusPercent()){
    console.log(value + bonus);
    console.log(arguments.length);
}

getValue() 
getValue(20) 
getValue(20, 30) 
getValue(undefined,30) 
