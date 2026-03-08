import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { registerAPI } from "../../services/allAPI";

const Register = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Citizen" // Default role
  });

  const navigate = useNavigate();

  // 2. Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  // 3. Handle Form Submission
  const handleRegister = async (e) => {
    e.preventDefault();
    const { name, email, password, role } = userData;

    if (!name || !email || !password || !role) {
      alert("Please fill in all fields to proceed.");
    } else {
      try {
        const result = await registerAPI({
          ...userData,
          role: role.toLowerCase()
        });

        // Check for success status (200 or 201)
        if (result.status === 201 || result.status === 200) {
          // Use result.data.username (a string) instead of the whole object
          alert(`Welcome ${result.data.name}! Registration successful.`); 
          setUserData({ name: "", email: "", password: "", role: "Citizen" });
          navigate("/login");
        } else {
          // Extract the specific error message string
          const errorMessage = result.response?.data?.message || "Registration failed. Please try again.";
          alert(errorMessage); 
        }
      } catch (err) {
        console.error("Registration Error:", err);
        alert("An unexpected error occurred.");
      }
    }
  };

  return (
    <div className="bg-[#F4F4F4] text-[#0C0502] font-sans antialiased min-h-screen flex flex-col">

      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12">
        <div className="hidden lg:block lg:col-span-4 bg-[#0C0502] relative overflow-hidden">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvOrfskcYikKYuKpwEGSJTcoGxtuxwU3Fx0w&s" 
            className="w-full h-full object-cover grayscale opacity-40 mix-blend-screen" 
            alt="City Texture"
          />
          <div className="absolute inset-0 p-16 flex flex-col justify-end">
             <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold mb-4">
                Step 01 — Identity
             </span>
             <h2 className="text-4xl text-white font-serif italic leading-tight tracking-tighter">
                Become a part of <br /> the digital fabric.
             </h2>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-8 flex flex-col justify-center px-8 lg:px-32 py-24 bg-white">
          <div className="max-w-xl w-full">
            
            <header className="mb-16">
              <h1 className="text-5xl font-serif tracking-tighter mb-4">Create Account</h1>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">
                Join 50,000+ citizens in a smarter city.
              </p>
            </header>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10" onSubmit={handleRegister}>
              
              {/* FULL NAME */}
              <div className="relative group md:col-span-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-[#A75020] transition-colors">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={userData.name}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-[#A75020] transition-all text-sm font-light placeholder:text-gray-300"
                  placeholder="e.g. Julian Seiko"
                />
              </div>

              {/* EMAIL */}
              <div className="relative group">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-[#A75020] transition-colors">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={userData.email}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-[#A75020] transition-all text-sm font-light placeholder:text-gray-300"
                  placeholder="name@domain.com"
                />
              </div>

              {/* ROLE SELECTION */}
              <div className="relative group">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-[#A75020] transition-colors">
                  Register As
                </label>
                <select
                  value={userData.role}
                  name="role"
                  onChange={handleInputChange}
                  className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-[#A75020] transition-all text-sm font-light appearance-none"
                >
                  <option>Citizen</option>
                  <option>Officer</option>
                  <option>Admin</option>
                </select>
              </div>

              {/* PASSWORD */}
              <div className="relative group md:col-span-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-[#A75020] transition-colors">
                  Security Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={userData.password}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-[#A75020] transition-all text-sm font-light placeholder:text-gray-300"
                  placeholder="••••••••••••"
                />
              </div>

              {/* SUBMIT AREA */}
              <div className="md:col-span-2 pt-10 flex flex-col sm:flex-row items-center justify-between gap-8">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-12 py-5 bg-[#0C0502] text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-[#A75020] transition-all duration-700 flex items-center justify-center gap-4"
                >
                  Complete Registration <HiArrowRight />
                </button>

                <p className="text-[11px] text-gray-500 tracking-wide">
                  Already registered?{" "}
                  <Link to="/login" className="text-black font-bold border-b border-black pb-1 hover:text-[#A75020] hover:border-[#A75020] transition-all">
                    Sign In
                  </Link>
                </p>
              </div>
            </form>

            <footer className="mt-24 pt-8 border-t border-black/5">
                <p className="text-[9px] uppercase tracking-[0.3em] text-gray-300 leading-relaxed max-w-sm">
                    By registering, you agree to our Digital Governance Terms and Privacy Standards for secure data handling.
                </p>
            </footer>
          </div>
        </div>
      </main>

    </div>
  );
};

export default Register;