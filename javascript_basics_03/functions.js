function myname(){
//     console.log('h');
//     console.log('i');
//     console.log('t');
//     console.log('e');
//     console.log('s');
//     console.log('h');
}
myname();
function add_two_numbers(a,b){
    //console.log(a+b);
    console.log("AMAN BHADWAL");
    return a+b;
}
//add_two_numbers(3,7);
//let result=add_two_numbers(3,7);
//console.log("Result : ",result); //It will print return type value and command under console log.....
function login_user_message(username){
    if(username===undefined){
        console.log("Please enter the username");
        return;
    }
    else{
        return (`The username entered in is ${username}`);
    }
}
//console.log(login_user_message());
//console.log(login_user_message("aman singh bhadwal"));

//function calculateprice(val1,val2,...num1){
    //return num1;
//}

function calculateprice(...num2){
    return num2;
}
//console.log(calculateprice(92,100,108,116,124,132,140,148,156,164,172,180));

let user={
    username:"askdkisiiidddi",
    price:"7000000000"
}
function handleobject(anyobject){
    console.log(`the username is ${anyobject.username} and price used is ${anyobject.price}`);
}
//handleobject(user);
myarray=[100,90,110,80,120,70,130];
function printarray(anyarray){
    return anyarray[1];
}
console.log("Array is : ",printarray(myarray));
