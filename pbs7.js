// problem-7:check if a String is a palingdrome

let str = 'dad';

// without function
let reverseStr = '';
for (let i = str.length - 1; i >= 0; i--) {
    reverseStr += str[i];
}
console.log(reverseStr);

if (str === reverseStr) {
    console.log('palingdrome')
}
else {
    console.log('not palingrome');
}


//with function

function isPalingdrome(str) {
    let reverseStr = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reverseStr += str[i];
    }
    console.log(reverseStr);

    if (str === reverseStr) {
        return true;
    }
    else {
        return false;
    }



}

console.log(isPalingdrome(str));