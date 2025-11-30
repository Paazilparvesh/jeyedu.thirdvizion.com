import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import illustratorImage from "/src/assets/loginIlustrator1.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  const navigate = useNavigate();

  const validateInputs = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) newErrors.email = "Email is required";
    else if (!emailRegex.test(email)) newErrors.email = "Enter a valid email";

    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (!validateInputs()) return;

    // FRONTEND ONLY LOGIN LOGIC
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", email.split("@")[0]); // simple name
    setSuccessMsg("Login Successful!");

    setTimeout(() => {
      navigate("/student");
    }, 800);
  };

  return (
    <div className="min-h-screen w-full bg-[#fff4e6] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl flex flex-col md:flex-row overflow-hidden">

        {/* Left Side */}
        <div className="w-full md:w-1/2 bg-[#fffaf5] p-10 hidden md:flex flex-col justify-center">
          <div className="flex items-center mb-4">
            <div className="w-4 h-4 bg-orange-400 rounded-full mr-2" />
            <span className="font-bold text-lg text-[#a05a00]">JEY Edu</span>
          </div>

          <h1 className="text-5xl font-bold text-[#a05a00] mb-6 leading-snug">
            Unlock Your <br />
            <span className="text-[#ff7f50]">Performance</span>
          </h1>

          <img src={illustratorImage} className="w-full max-w-md mx-auto" />
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-orange-600 mb-4">
            Welcome to JET LMS
          </h2>

          <p className="text-gray-600 mb-6">Unlock Your Performance</p>

          {successMsg && <p className="text-green-600 mb-2">{successMsg}</p>}
          {errors.api && <p className="text-red-600 mb-2">{errors.api}</p>}

          {/* Email */}
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-md px-4 py-2 mb-2"
            placeholder="yourname@email"
          />
          {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}

          {/* Password */}
          <label className="mt-4">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-md px-4 py-2 mb-2 pr-10"
            />
            <span
              className="absolute top-3 right-3 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>
          {errors.password && <p className="text-red-600 text-sm">{errors.password}</p>}

          <div className="text-right text-xs mb-6">
            <button className="text-[#ff7f50]">Forgot password?</button>
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-[#ff7f50] text-white py-2 rounded-md hover:bg-[#e76830]"
          >
            Login
          </button>

          <p className="text-sm text-center text-gray-600 mt-6">
            Don’t have an account?
            <Link to="/login" className="text-[#ff7f50] ml-2">Register</Link>
          </p>

          <p className="text-xs text-center text-gray-400 mt-6">©2025 all rights reserved</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
