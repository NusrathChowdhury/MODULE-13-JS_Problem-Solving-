

//problem-5: REVERSE A STRING.

// let arr=[1,2,3];
// console.log(arr.reverse());

//without function
/*let str = "programing"
let reverseWord='';
console.log('string lenght:', str[str.length - 1]);

for (let i = str.length - 1;i>=0;i--){
    let letter=str[i]
    console.log(i,letter);
    reverseWord=reverseWord+letter;
}
console.log(reverseWord)*/


//with function

function reverseWord(word){
    let reverseWord='';

for (let i = word.length - 1;i>=0;i--){
    let letter=word[i]
    console.log(i,letter);
    reverseWord=reverseWord+letter;
}
return reverseWord;
}

console.log(reverseWord('fouzia'));