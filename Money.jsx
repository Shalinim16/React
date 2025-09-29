import React, { useState } from "react";

function Money() {
  const [amount, setAmount] = useState("");
  const [amounts, setAmounts] = useState([]);

  const addAmount = () => {
    if (amount === "") return;
    setAmounts([...amounts, Number(amount)]);
    setAmount("");
  };

  const deleteAmount = (index) => {
    setAmounts(amounts.filter((_, i) => i !== index));
  };

  const total = amounts.reduce((sum, val) => sum + val, 0);

  return (
    <div>
      <h2>Amount Calculator</h2>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={addAmount}>Add</button>

      <ul>
        {amounts.map((val, index) => (
          <li key={index}>
            {val} <button onClick={() => deleteAmount(index)}>Delete</button>
          </li>
        ))}
      </ul>

      <h3>Total: {total}</h3>
    </div>
  );
}

export default Money;
