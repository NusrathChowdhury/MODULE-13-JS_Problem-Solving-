// problem-11:sum and average of an Array.

let arr=[1,2,5,10]

let sum=0;

for (let i=0;i<arr.length;i++){
    console.log(arr[i])
    sum += arr[i]
}
console.log('total sum',sum)
let average=sum/arr.length
console.log('average',average)


//with function

function averageOfSum(arr){
    // let arr=[1,2,5,10]
    let sum=0;
    for (let i=0;i<arr.length;i++){
    console.log(arr[i])
    sum += arr[i]
}
let average=sum/arr.length
return average;
}
console.log(averageOfSum([5,10,15]))
console.log(averageOfSum([4,8,3]))