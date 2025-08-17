var getRegValue = function() {
    return 10;
}

console.log(getRegValue())

const getArrowValue = () => {
    return 10;
}
console.log(getArrowValue())

const getArrowValue1 = (m: number) => 10 * m;

console.log(getArrowValue1(5))
console.log(typeof getArrowValue1)