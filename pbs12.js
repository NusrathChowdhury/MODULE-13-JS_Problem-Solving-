// problem 12: filter numbers greater then a value

let arr = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
let value = 45;

let filterArray = []

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i])
    if (arr[i] > value) {
        filterArray.push(arr[i])
    }
}

// /console.log(filterArray)

//with function

function getfilterd(arr,value) {
    // let value = 45;

    let filterArray = []

    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i])
        if (arr[i] > value) {
            filterArray.push(arr[i])
        }
    }
    return filterArray
}

console.log(getfilterd([10, 20, 30, 40, 50, 60, 70, 80, 90, 100],65))