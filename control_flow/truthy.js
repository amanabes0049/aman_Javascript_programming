//let username="aman@abes";
//let username=""; 
let username=[];
// if(username){
//     console.log(`user found!!`);
// }
// else{
//     console.log(`dont have username`);
// }
// falsy values

// false,0,-0,bigint 0n,"",null,undefined,NaN

// truthy values

//"0",'false'," ",[],{},function(){};

// let emptyobj={};
// if(Object.keys(emptyobj).length===0){  //to check no. of elements of object
//     console.log("object is empty");
// }
// if(username.length===0){  //to check no. of elements of array
//     console.log("array is empty");
// }

//Nullish Coalescing Operator (??) : null undefined
let v1;
v1=5??10;
console.log(v1);
v1=undefined??15;
console.log(v1);
v1=null??10??35;
console.log(v1);
let v2=null??11;
console.log(v2);
