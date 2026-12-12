a=600;
if(true){
    let a=30;
    const b=40;
    var c=50;
   //console.log("value of INNER a : ",a);
}
//console.log(a); not defined 
//console.log(b); not defined
//console.log(c); //this will print the value of c as c is defined under 'IF' block
//console.log(a); //Global variable outside the 'IF' block

function one(){
    let username="aman bhadwal";
    function two(){
       let website="jivi script";
        console.log(username);
        console.log(website);
    }
   // console.log(website); not working because variable is defined under its inner function only.
    two();
}
//one();

if(true){
    let username="aman bhadwal";
    if(username==="aman bhadwal"){
        let website=" google.com";
        //console.log(username+website);
    }
}
//console.log(add_one(5)); //can access beacuse it is accessing function directly...
function add_one(num){
    return num+1;
}

//console.log(add_two(7)); //can't access because variable is defined under the given function...
let add_two=function(num){
    return num+1;
}

let cred={
    username:"aman bhadwal",
    price:Infinity,
    message:function(){
        console.log(`${this.username} is just logged into the portal.`)
        console.log(this);
    }
}
//cred.message();

//________IMPORTANT POINT - GLOBAL OBJECT IN BROWSER IS WINDOW OBJECT_____________
// cred.username="dinesh";
// cred.message();
// console.log(this);

function chai(){
   // let user="lenovo and dell";
    console.log(this.user); //Not giving output because it does not work inside the function.....
    console.log(this); //This will give output about the node engine......... when we write it inside the function
}

//chai();

let addtwo=(n1,n2)=>{
    return n1+n2;
}
let add1=(n1,n2)=>(n1+n2);
// console.log(addtwo(2,8));
// console.log(add1(3,7));
