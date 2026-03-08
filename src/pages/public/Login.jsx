import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { loginAPI } from "../../services/allAPI";
import { jwtDecode } from "jwt-decode";
import { GoogleLogin } from '@react-oauth/google'
import { googleLoginAPI } from "../../services/allAPI";

const Login = () => {
  const [userData, setUserData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = userData;

    if (!email || !password) {
      alert("Please fill in all fields");
    } else {
      try {
        const result = await loginAPI(userData);

        if (result.status === 200) {
          sessionStorage.setItem("existingUser", JSON.stringify(result.data.user));
          sessionStorage.setItem("token", result.data.token);

          alert("Login Successful");

          setUserData({ email: "", password: "" });

          const role = result.data.user.role;
          if (role === "admin") navigate("/admin/dashboard");
          else if (role === "officer") navigate("/officer/dashboard");
          else navigate("/citizen/dashboard");

        } else {
          alert(result.response?.data?.message || "Login Failed");
        }
      } catch (err) {
        console.log(err);
      }
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
        const token = credentialResponse.credential;
        const decoded = jwtDecode(token);
        console.log("Google Data:", decoded);

        const googleUserData = {
            email: decoded.email,
            name: decoded.name,
            profilePic: decoded.picture
        };

        const result = await googleLoginAPI(googleUserData);

        if (result.status === 200) {
            sessionStorage.setItem("existingUser", JSON.stringify(result.data.user));
            sessionStorage.setItem("token", result.data.token);

            alert("Google Login Successful! 🎉");
            
            const role = result.data.user.role;
            if (role === "admin") navigate("/admin/dashboard");
            else if (role === "officer") navigate("/officer/dashboard");
            else navigate("/citizen/dashboard");
        }
    } catch (err) {
        console.error("Google Login Error:", err);
        alert("Google Authentication Failed");
    }
};
  return (
    <div className="min-h-screen bg-[#F4F4F4] text-[#0C0502] font-sans antialiased flex flex-col">
      <section className="flex-grow grid grid-cols-1 lg:grid-cols-12 overflow-hidden">

        <div className="hidden lg:block lg:col-span-5 bg-[#0C0502] relative overflow-hidden">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvOrfskcYikKYuKpwEGSJTcoGxtuxwU3Fx0w&s"
            className="w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity scale-110"
            alt="City Infrastructure"
          />
          <div className="absolute inset-0 p-16 flex flex-col justify-between z-10">
            <span className="text-[10px] tracking-[0.5em] text-white/50 uppercase font-bold">
              Access Platform — 2.0
            </span>
            <div>
              <h2 className="text-5xl text-white font-serif leading-none tracking-tighter italic">
                The future is <br /> seamless.
              </h2>
              <p className="mt-6 text-white/40 text-xs tracking-widest leading-relaxed max-w-xs uppercase">
                Securely managing the digital fabric of modern urban life.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 bg-[#A75020]/10 mix-blend-multiply pointer-events-none"></div>
        </div>

        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center px-8 lg:px-24 py-20 bg-white lg:bg-[#F4F4F4]">
          <div className="w-full max-w-md">

            {/* Header */}
            <header className="mb-16">
              <span className="text-[10px] text-[#A75020] font-mono mb-2 block uppercase tracking-widest">Identify Yourself</span>
              <h1 className="text-5xl font-serif tracking-tighter italic">Welcome Back</h1>
            </header>

            <form className="space-y-12" onSubmit={handleSubmit}>
              {/* EMAIL */}
              <div className="relative group">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-[#A75020] transition-colors">
                  Email Address
                </label>
                <input
                  value={userData.email}
                  onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                  type="email"
                  className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-[#A75020] transition-all text-sm font-light placeholder:text-gray-300"
                  placeholder="name@city-digital.gov"
                />
              </div>

              {/* PASSWORD */}
              <div className="relative group">
                <div className="flex justify-between items-center mb-0">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-[#A75020] transition-colors">
                    Password
                  </label>
                  <Link to="/forgot" className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
                    Forgot?
                  </Link>
                </div>
                <input
                  type="password"
                  value={userData.password}
                  onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                  className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-[#A75020] transition-all text-sm font-light placeholder:text-gray-300"
                  placeholder="••••••••"
                />
              </div>

              {/* ACTION */}
              <div className="pt-6 flex flex-col sm:flex-row items-center gap-8">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-12 py-5 bg-[#0C0502] text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-[#A75020] transition-all duration-500 flex items-center justify-center gap-3"
                >
                  Enter Portal <HiArrowRight className="text-lg" />
                </button>

                <p className="text-[11px] text-gray-500 tracking-wide">
                  New here?{" "}
                  <Link to="/register" className="text-black font-bold border-b border-black pb-0.5 hover:text-[#A75020] hover:border-[#A75020] transition-all">
                    Request Account
                  </Link>
                </p>
              </div>
            </form>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => alert("Google Login Failed")}
              useOneTap
              theme="outline"
            />

            {/* Footer */}
            <footer className="mt-32 border-t border-black/5 pt-8">
              <p className="text-[9px] uppercase tracking-[0.4em] text-gray-300 leading-loose">
                Authorized access only. All interactions are logged and encrypted using city-grade security protocols.
              </p>
            </footer>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;