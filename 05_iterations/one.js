//for 

// for(let i=0;i<=10;i++){
//     const e=i;
//     console.log(e);
// }

// for(let i=1;i<=10;i++){
//     console.log(`outer loop value : ${i}`);
//     for(let j=1;j<=10;j++){
//         console.log(`${i}*${j} = ${i*j}`);
//     }
// }

// let myarry=["flash","batman","superman"]
// console.log(myarry.length);
// for(let idx=0;idx<myarry.length;idx++){
//     let e=myarry[idx];
//     console.log(`The Element is : ${e}`);
// }

for(let i=0;i<11;i++){
    if(i==6){
        console.log(i-1);
        continue;
      //  break;
    }
    console.log(i+1);
}