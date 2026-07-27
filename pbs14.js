//problem 14: you are a given an object containing information about studetnt.

let student={
    name:'fnc',
    age:24,
    uni:'NEUB',
    dept:'CSE'
};

function objOperation(obj){
    for(let key in obj){
        console.log(key)
    }
    for(let key in obj){
        console.log(obj[key])
    }
    for(let key in obj){
        console.log(key,': ',obj[key])
    }
    let objkeycount=Object.keys(obj) ///make array of object
    console.log(objkeycount.length)

    let hasemail=obj.hasOwnProperty('email')
    console.log(hasemail)
} 

objOperation(student)