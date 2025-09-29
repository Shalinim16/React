import React from "react";
const jsform=({sendtoparent})=>{
  const handle=()=>{
    sendtoparent("this value is transfer to parent from child.")
  }
  return(
    <>
    <h1>JSFORM </h1>
    </>
  )

}
export default jsform();