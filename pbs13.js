// problem 13: loop through an Object properties

let monitor={
    color:'Black',
    brand:'LG',
    display:'extraBig',
    size:'ninteen'
};

console.log(monitor['color'])  //bracket notation
console.log(monitor.brand)  //dot notation

for (let key in monitor){
    console.log(key, ': ',monitor[key]);
}

//using key method
let Objkey=Object.keys(monitor)
console.log(Objkey)

for( let i=0;i<Objkey.length;i++){
    let key =Objkey[i]
    console.log(key,': ',monitor[key])
}