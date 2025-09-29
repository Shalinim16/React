// import {useEffect, useState,react} from 'react';
 

// const Day6=()=>{
//     const[count,setCount]=useState(0);
//     useEffect (()=>{
//         console.log(`Count changes for count${count}`);
//     },[count]);


//     function alert(){
//         setCount(count+1);
//         alert(`${count}`)
//     }
//  return(
//     <>
//     <button onClick={alert}>Alert and count</button>
//     </>
//  )
// }

// import React, { useState, useEffect } from "react";

// function Day6() {
//   const [count, setCount] = useState(0);
//   const [start, setStart] = useState(false);

//   useEffect(() => {
//     console.log(" useEffect (no dependency) - runs on every render");
//   });

//   useEffect(() => {
//     console.log(" useEffect (empty dependency) - runs once on mount");
//   }, []);

//   useEffect(() => {
//     console.log(` useEffect (with [count]) - count is now ${count}`);
//   }, [count]);

//   return (
//     <div>
//       <button onClick={() => setStart(!start)}>Toggle Start (causes re-render)</button>
//       <br /><br />
//       <p>Count: {count}</p>
//       <button onClick={() => setCount(count + 1)}>Increase Count</button>
//     </div>
//   );
// }



import { useState, useEffect } from "react";

function TrafficLight() {
    const [light, setLight] = useState("red");

    useEffect(() => {
        alert(`The light is now ${light}`);
    }, [light]);

    function red(){
        setLight("red");}

    function yellow(){
        setLight("yellow");}

    function green(){
        setLight("green");}

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Traffic Light</h2>
            <button onClick={red}>Red</button>
            <button onClick={yellow}>Yellow</button>
            <button onClick={green}>Green</button>
            <p>Current Light: <b style={{ color: light }}>{light}</b></p>
        </div>
    );
}

export default TrafficLight;

 //export default Day6;












 //  console.log("Hello without delay");
//  let timer;
//  function setTimer(){
//   timer = setTimeout( ()=>{
//     console.log("Hello with delay");
//  },5000);
// }

//  function timeoutFunction(){
//     clearTimeout(timer);
//     console.log(" Hello Timeout");
//  }
//  const [count, setCount]=useState(9);

//  const showAlert = () =>{
//     setCount(()=>{
//         setCount{count}
//     })
//     alert("Hello! there is an alert");
//  }