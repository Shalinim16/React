// import { useState } from "react";
// import React from 'react';
// function Count(){
//     const[count,setcount]=useState(10);
// return(
//     <>
//     <p>Count:{count}</p>
//     <button onClick={()=>setcount(count+1)}>Increament</button>
//     <button onClick={()=>setcount(count-1)}>Decreament</button>

//     </>
// );

// }
// export default Count;

// import React from "react";
// import PropTypes from 'prop-types';
// const DisplayData=({staticData,Dynamicdata})=>{
//     return(
//         <>
//     <h2>Static Data:</h2>
//     <p>{staticData}</p>
//     <h2>Dynamic data</h2>
//     <p>{Dynamicdata}</p>
//     </>
//     );
// }
// DisplayData.propTypes={
//     staticData:PropTypes.string.isRequired,Dynamicdata:PropTypes.node.isRequired,
// }
// export default DisplayData;


import React, { useState } from 'react';

const LightSwitch=()=>{
    const[seton,setison]=useState(false);
}
const toggle=()=>{
    
}