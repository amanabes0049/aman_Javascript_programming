const mynums=[1,2,3];
const myTotal=mynums.reduce(function(acc,currval){
   // console.log(`acc: ${acc} and currval: ${currval}`);
    return acc+currval;
},3);
//console.log(myTotal);

const final=mynums.reduce((acc,currval)=>{
   // console.log(`acc : ${acc} and currval : ${currval}`);
    return acc+currval;
},0)
//console.log(final);

const shopping_cart=[{
    itemname:"js course",
    price:2999
},
{
    itemname:"py course",
    price:999
},{
    itemname:"mobile dev course",
    price:5999
},{
    itemname:"data science course",
    price:12999
}]
let sc=shopping_cart.reduce((acc,item)=>{
    return acc+item.price;
},0)
console.log(sc);