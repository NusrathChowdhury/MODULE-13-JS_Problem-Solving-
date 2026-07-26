//problem-4:Fizzbuz 1 to N
// loop trough number from 1 to n.if number diveded by 3 print 'fizz'(if divided by 5 print 'buzz').if divided by both print 'fizzbuzz'.otherwise print the number itself.


//without function.
// let number = 15
// for (let i = 1; i <= number; i++) {
//     console.log(i);
//     if (i % 3 === 0 && i % 5 === 0){
//         console.log('fizzbuzz');
//     }
//     else if (i % 3 == 0) {
//         console.log('Fizz');
//     }
//     else if (i % 5 === 0) {
//         // console.log('Buzz');

//     }
//     else
//         console.log(i)
// }

function fizzbuzz(number){
    for (let i = 1; i <= number; i++) {
    console.log(i);
    if (i % 3 === 0 && i % 5 === 0){
        console.log('fizzbuzz');
    }
    else if (i % 3 == 0) {
        console.log('Fizz');
    }
    else if (i % 5 === 0) {
        console.log('Buzz');

    }
    else
        console.log(i)
}
}

console.log(fizzbuzz(15))