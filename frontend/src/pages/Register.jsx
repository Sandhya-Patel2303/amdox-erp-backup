import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/authService";
import "./Login.css";

function Register() {

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [role,setRole]=useState("employee");

  const navigate=useNavigate();

  const handleRegister=async(e)=>{

    e.preventDefault();

    try{

      await registerUser({
        name,
        email,
        password,
        role
      });

      alert("Registration Successful");

      navigate("/");

    }
    catch(error){

      console.log(JSON.stringify(error.response.data.errors, null, 2));

      alert(
        error?.response?.data?.message ||
        "Registration Failed"
      );

    }
  };

  return (

    <div className="login-container">

      <div className="login-card">

        <h1>Amdox ERP</h1>
        <p>Create your account</p>

        <form onSubmit={handleRegister}>

          <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          />

          <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          />

          <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          />

          <select
          value={role}
          onChange={(e)=>setRole(e.target.value)}
          >

            <option value="employee">
              Employee
            </option>

            <option value="admin">
              Admin
            </option>

          </select>

          <button type="submit">
            Register
          </button>

        </form>

        <p>
          Already have account?
          <Link to="/"> Login</Link>
        </p>

      </div>

    </div>

  );
}

export default Register;