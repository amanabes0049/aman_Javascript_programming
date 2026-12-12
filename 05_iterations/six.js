// const arry=["as","ai","aw","ae","aq"];
// const values=arry.forEach((item)=>{
//     //console.log(item);
//     return item;
// })
// console.log(values); // Does not return values to the variable "value"..

let mynums=[1,2,3,4,5,6,7,8,9,10];
const newnums=mynums.filter((num)=>{
    if(num>4){
       // return num;
    }
})
//console.log(newnums); // Filter method is used to return values to the variable from the sequence ..
// Alternative way to get the above result
const numb=[];
mynums.forEach((num)=>
{
    if(num>4){
      numb.push(num);
    }
})
//console.log(numb);
let students = [
    { name: "Aman", age: 19, marks: 90 },
    { name: "Rahul", age: 20, marks: 85 },
    { name: "Priya", age: 19, marks: 95 }
];

let num=students.filter((item)=>{
    return item.age>19;
})
//console.log(num);

let mynum=[1,2,3,4,5,6,7,8,9,10];
let newnumb=mynum.map((num)=>{
    return num+10;
})
//console.log(newnumb);
let newdash=mynum.map((num)=>num*10).map((num)=>num+1).filter((num)=>num>30);
console.log(newdash);