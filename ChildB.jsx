import React, { useContext } from "react";
import { UserContext } from "./App";
import useCounter from "./useCounter";

function ChildB() {
  const { count, increment, decrement, reset } = useCounter();
  const user = useContext(UserContext);

  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={increment}>Increment ({count + 1})</button>
      <button onClick={decrement}>Decrement ({count - 1})</button>
      <button onClick={reset}>Reset</button>

      <h1>This is Child B</h1>
      <h2>Welcome, {user}</h2>
    </>
  );
}

export default ChildB;
