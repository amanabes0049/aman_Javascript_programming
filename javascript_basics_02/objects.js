
const sym=Symbol("key43");
let obj1={
    name:"Aman Bhadwal",
    age:"20",
    roll_no:"2733803848",
    email:"bhzjkakq@microsoft.com",
    "father's name":"rabinder singh",
    [sym]:"fhsus"
}
// console.log(obj1["father's name"]);
// console.log(obj1[sym]);
// console.log(sym);
//Object.freeze(obj1);//permanently keeping the values of all the constraints
obj1.age="45";
//console.log(obj1);
obj1["greeting"]=function(){}
  // console.log("hello i am aman");
//   let msg="hello i am aman";
//   return

//------------------------------ new content ----------------------------------------------

let tinderuser={};
tinderuser.id="39292";
tinderuser.name="christopher";
tinderuser.email="rsiaka@2889gmail.com";
//console.log(tinderuser);

let regular_user={
    email:"riwow463@yahoo.com",
    username:{
        userfullname:{
           name:"iron man 3",
           nationality:"indian"
        }
    }
}

let obj5={1:"a",2:"b"};
let obj2={3:"c",4:"d"};
let obj3={5:"e",6:"f"};
let obj4=Object.assign(obj5,obj2,obj3);  //To merge two or more than two objects we use the given function 
//console.log(obj4);
let obj6={...obj2,...obj3,...obj5};
//console.log(obj6);
//console.log(Object.keys(tinderuser)); //returns output in array form
//console.log(Object.values(tinderuser)); //returns output in array form
//console.log(Object.entries(tinderuser)); //returns output in array form

//console.log(tinderuser.hasOwnProperty('email')); //whether the given key is present or not in the specified object

console.log(tinderuser.name);
let {name}=tinderuser;
console.log(name);