//problem-6: count vowels in a string



let str = 'fouzia nusrath chowdhury';
// let vowels = 'aeiou';

// //without function
// let count=0;
// for (let i = 0; i <= str.length; i++) {
//     let letter = str[i]
//     console.log("i, -> letter ->>>", i, letter)
//     if (vowels.includes(letter)) {
//         console.log('vowels')
//         count++;
//     }
// }

// console.log(count)



//with function
function countVowels(str){
    let vowels = 'aeiou';

    let count=0;
for (let i = 0; i <= str.length; i++) {
    let letter = str[i]
    console.log("i, -> letter ->>>", i, letter)
    if (vowels.includes(letter)) {
        console.log('vowels')
        count++;
    }
}
return count;
}

console.log(countVowels('fouzia Nusrath Chowdhury'));