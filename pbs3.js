// problem-3: Factorial of a number.4!=1*2*3*4

// let number = 5;

// without function
let result = 1;
for (let i = 1; i <= 5; i++) {
    result = result * i;
    // console.log(i);
}
// console.log(result);

function getFactorial(number) {
    let result = 1;
    for (let i = 1; i <= number; i++) {
        result = result * i;
        console.log(i);
    }
    return result;
}
// console.log(getFactorial(5));
console.log(getFactorial(4));