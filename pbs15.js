//problem 15:return all the even numbers ,then their sum


/*let arr = [10, 20, 50, 150, 6, 7, 9, 11, 23]
let evennumbers = []


for (let i = 0; i < arr.length; i++) {
    
    if (arr[i] % 2=== 0) {
        // console.log(arr[i])
        evennumbers.push(arr[i])
    }
}
console.log(evennumbers)
let sum =0
for(let key of evennumbers){
    console.log(key)
    sum += key

}
console.log(sum)*/



//with function
let arr = [10, 20, 50, 150, 6, 7, 9, 11, 23]
function getevennumb(arr) {
    let evennumbers = []


    for (let i = 0; i < arr.length; i++) {

        if (arr[i] % 2 === 0) {
            // console.log(arr[i])
            evennumbers.push(arr[i])
        }

    }
    return evennumbers
}
// console.log(evennumbers)

function getsum(arr) {
    let sum = 0
    for (let key of evennumbers) {
        console.log(key)
        sum += key

    }
    return sum;
}

console.log(getevennumb(arr))

let evennumbers=getevennumb(arr)
let sum=getsum(evennumbers)
console.log(sum)