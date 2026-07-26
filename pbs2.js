//problem-2: sum of a range of numbers 1 to N.

// let number=7;
// let sum=0;

//without function
for(i=1;i<=number;i++){
    sum=sum+i;
    // console.log(i);
}

// console.log(sum);

function sumRange(number){
    let sum=0;
    for(i=1;i<=number;i++){
    sum=sum+i;
    console.log(i);
}
    return sum;


}

console.log(sumRange(7))