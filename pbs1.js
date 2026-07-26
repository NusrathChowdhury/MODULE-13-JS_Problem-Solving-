
// Problem 1: check if number is odd or even.

let number = 7;


//with out using function.
if (number % 2 === 0) {
    //console.log('number is even');

}
else
    //console.log('number is odd');



    // using function.

    function oddOrEven(number) {
        if (number % 2 === 0) {
           return true;

        }
        else
            return false;

}
console.log(oddOrEven(25));
console.log(oddOrEven(10));

// const result=oddOrEven(number);
// console.log(result);