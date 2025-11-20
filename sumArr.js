let arr = [10,20,30,40];

let newArr = arr.reduce((acc,val) =>{
    return acc + val;
},0);

console.log(newArr);