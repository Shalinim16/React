import React from "react";

const office = {
  Name:"AAA",
  Role:"Software Engineer",
  Salary:46000,
  Working_Hour:8,
  Increament:5000
 }
 
// // let collection=["Java","C++","Python"];
// // console.log(collection[2]);

// // let values=[1,2,3,4,5,6,7,8,9,10];
// // let answers=values.map(x=>x%2);
// // for(let i=0;i<values.length;i++){
// //   if(answers[i]==1){
// //     console.log("Odd");
// //   }else{
// //   console.log("Even");
// //   }
// // }

// // let valreduce=[1,2,3,4,5,6,7,8];
// // let redvalue=valreduce.reduce((a,b)=>a*b,2);
// // console.log(redvalue);



//let copy={...car};
//console.log(copy);

// // let val=[1,2,3,4,5,6,7,8];
// // let valans=val.reduce((a,b)=>a>b?a:b);
// // console.log(valans);

// // console.log("Hello");
// // setTimeout( ()=>{
// //   console.log("Hello with delay");
// // },5000)



// // let api="";


// // let city="chennai";

// // fetch('https://api.nettoolkit.com/v1/account/test-api-keys')
// // .then(response=>response.json())
// // .then(res=>console.log(res))





// fetch('https://jsonplaceholder.typicode.com/users')
// .then(res => {
//   if(!res.ok){
//     console.log("Response failed");
//   }
//   return res.json();
// }).then(data=>console.log(data))
// .catch(err=>console.log("Error:",err))
// .finally(() =>console.log("Task completed"));


// // let value=[1,2,3,4,5,6,7,8,9];
// // let filtered=value.filter(x=>x%2===0);
// // console.log(filtered);


console.log(office);

 const Office = () => {
  return (
    <div>
      The name of the staff  is is {office.Name} with the role {office.Role} with the salary {office.Salary} with Increament
       of {office.Increament} and Working Hour {office.Working_Hour}
    </div>
  );
 }

export default React;
