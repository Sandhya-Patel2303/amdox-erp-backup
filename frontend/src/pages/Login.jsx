import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    
    try {
  const response = await loginUser({
    email,
    password,
  });

  const user = response.data.data.user;

  localStorage.setItem(
    "token",
    response.data.data.accessToken
  );

  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );

  alert("Login Successful");

  if (user.role === "admin") {
    navigate("/dashboard");
  } else {
    navigate("/employee-dashboard");
  }

} catch (error) {

      alert(
        error?.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>Amdox ERP</h1>
        <p>Welcome back! Login to continue</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;