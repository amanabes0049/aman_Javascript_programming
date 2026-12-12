// Primitive datatypes - 7 types: String,number,boolean,null,undefined,symbol,bigint
const score=100;
const scorevalue=100.5;
const isloggedin=true;
const id=Symbol('1234');
const anotherid=Symbol('1234');

//console.log(id===anotherid);
let bignumber=345493990920249995n;
//console.log(typeof(bignumber));
//console.log(bignumber);

//type of variable which has 'null' value is 'OBJECT'

//Non - primitive(Refernce) datatypes - 3 types: Array, objects, functions

const heros=["iron man","captain america","hulk"];
//console.log(typeof(heros));
//console.log(heros);
let myobj={
    name:"aman",
    age:"20"
};
//console.log(typeof(myobj));
//console.log(myobj);
let myfunction=function(){
  console.log("hello world");
}
//console.log(typeof(myfunction));
// myfunction;//data_type
// myfunction();//output

// ------------memory--------------

//Stack(Primitive) and Heap(Non - Primitive)

let myname="aman bhadwal";
let nickname=myname;

nickname="hey pookie";
console.log(myname);
console.log(nickname);
let user_one={
    email:"one@gmail.com",
    id:1
};
let user_two=user_one;
user_two.email="two@gmail.com";
console.log(user_one.email);
console.log(user_two.email);
