let marvel=new Array("ironman","captian america","hulk");
let dc=new Array("batman","flash","blue bettle");
//let unite=marvel.push(dc);
//console.log("F-1: ",marvel.push(dc)); //new length of array not the array itself 
let unite2=marvel.concat(dc);
//console.log("F-2: ",unite2); //returns new array which is obtained through concatenation'

const all_new_heros=[...marvel,...dc,..."w99q0"];
//console.log(all_new_heros);
let an2=[1,2,3,[23,45],[1,433.,67],5];
const ran2=an2.flat(Infinity);
//console.log(ran2);

// console.log(Array.isArray(an2));// Returns boolean value (true or false)
// console.log(Array.from("aman bhadwal")); //Forms array 

console.log(Array.from({name: "fuckthenormex"})); //gives empty array (interesting case)
let sc1=100;
let sc2=200;
let sc3=300;
console.log(Array.of(sc1,sc2,sc3)); // for numbers to converting into array