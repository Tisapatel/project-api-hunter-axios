import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // 👉 added
import { FaEnvelope, FaLock } from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import logo from "../../../assets/images/logo.png";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(
        `http://localhost:3000/users?email=${formData.email}&password=${formData.password}`
      );

      if (res.data.length > 0) {
        localStorage.setItem("userLogin", "true");
        localStorage.setItem("userRole", "user");
        localStorage.setItem("currentUser", JSON.stringify(res.data[0]));
        navigate("/", { replace: true });
      } else {
        alert("Invalid User Email or Password!");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="login-wrapper d-flex align-items-center justify-content-center">
      <div className="decorative-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
      </div>

      <div className="login-card shadow p-4 bg-white rounded">
        <div className="text-center mb-4">
          <img src={logo} width="60" alt="logo" />
          <h3 className="mt-2 fw-bold">User Login</h3>
          <p className="text-muted">Please Sign in to Continue</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="form-label fw-semibold">Email</label>
          <div className="input-group mb-3">
            <span className="input-group-text bg-white"><FaEnvelope /></span>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter Email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <label className="form-label fw-semibold">Password</label>
          <div className="input-group mb-3">
            <span className="input-group-text bg-white"><FaLock /></span>
            <input
              type={showPass ? "text" : "password"}
              name="password"
              className="form-control"
              placeholder="Enter Password"
              required
              value={formData.password}
              onChange={handleChange}
            />
            <span
              className="input-group-text bg-white"
              style={{ cursor: "pointer" }}
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <AiFillEyeInvisible /> : <AiFillEye />}
            </span>
          </div>

          <button type="submit" className="login-btn w-100 py-2">Sign In</button>

          <p className="text-center mt-3">
            Don't have an account?{" "}
            <span onClick={() => navigate("/register")} style={{ color: "#0d6efd", cursor: "pointer", fontWeight: "500" }}>
              Register
            </span>
            <br />
            Are you Admin?{" "}
            <span onClick={() => navigate("/admin-login")} style={{ color: "#0d6efd", cursor: "pointer", fontWeight: "500" }}>
              Click here to login as Admin
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
