import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"

function Login({ setIsLoggedIn }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo admin account
    const adminEmail = "admin@gmail.com";
    const adminPassword = "123456";

    if (
      email === adminEmail &&
      password === adminPassword
    ) {
      localStorage.setItem("isLoggedIn", "true");

      setIsLoggedIn(true);

      navigate("/admin");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="login-page">

      <div className="login-box">

        <h1>Admin Login</h1>

        <p className="login-subtitle">
          Login to access the Admin Portal
        </p>

        <form onSubmit={handleLogin}>

          <div className="login-group">

            <label>Email</label>

            <input
              type="email"
              placeholder="admin@gmail.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>


          <div className="login-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

          </div>


          <button
            type="submit"
            className="login-submit"
          >
            Login
          </button>

        </form>


        <button
          className="back-home"
          onClick={() => navigate("/")}
        >
          ← Back to Blog
        </button>


        <div className="demo-account">

          <p>Demo Account</p>

          <span>
            Email: admin@gmail.com
          </span>

          <span>
            Password: 123456
          </span>

        </div>

      </div>

    </div>
  );
}

export default Login;