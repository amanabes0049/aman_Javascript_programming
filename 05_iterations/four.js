//for in loop
let obj={js:"javascript",
    cpp:"c++",
    rb:"ruby",
    swift:"swift by apple"
}
for(let key in obj){
  //  console.log(`key - ${key} and ${obj[key]}`);
}
let prog=["js","rb","py","java","cpp"];
for(const key in prog){
    console.log(`index is ${key} and element is ${prog[key]}.`);
}
//Object and arrays are iterable but maps are not iterable though do not show an error.