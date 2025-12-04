import React from 'react'
import monitor from "../../assets/monitor.png";
import logo from "@/assets/images.png"
import { NavLink } from 'react-router-dom';
import './Navbar.css'
const Navbar = () => {
  return (

 
    <div className=' bg-white '>

      {/* First Div navbar */}
     <div className='w-full shadow py-4 sticky top-0 z-50 bg-white'>
  <div className='mx-auto w-[1080px] flex justify-between'>
    
    {/* Left Section */}
    <div className='flex'>
      <img className='w-[50px]' src={logo} alt="" />
      <div className='ml-1'>
        <p className='text-xl font-semibold'>Crane Monitor</p>
        <p className='text-sm text-gray-500'>Welcome, Jon Due</p>
      </div>
    </div>

    {/* Right Section */}
    <div className='flex gap-5 mt-2 relative'>
      <img className='w-10 h-10' src="images/bell2.png" alt="" />
      <div className='w-2 h-2 bg-red-500 rounded-full absolute top-1 right-14'></div>
      <NavLink to="/signup" ><img className='w-7 h-7 mt-1' src="images/login.png" alt="" /></NavLink>
    </div>

  </div>
</div>


      {/* second div */}
      <div className='container-2 mt-6  border  p-8 rounded-md mx-auto w-[1200px] justify-between flex '>

        <div className='right-section ml-5 '>
          <h1 className='font-semibold text-xl '>PUNE-002</h1>

          <div className='flex text-gray-600'>

            <div className='w-2 h-2 bg-green-500 rounded-lg mt-4'></div>
            <p className='mt-2 ml-1'>Operational . Last update: 2 mins ago</p>

          </div>

          <p className='text-sm text-gray-500 mt-1'>Asset Code: 8476544276896354</p>

        </div>

        <div className='left '>


          <div class="flex items-center gap-3">

            {/* <!-- Left Calendar Icon --> */}
            <div class="text-gray-500 ">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />
              </svg>
            </div>

            {/* <!-- Input Box --> */}
            <div class="flex items-center justify-between w-40 px-3 py-2 border rounded-xl shadow-sm bg-white">

              {/* <!-- Date Text --> */}
              <span class="text-black text-sm">
                25/10/2025
              </span>

              {/* <!-- Right Calendar Icon --> */}
              <button>
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />
                </svg>
              </button>

            </div>

            <button className='py-2 px-4 bg-green-100 rounded-lg border border-green-300  '>Safe</button>
            <button className='py-2 px-4 bg-blue-100 rounded-lg border border-blue-300  '>Ready</button>


          </div>



        </div>

      </div>

      {/* Main Navbar  */}

      <div className='container-2 mt-6  border  p-2 rounded-md mx-auto w-[1200px] '>

        <div className='flex gap-2'>
         

         
          <NavLink
            to="/"
            className={({ isActive }) =>
              `list-none py-2 px-7 rounded-lg  ${isActive
                ? "bg-blue-600 text-white font-semibold"
                : "text-gray-600 hover:bg-blue-100"
              }`
            }
          >
            Overview
          </NavLink>

          <NavLink
            to="/currentlog"
            className={({ isActive }) =>
              `list-none py-2 px-7 rounded-lg  ${isActive
                ? "bg-blue-600 text-white font-semibold"
                : "text-gray-600 hover:bg-blue-100"
              }`
            }
          >
            Current Log
          </NavLink>

          <NavLink
            to="/ticket"
            className={({ isActive }) =>
              `list-none py-2 px-7 rounded-lg  ${isActive
                ? "bg-blue-600 text-white font-semibold"
                : "text-gray-600 hover:bg-blue-100"
              }`
            }
          >
            Tickets
          </NavLink>

          <NavLink
            to="/dailylog"
            className={({ isActive }) =>
              `list-none py-2 px-7 rounded-lg  ${isActive
                ? "bg-blue-600 text-white font-semibold"
                : "text-gray-600 hover:bg-blue-100"
              }`
            }
          >
            Daily Sensor Logs
          </NavLink>

          <NavLink
            to="/accumulationlogs"
            className={({ isActive }) =>
              `list-none py-2 px-7 rounded-lg  ${isActive
                ? "bg-blue-600 text-white font-semibold"
                : "text-gray-600 hover:bg-blue-100"
              }`
            }
          >
            Accumulation Logs
          </NavLink>




        </div>


      </div>

    </div>
  )
}

export default Navbar
