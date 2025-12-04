import React from 'react'
import logo from "@/assets/images.png"
const SignUp = () => {
  return (

    <div>

            
    <div className="w-full mt-10 bg-gray-50 flex items-center justify-center px-4">
  <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-10 border border-gray-200">

    {/* Logo + Title */}
    <div className="flex items-center gap-3 mb-8">
      <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
       <img src={logo} alt="" />
      </div>
      <h1 className="text-3xl font-bold text-gray-900">Crane Monitor</h1>
    </div>

    {/* Email */}
    <label className="block text-gray-700 font-semibold mb-1">Email</label>
    <input
      type="email"
      placeholder="user@test.com"
      className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    {/* Password */}
    <label className="block text-gray-700 font-semibold mb-1">Password</label>
    <input
      type="password"
      placeholder="••••••••"
      className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-7 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    {/* Button */}
    <button className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition">
      Sign In
    </button>

  </div>
</div>

    </div>


   
  )
}

export default SignUp