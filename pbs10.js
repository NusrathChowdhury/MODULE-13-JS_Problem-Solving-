// problem-10: find the  smallest value 

function smallestnumb(arr) {
    let smallest = arr[0];
    for (let i = 1; i < arr.length; i++) {
        let currentelement = arr[i];
        if (currentelement < smallest) {
            smallest = currentelement
        }
        // console.log('current element',currentelement)
    }
    return smallest;

}
console.log(smallestnumb([250, 750, 150, 26, 89,1]))