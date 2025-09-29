import React, { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cPassword, setCPassword] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState({});
  
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleSubmit = (e) => {
    e.preventDefault();

    let newError = {};

    if (!name) {
      newError.name = "Name is required";
    } else if (name.length <= 3) {
      newError.name = "Name must be greater than 3 characters";
    }

    if (!email) {
      newError.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newError.email = "Email is not valid";
    }


    if (!password) {
      newError.password = "Password is required";
    } else if (password.length <= 8) {
      newError.password = "Password must be greater than 8 characters";
    }

    
    if (password !== cPassword) {
      newError.passwordConfirm = "Password does not match";
    }

    
    if (!age) {
      newError.age = "Age is required";
    } else if (isNaN(age) || age <= 18) {
      newError.age = "Age must be greater than 18";
    }

    setError(newError);

    if (Object.keys(newError).length === 0) {
      alert("Login Successful ");
    }
  };

  
  const handleReset = () => {
    setName("");
    setEmail("");
    setPassword("");
    setCPassword("");
    setAge("");
    setError({});
  };

  
  const handleCancel = () => {
    alert("Login Cancelled ");
    handleReset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login Form</h2>

      
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />
      {error.name && <p style={{ color: "red" }}>{error.name}</p>}

      
      <input
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />
      {error.email && <p style={{ color: "red" }}>{error.email}</p>}

      
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />
      {error.password && <p style={{ color: "red" }}>{error.password}</p>}

     
      <input
        type="password"
        placeholder="Confirm Password"
        value={cPassword}
        onChange={(e) => setCPassword(e.target.value)}
      />
      <br /><br />
      {error.passwordConfirm && (
        <p style={{ color: "red" }}>{error.passwordConfirm}</p>
      )}

      
      <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <br /><br />
      {error.age && <p style={{ color: "red" }}>{error.age}</p>}

      
      <button type="submit">Login</button>
      <button type="button" onClick={handleReset} style={{ marginLeft: "10px" }}>
        Reset
      </button>
      <button type="button" onClick={handleCancel} style={{ marginLeft: "10px" }}>
        Cancel
      </button>
    </form>
  );
}

export default Register;
