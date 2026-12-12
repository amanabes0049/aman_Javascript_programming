// for of loop
//["","",""]
//[{},{},{}]
// const arr=[1,2,3,4,5]
// for(const num of arr){
//     console.log(num);
// }
const greetings="hello world"
for(const greet of greetings){
    //console.log(`each char is ${greet}`);
}
const a=new Map();
a.set('in','india');
a.set('usa','united states of america');
a.set('aus','australia');
a.set('fr','france');
//console.log(a);

for(const key of a){
    console.log(key);
}
for(const [key,value] of a){
    console.log(`${key} :- ${value}`);
}
//Objects are not iterable but array and maps are iterable
