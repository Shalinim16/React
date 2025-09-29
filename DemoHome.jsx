// import React from "react";
// const DemoHome=()=>{

//     function print(e){
//         console.log(e); 
//         console.log("Hello");
//     }

//     function prin1t(user){
//         console.log("Welcome "+user);
//     }
    
//     return(
//         <>
//         <button onClick={print}>Click</button>
//         <button onClick={()=>{prin1t("Velin")}}>Click Me</button>
//         </>
//     )
// }

// export default DemoHome;

// import React, { useState } from "react";

// const Counter=()=>{
//     const[count,setcount]=useState(0);

//     function Increment(){
//         setcount(count+1);
//     }

//     function Decrement(){
//         setcount(count-1);
//     }

//     return(
//         <>
//         <p>Count:{count }</p>
//     <button onClick={Increment}>Increment</button>
//     <button onClick={Decrement}>Decrement</button>

//     </> 
//     )

// }

// export default Counter;


import React, { useState } from "react";

function Render(){
const[count,setcount]=useState(0);
 function Increment(){
    setcount(count+1);
 }

    return(
        <>
        <p>Count:{count}</p>
        <button onClick={Increment}>Increament</button>

        {count>=10?(<p>Greater than 10</p>):(<p>Less than 10</p>)}
        </>
    )
}

export default Render