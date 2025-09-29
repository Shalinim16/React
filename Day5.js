import React from "react";
import {useState} from "react";

// let arr=[1,2,3,4,5,6,7,8];
// let sliced=arr.slice(2,4);
// console.log(sliced);

// let fruits=['apple','banana','dates','grapes','mango','cheery','stawberry','kiwi'];
// let slices=fruits.slice(3,7);
// console.log(slices);
// console.log(fruits);



function State(){
const[count,setCount]=useState(9);
function clickable(){
setCount(count+1);
}
return(
    <>
    <h1>{count}</h1>
    <button onClick={clickable}>Click</button>
    </>
)
}


export default State;