// problem-9: find the largest smallest value 

// let arr=[45,85,5,6,78,12,56,7500];

// let largest=arr[0];
// for (let i=1;i<arr.length;i++){
//     let currentelement=arr[i];
//     if(currentelement>largest){
//         largest=currentelement
//     }
//     console.log('current element',currentelement)
// }
// console.log('bigest one is:',largest)

//with function
function largestnumb(arr) {
    let largest = arr[0];
    for (let i = 1; i < arr.length; i++) {
        let currentelement = arr[i];
        if (currentelement > largest) {
            largest = currentelement
        }
        // console.log('current element',currentelement)
    }
    return largest;

}
console.log(largestnumb([250, 750, 150, 26, 89]))