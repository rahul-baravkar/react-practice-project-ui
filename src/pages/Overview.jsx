import React from 'react'
import alert from "@/assets/alert.png";
import danger from "@/assets/danger.png"
import weight from "@/assets/weight.png"
import check from "@/assets/check.png"
import time from "@/assets/time.png"
import weight2 from "@/assets/weight2.png"
import share from "@/assets/share.png"
import stock from "@/assets/stock.png"
import ut from "@/assets/utilization.png"
import { NavLink } from 'react-router-dom'

const Overview = () => {
  return (
    // <div className='container-2 p-2 rounded-md mx-auto w-[1200px] bg-white '>

    //    <div className='container flex gap-6 bg-white mt-5'>

    //    {/* RIGHT SECTION  */}
    //      <div className='right-section w-[600px] h-[400px] shadow border rounded-md bg-blue-50 border-blue-400'>

    //         <div className='above-section ml-5 mt-5'>
    //         <p className='font-semibold text-xl '>Current Load</p>
    //         <p className='font-bold text-5xl mt-2'>2.5T</p>
    //         <p className='text-sm text-gray-500 mt-2'>of 10T capacity (25%)</p>

    //         </div>
    //         <div className='input-secteion mt-3 '>
    //             <div className='flex p-3 w-[540px]  shadow border ml-5 rounded-md justify-between mt-4'>
    //                 <p className='text-sm text-gray-600'>Today's Total Load</p>
    //                 <p className='font-semibold'>45.8T</p>
    //             </div>
    //             <div className='flex p-3 w-[540px]  shadow border ml-5 rounded-md justify-between mt-4'>
    //                 <p className='text-sm text-gray-600'>Peak Load Today</p>
    //                 <p className='font-semibold'>9.2T</p>
    //             </div>
    //             <div className='flex p-3 w-[540px]  shadow border ml-5 rounded-md justify-between mt-4'>
    //                 <p className='text-sm text-gray-600'>Average Load</p>
    //                 <p className='font-semibold'>4.5T</p>

    //             </div>
    //         </div>


    //     </div>
    //     {/* LEFT SECTION */}
    //     <div className='left-section w-[600px] h-[400px] shadow border rounded-md bg-red-50 border-red-400'>

    //         <div className='above-section ml-5 mt-5'>
    //         <p className='font-semibold text-xl '>Overload event</p>
    //         <p className='font-bold text-red-600 text-5xl mt-2'>3</p>
    //         <p className='text-sm text-gray-500 mt-2'>Overload events today</p>

    //         </div>
    //         <div className='input-secteion mt-3 '>

    //             <div className=' p-2 w-[540px]  shadow border ml-5 rounded-md mt-4 flex'>
    //                 <img className='w-6 h-6 mt-1' src={alert} alt="" />
    //                 <div className='ml-1'>
    //                 <p className='font-semibold '>9.5T for 3m 20s</p>
    //                 <p className=' text-gray-600 text-sm'>11:45:30 AM - Morning Shift</p>
    //                </div>
                
    //             </div>
    //              <div className=' p-2 w-[540px]  shadow border ml-5 rounded-md mt-4 flex'>
    //                 <img className='w-6 h-6 mt-1' src={alert} alt="" />
    //                 <div className='mt-1'>
    //                 <p className='font-semibold '>6.5T for 3m 20s</p>
    //                 <p className='  text-gray-600 text-sm'>11:45:30 AM - Morning Shift</p>
    //                </div>
                
    //             </div>
    //             <div className=' p-2 w-[540px]  shadow border ml-5 rounded-md mt-4 flex'>
    //                 <img className='w-6 h-6 mt-1' src={alert} alt="" />
    //                 <div className='mt-1'>
    //                 <p className='font-semibold '>8.5T for 3m 20s</p>
    //                 <p className='  text-gray-600 text-sm'>11:45:30 AM - Morning Shift</p>
    //                </div>
                
    //             </div>
    //         </div>


    //     </div>

    //    </div>

    //    <div className='container  rounded-md mx-auto w-[1200px]  '>
    //     <div className='mt-3 h-[550px] border shadow rounded-lg'>

    //         <div className='flex justify-between mx-5 mt-5'>
    //               <p className='text-2xl font-semibold'>Sefty Switches</p>
    //               <p className='text-gray-500'>Last tested: 2h ago</p>

    //         </div>
          

    //            <div className='p-4 border shadow rounded-sm mx-5 mt-5 flex justify-between '>
    //             <div className='ml-7 flex'>

    //             <div className='dot w-2 h-2 bg-green-500 mt-5 rounded-full '></div>
    //             <div className=' gap-2 ml-3'>
    //                 <p className='font-xl '>LS1 - Trolley Out</p>
    //                 <p className='text-sm text-gray-500'>Morning Shift - 2h 45m ago</p>
    //             </div>
    //            </div>

    //            <div className=''>

    //             <p className='text-green-500 ml-24 text-[16px] '>Tested 09:15 AM</p>
    //             <p className='text-gray-600 ml-32 text-sm'>Dec 1 , 20025</p>
    //             <p className='text-gray-500 text-sm ml-20'>Last trigger:  30m ago</p>

    //            </div>

    //             </div>

    //             <div className='p-4 border shadow rounded-lg mx-5 mt-5 flex justify-between '>
    //             <div className='ml-7 flex'>

    //             <div className='dot w-2 h-2 bg-green-500 mt-5 rounded-full '></div>
    //             <div className=' gap-2 ml-3'>
    //                 <p className='font-xl '>LS1 - Hook Up</p>
    //                 <p className='text-sm text-gray-500'>Morning Shift -  15m ago</p>
    //             </div>
    //            </div>

    //            <div className=''>

    //            <p className='text-green-500 ml-24 text-[16px] '>Tested 09:15 AM</p>
    //             <p className='text-gray-600 ml-32 text-sm'>Dec 1 , 20025</p>
    //             <p className='text-gray-500 text-sm ml-20'>Last trigger:  30m ago</p>

    //            </div>

    //             </div>

    //             <div className='p-4 border shadow rounded-lg mx-5 mt-5 flex justify-between bg-red-50 '>
    //             <div className='ml-7 flex'>

    //             <div className='dot w-2 h-2 bg-red-500 mt-5 rounded-full '></div>
    //             <div className=' gap-2 ml-3'>
    //             <p className='font-xl '>LS1 - Hook Down</p>
    //             <p className='text-[13px] text-red-500'>Not tested today</p>
    //             </div>
    //            </div>

    //            <div className=''>

    //            <p className='text-red-500 ml-36 text-[16px] '>UnTested</p>
    //             <p className='text-gray-600 ml-32 text-sm'>Dec 1 , 20025</p>
    //             <p className='text-gray-500 text-sm ml-20'>Last trigger:  30m ago</p>
    //            </div>

    //             </div>

    //              <div className='p-4 border shadow rounded-lg mx-5 mt-5 flex justify-between '>
    //             <div className='ml-7 flex'>

    //             <div className='dot w-2 h-2 bg-green-500 mt-5 rounded-full '></div>
    //             <div className=' gap-2 ml-3'>
    //                 <p className='font-xl '>LS1 - Trolley In</p>
    //                 <p className='text-sm text-gray-500'>Morning Shift - 2h 15m ago</p>
    //             </div>
    //            </div>

    //            <div className=''>

    //              <p className='text-green-500 ml-24 text-[16px] '>Tested 09:15 AM</p>
    //             <p className='text-gray-600 ml-32 text-sm'>Dec 1 , 20025</p>
    //             <p className='text-gray-500 text-sm ml-20'>Last trigger:  30m ago</p>
    //            </div>

    //             </div>

    //     </div>

    //     {/* Maintenence div */}

    //     <div className=' p-5 border border-yellow-300 shadow bg-yellow-50 mt-6 '>

    //         <div className='flex'>
    //             <img className='w-5 h-5 mt-3' src={danger} alt="" />
    //             <div className='ml-4 '>
    //                 <p className='text-amber-80'>Maintenance Due</p>
    //                 <p className='text-sm text-amber-750'>Next service scheduled for 2025-12-15</p>
    //             </div>
    //         </div>
    //     </div>


    //      {/* obvervation */}

    //     <div className='container flex mt-5 gap-4 bg-white'>

    
    //         <div className=' w-72 h-36 border rounded-lg shadow'>
    //             <div className='flex justify-between gap-2 mx-5 mt-3'>
                    
    //                 <div className='flex gap-2'>
    //                 <img className='w-6 h-6' src={weight2} alt="" />
    //                 <p className='text-gray-500 ml-1'>Current Load</p>
    //                 </div>
                  
    //                 <p className='text-green-500'>12%</p>
    //             </div>
    //             <div className='mt-5 ml-4'>
    //              <p className='text-4xl font-semibold'>2.5T</p>
    //             <p className='text-sm text-gray-500 mt-2'>of 10T capacity</p>


    //             </div>
              
    //         </div>

            
    //         <div className=' w-72 h-36 border rounded-lg shadow'>
    //             <div className='flex justify-between gap-2 mx-5 mt-3'>
                    
    //                 <div className='flex gap-2'>
    //                 <img className='w-6 h-6' src={time} alt="" />
    //                 <p className='text-gray-500 ml-1'>Running today</p>
    //                 </div>
                  
    //                 <p className='text-green-500'>8%</p>
    //             </div>

    //             <div className='mt-5 ml-4'>
    //              <p className='text-4xl font-semibold'>7.3h</p>
    //             <p className='text-sm text-gray-500 mt-2'>vs 6.8 yesterday</p>


    //             </div>
              
    //         </div>

    //         <div className=' w-72 h-36 border rounded-lg shadow'>
    //             <div className='flex justify-between gap-2 mx-5 mt-3'>
                    
    //                 <div className='flex gap-2'>
    //                 <img className='w-6 h-6' src={share}alt="" />
    //                 <p className='text-gray-500 ml-1'>Total Lifted Load</p>
    //                 </div>
                  
    //                 <p className='text-green-500'>15%</p>
    //             </div>
    //             <div className='mt-5 ml-4'>
    //              <p className='text-4xl font-semibold'>45.8T</p>
    //             <p className='text-sm text-gray-500 mt-2'>vs 39.8T yesterday</p>


    //             </div>
              
    //         </div>

    //       <div className=' w-72 h-36 border rounded-lg shadow'>
    //             <div className='flex justify-between gap-2 mx-5 mt-3'>
                    
    //                 <div className='flex gap-2'>
    //                 <img className='w-6 h-6' src={check}alt="" />
    //                 <p className='text-gray-500 ml-1'>Test Streak</p>
    //                 </div>
                  
    //                 <p className='text-green-500'>Active</p>
    //             </div>
    //             <div className='mt-5 ml-4'>
    //              <p className='text-4xl font-semibold'>8</p>
    //             <p className='text-sm text-gray-500 mt-2'>consecutive days</p>


    //             </div>
              
    //         </div>

    //     </div>


       
    //     <div className='flex mt-5 gap-4 bg-white '>
    //             <div className='right-section w-[600px] h-[320px] shadow border rounded-md  '>
    //                 <div className='flex justify-between mx-3'>
    //                     <p className='mt-4 text-md font-semibold m-4'>Load Trend (Last 7 Days)</p>
    //                     <img className='w-10 mt-2 h-10' src={stock} alt="" />

    //                 </div>
                   
    //                <div className='ml-3 mt-3 flex gap-1 mx-3 items-end'>
                    
    //                 <div className='w-32 h-32 bg-blue-600'></div>
    //                 <div className='w-32 h-40 bg-blue-600'></div>
    //                 <div className='w-32 h-44 bg-blue-600'></div>
    //                 <div className='w-32 h-32 bg-blue-600'></div>
    //                 <div className='w-32 h-48 bg-blue-600'></div>
    //                 <div className='w-32 h-40 bg-blue-600'></div> 
    //                 <div className='w-32 h-52 bg-blue-600'></div> 
    //                </div>
    //                 <div className=' ml-3 mt-1 flex gap-16 mx-3 text-gray-500' >
    //                 <p className='ml-2'>mon</p>
    //                 <p className='ml-1'>tue</p>
    //                 <p>wed</p>
    //                 <p>thu</p>
    //                 <p>fri</p>
    //                 <p>sat</p>
    //                 <p>sun</p>
    //                </div>
                   
    //             </div>


    //              <div className='right-section w-[600px] h-[320px] shadow border rounded-md  '>
    //                 <div className='flex justify-between '>
    //                     <p className='mt-4 text-md font-semibold m-4'>Utilization Hours (Last 7 days)</p>
    //                     <img className='w-7 mt-2 h-7 mr-3' src={ut} alt="" />

    //                 </div> 
                   
    //                <div className='ml-3 mt-3 flex gap-1 mx-3 items-end'>
                    
    //                 <div className='w-32 h-32 bg-green-600'></div>
    //                 <div className='w-32 h-40 bg-green-600'></div>
    //                 <div className='w-32 h-44 bg-green-600'></div>
    //                 <div className='w-32 h-32 bg-green-600'></div>
    //                 <div className='w-32 h-48 bg-green-600'></div>
    //                 <div className='w-32 h-40 bg-green-600'></div> 
    //                 <div className='w-32 h-52 bg-green-600'></div> 
    //                </div>
    //                 <div className=' ml-3 mt-1 flex gap-16 mx-3 text-gray-500' >
    //                 <p className='ml-2'>mon</p>
    //                 <p className='ml-1'>tue</p>
    //                 <p>wed</p>
    //                 <p>thu</p>
    //                 <p>fri</p>
    //                 <p>sat</p>
    //                 <p>sun</p>
    //                </div>
                   
    //             </div>

    //     </div>


    //     <div className='w-full shadow border p-5 mt-5 rounded-lg bg-white bg-gradient-to-r from-blue-50 from-50% to-green-50 to-50% '>
    //             <div className='mx-auto w-[1080px] flex justify-between'>
    //               <div className='mt-3'>
                    
    //                 <p className='font-semibold text-lg'>Overall Performance Score</p>
    //                 <p className='text-gray-500 mt-2'>Based on utilization, safety tests,and efficiency</p>
        
        
    //               </div>
        
        
    //               <div className=' gap-5 mt-2'>
    //                <p className='font-bold text-green-600 text-5xl ml-3 '>92</p>
    //                <p className='text-gray-600 ml-2 mt-2'>Excellent</p>
    //                <p className='text-green-600 text-sm mt-1'>+5 from last week</p>
            
        
    //               </div>
        
    //             </div>
        
        
        
    //           </div>



    //  <div className=" mt-5 bg-white">

    //   {/* Load Capacity Card */}
    //   <div className="bg-white p-6 rounded-xl shadow border border-gray-200 mb-6">
    //     <h2 className="text-lg font-semibold text-gray-800 mb-4">Load Capacity</h2>

    //     {/* Progress bar */}
    //     <div className="w-full h-3 bg-gray-200 rounded-full mb-2">
    //       <div className="h-full bg-green-500 rounded-full" style={{ width: "25%" }}></div>
    //     </div>

    //     <div className="flex justify-between text-sm text-gray-600">
    //       <p>25% of capacity used</p>
    //       <p className="font-semibold text-green-700">Safe</p>
    //     </div>
    //   </div>

    //   {/* Maintenance Schedule Card */}
    //   <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">

    //     <h2 className="text-lg font-semibold text-gray-800 mb-4">Maintenance Schedule</h2>

    //     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

    //       {/* Next Service */}
    //       <div className="flex items-center gap-4 p-4 rounded-xl border border-blue-200 bg-blue-50">
    //         <div className="text-blue-600 text-3xl">📅</div>
    //         <div>
    //           <h3 className="font-semibold text-gray-800">Next Service</h3>
    //           <p className="text-gray-600 text-sm">Dec 15, 2025 (14 days)</p>
    //         </div>
    //       </div>

    //       {/* Last Service */}
    //       <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50">
    //         <div className="text-gray-600 text-3xl">🕒</div>
    //         <div>
    //           <h3 className="font-semibold text-gray-800">Last Service</h3>
    //           <p className="text-gray-600 text-sm">Nov 15, 2025 (16 days ago)</p>
    //         </div>
    //       </div>

    //     </div>
    //   </div>

    // </div>



    //     <div className=" bg-gray-50 mt-5 ">

    //   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

    //     {/* LEFT SECTION : RECENT ACTIVITY */}
    //     <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
    //       <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Activity</h2>

    //       {/* Warning Activity */}
    //       <div className="flex justify-between items-start bg-orange-50 border border-orange-200 rounded-xl p-4 mb-4">
    //         <div className="flex gap-4">
    //           <div className="text-orange-500 text-2xl">⚠️</div>
    //           <div>
    //             <h3 className="font-semibold text-gray-800">Load exceeded 9T at 14:35</h3>
    //             <p className="text-sm text-gray-600">1 hour ago • Review operation logs</p>
    //           </div>
    //         </div>
    //         <span className="text-orange-600 font-semibold text-sm">WARNING</span>
    //       </div>

    //       {/* Info Activity */}
    //       <div className="flex justify-between items-start bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
    //         <div className="flex gap-4">
    //           <div className="text-blue-600 text-2xl">📈</div>
    //           <div>
    //             <h3 className="font-semibold text-gray-800">Maintenance scheduled</h3>
    //             <p className="text-sm text-gray-600">3 hours ago • Service team notified</p>
    //           </div>
    //         </div>
    //         <span className="text-blue-600 font-semibold text-sm">INFO</span>
    //       </div>

    //       {/* Completed Activity */}
    //       <div className="flex justify-between items-start bg-green-50 border border-green-200 rounded-xl p-4">
    //         <div className="flex gap-4">
    //           <div className="text-green-600 text-2xl">✔️</div>
    //           <div>
    //             <h3 className="font-semibold text-gray-800">Daily safety test completed</h3>
    //             <p className="text-sm text-gray-600">5 hours ago • All systems passed</p>
    //           </div>
    //         </div>
    //         <span className="text-green-600 font-semibold text-sm">COMPLETED</span>
    //       </div>
    //     </div>

    //     {/* Right Section:sytem helth */}
    //     <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
    //       <h2 className="text-xl font-semibold text-gray-800 mb-6">System Health</h2>

    //       {/* Connection */}
    //       <div className="mb-6">
    //         <div className="flex justify-between mb-1">
    //           <span className="text-gray-700">Connection</span>
    //           <span className="text-green-600 font-semibold">Excellent</span>
    //         </div>
    //         <div className="w-full h-2 bg-gray-200 rounded-full">
    //           <div className="h-full bg-green-500 rounded-full" style={{ width: "95%" }}></div>
    //         </div>
    //       </div>

    //       {/* Sensor Health */}
    //       <div className="mb-6">
    //         <div className="flex justify-between mb-1">
    //           <span className="text-gray-700">Sensor Health</span>
    //           <span className="text-green-600 font-semibold">Good</span>
    //         </div>
    //         <div className="w-full h-2 bg-gray-200 rounded-full">
    //           <div className="h-full bg-green-500 rounded-full" style={{ width: "85%" }}></div>
    //         </div>
    //       </div>

    //       {/* Efficiency */}
    //       <div className="mb-6">
    //         <div className="flex justify-between mb-1">
    //           <span className="text-gray-700">Efficiency</span>
    //           <span className="text-blue-600 font-semibold">Very Good</span>
    //         </div>
    //         <div className="w-full h-2 bg-gray-200 rounded-full">
    //           <div className="h-full bg-blue-500 rounded-full" style={{ width: "90%" }}></div>
    //         </div>
    //       </div>

    //       {/* Divider */}
    //       <hr className="my-4" />

    //       {/* Operator Info */}
    //       <div className="flex justify-between items-center mb-2">
    //         <span className="text-gray-700">Current Operator</span>
    //         <span className="font-semibold text-gray-800">Rajesh Kumar</span>
    //       </div>

    //       <div className="flex justify-between items-center">
    //         <span className="text-gray-700">Shift</span>
    //         <span className="font-semibold text-gray-800">Morning (6AM–2PM)</span>
    //       </div>
    //     </div>

    //   </div>

    // </div>



    //     </div>
        
      

    // </div>



     <div className="p-4 mx-auto w-full max-w-[1200px] bg-white rounded-md">

      {/* TOP ROW: Current Load & Overload Event */}
      <div className="flex flex-col md:flex-row gap-6 mt-5">

        {/* Current Load (right-section in original) */}
        <div className="w-full md:w-1/2 shadow border rounded-md bg-blue-50 border-blue-400 p-5">
          <div className="mb-3">
            <p className="font-semibold text-xl">Current Load</p>
            <p className="font-bold text-5xl mt-2">2.5T</p>
            <p className="text-sm text-gray-500 mt-2">of 10T capacity (25%)</p>
          </div>

          <div className="mt-3 space-y-4">
            <div className="flex p-3 w-full shadow border rounded-md justify-between">
              <p className="text-sm text-gray-600">Today's Total Load</p>
              <p className="font-semibold">45.8T</p>
            </div>

            <div className="flex p-3 w-full shadow border rounded-md justify-between">
              <p className="text-sm text-gray-600">Peak Load Today</p>
              <p className="font-semibold">9.2T</p>
            </div>

            <div className="flex p-3 w-full shadow border rounded-md justify-between">
              <p className="text-sm text-gray-600">Average Load</p>
              <p className="font-semibold">4.5T</p>
            </div>
          </div>
        </div>

        {/* Overload Event (left-section in original) */}
        <div className="w-full md:w-1/2 shadow border rounded-md bg-red-50 border-red-400 p-5">
          <div className="mb-3">
            <p className="font-semibold text-xl">Overload event</p>
            <p className="font-bold text-red-600 text-5xl mt-2">3</p>
            <p className="text-sm text-gray-500 mt-2">Overload events today</p>
          </div>

          <div className="mt-3 space-y-4">
            {[{t:"9.5T for 3m 20s"}, {t:"6.5T for 3m 20s"}, {t:"8.5T for 3m 20s"}].map((it, idx) => (
              <div key={idx} className="p-2 w-full shadow border rounded-md flex gap-3 items-start">
                <img className="w-6 h-6 mt-1 flex-shrink-0" src={alert} alt="alert" />
                <div>
                  <p className="font-semibold">{it.t}</p>
                  <p className="text-gray-600 text-sm">11:45:30 AM - Morning Shift</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SAFETY SWITCHES CARD */}
      <div className="mt-6 w-full rounded-md">
        <div className="border shadow rounded-lg p-4">

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <p className="text-2xl font-semibold">Safety Switches</p>
            <p className="text-gray-500 mt-2 sm:mt-0">Last tested: 2h ago</p>
          </div>

          <div className="mt-5 space-y-4">
            {/* Four rows as in original */}
            {[
              {title:"LS1 - Trolley Out", note:"Morning Shift - 2h 45m ago", statusColor:"green", tested:"Tested 09:15 AM"},
              {title:"LS1 - Hook Up", note:"Morning Shift - 15m ago", statusColor:"green", tested:"Tested 09:15 AM"},
              {title:"LS1 - Hook Down", note:"Not tested today", statusColor:"red", tested:"UnTested"},
              {title:"LS1 - Trolley In", note:"Morning Shift - 2h 15m ago", statusColor:"green", tested:"Tested 09:15 AM"},
            ].map((r, i) => (
              <div key={i} className={`p-4 border shadow rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center ${r.statusColor === "red" ? "bg-red-50" : ""}`}>
                <div className="flex items-start gap-3">
                  <div className={`w-3 h-3 rounded-full mt-1 ${r.statusColor === "red" ? "bg-red-500" : "bg-green-500"}`}></div>
                  <div>
                    <p className="text-lg font-medium">{r.title}</p>
                    <p className="text-sm text-gray-500">{r.note}</p>
                  </div>
                </div>

                {/* Right block: aligned right on larger screens */}
                <div className="mt-3 sm:mt-0 text-left sm:text-right">
                  <p className={`${r.statusColor === "red" ? "text-red-500" : "text-green-500"} text-[16px]`}>{r.tested}</p>
                  <p className="text-gray-600 text-sm">Dec 1, 2025</p>
                  <p className="text-gray-500 text-sm">Last trigger: 30m ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MAINTENANCE */}
        <div className="p-4 border border-yellow-300 shadow bg-yellow-50 mt-6 rounded-md flex items-start gap-4">
          <img className="w-5 h-5 mt-1" src={danger} alt="danger" />
          <div>
            <p className="text-amber-800 font-semibold">Maintenance Due</p>
            <p className="text-sm text-amber-700">Next service scheduled for 2025-12-15</p>
          </div>
        </div>
      </div>

      {/* OBSERVATION CARDS */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="border rounded-lg shadow p-4">
          <div className="flex justify-between items-start">
            <div className="flex gap-2 items-center">
              <img className="w-6 h-6" src={weight2} alt="weight" />
              <p className="text-gray-500">Current Load</p>
            </div>
            <p className="text-green-500">12%</p>
          </div>
          <div className="mt-4">
            <p className="text-4xl font-semibold">2.5T</p>
            <p className="text-sm text-gray-500 mt-1">of 10T capacity</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="border rounded-lg shadow p-4">
          <div className="flex justify-between items-start">
            <div className="flex gap-2 items-center">
              <img className="w-6 h-6" src={time} alt="time" />
              <p className="text-gray-500">Running today</p>
            </div>
            <p className="text-green-500">8%</p>
          </div>
          <div className="mt-4">
            <p className="text-4xl font-semibold">7.3h</p>
            <p className="text-sm text-gray-500 mt-1">vs 6.8 yesterday</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="border rounded-lg shadow p-4">
          <div className="flex justify-between items-start">
            <div className="flex gap-2 items-center">
              <img className="w-6 h-6" src={share} alt="share" />
              <p className="text-gray-500">Total Lifted Load</p>
            </div>
            <p className="text-green-500">15%</p>
          </div>
          <div className="mt-4">
            <p className="text-4xl font-semibold">45.8T</p>
            <p className="text-sm text-gray-500 mt-1">vs 39.8T yesterday</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="border rounded-lg shadow p-4">
          <div className="flex justify-between items-start">
            <div className="flex gap-2 items-center">
              <img className="w-6 h-6" src={check} alt="check" />
              <p className="text-gray-500">Test Streak</p>
            </div>
            <p className="text-green-500">Active</p>
          </div>
          <div className="mt-4">
            <p className="text-4xl font-semibold">8</p>
            <p className="text-sm text-gray-500 mt-1">consecutive days</p>
          </div>
        </div>
      </div>

      {/* LOAD TREND & UTILIZATION */}
      <div className="mt-6 flex flex-col lg:flex-row gap-4">
        <div className="w-full lg:w-1/2 shadow border rounded-md p-4">
          <div className="flex justify-between items-center">
            <p className="text-md font-semibold">Load Trend (Last 7 Days)</p>
            <img className="w-10 h-10" src={stock} alt="stock" />
          </div>

          {/* Simple responsive bars - horizontally scrollable on small screens */}
          <div className="mt-3 overflow-x-auto">
            <div className="flex items-end gap-2 px-2 pb-2">
              <div className="w-14 h-20 bg-blue-600"></div>
              <div className="w-14 h-28 bg-blue-600"></div>
              <div className="w-14 h-32 bg-blue-600"></div>
              <div className="w-14 h-20 bg-blue-600"></div>
              <div className="w-14 h-36 bg-blue-600"></div>
              <div className="w-14 h-28 bg-blue-600"></div>
              <div className="w-14 h-40 bg-blue-600"></div>
            </div>

            <div className="mt-2 flex justify-between px-2 text-gray-500 text-sm">
              <p className="w-14 text-center">mon</p>
              <p className="w-14 text-center">tue</p>
              <p className="w-14 text-center">wed</p>
              <p className="w-14 text-center">thu</p>
              <p className="w-14 text-center">fri</p>
              <p className="w-14 text-center">sat</p>
              <p className="w-14 text-center">sun</p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 shadow border rounded-md p-4">
          <div className="flex justify-between items-center">
            <p className="text-md font-semibold">Utilization Hours (Last 7 days)</p>
            <img className="w-7 h-7" src={ut} alt="utilization" />
          </div>

          <div className="mt-3 overflow-x-auto">
            <div className="flex items-end gap-2 px-2 pb-2">
              <div className="w-14 h-20 bg-green-600"></div>
              <div className="w-14 h-28 bg-green-600"></div>
              <div className="w-14 h-32 bg-green-600"></div>
              <div className="w-14 h-20 bg-green-600"></div>
              <div className="w-14 h-36 bg-green-600"></div>
              <div className="w-14 h-28 bg-green-600"></div>
              <div className="w-14 h-40 bg-green-600"></div>
            </div>

            <div className="mt-2 flex justify-between px-2 text-gray-500 text-sm">
              <p className="w-14 text-center">mon</p>
              <p className="w-14 text-center">tue</p>
              <p className="w-14 text-center">wed</p>
              <p className="w-14 text-center">thu</p>
              <p className="w-14 text-center">fri</p>
              <p className="w-14 text-center">sat</p>
              <p className="w-14 text-center">sun</p>
            </div>
          </div>
        </div>
      </div>

      {/* OVERALL PERFORMANCE */}
      <div className="w-full shadow border p-5 mt-6 rounded-lg bg-gradient-to-r from-blue-50 to-green-50">
        <div className="mx-auto max-w-[1080px] flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mt-2">
            <p className="font-semibold text-lg">Overall Performance Score</p>
            <p className="text-gray-500 mt-2">Based on utilization, safety tests,and efficiency</p>
          </div>

          <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end gap-1">
            <p className="font-bold text-green-600 text-5xl">92</p>
            <p className="text-gray-600">Excellent</p>
            <p className="text-green-600 text-sm">+5 from last week</p>
          </div>
        </div>
      </div>

      {/* Load capacity + maintenance schedule */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Load Capacity</h2>

          <div className="w-full h-3 bg-gray-200 rounded-full mb-2">
            <div className="h-full bg-green-500 rounded-full" style={{ width: "25%" }} />
          </div>

          <div className="flex justify-between text-sm text-gray-600">
            <p>25% of capacity used</p>
            <p className="font-semibold text-green-700">Safe</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Maintenance Schedule</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 p-4 rounded-xl border border-blue-200 bg-blue-50">
              <div className="text-blue-600 text-3xl">📅</div>
              <div>
                <h3 className="font-semibold text-gray-800">Next Service</h3>
                <p className="text-gray-600 text-sm">Dec 15, 2025 (14 days)</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50">
              <div className="text-gray-600 text-3xl">🕒</div>
              <div>
                <h3 className="font-semibold text-gray-800">Last Service</h3>
                <p className="text-gray-600 text-sm">Nov 15, 2025 (16 days ago)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RECENT ACTIVITY + SYSTEM HEALTH */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Activity</h2>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-start bg-orange-50 border border-orange-200 rounded-xl p-4">
              <div className="flex gap-4">
                <div className="text-orange-500 text-2xl">⚠️</div>
                <div>
                  <h3 className="font-semibold text-gray-800">Load exceeded 9T at 14:35</h3>
                  <p className="text-sm text-gray-600">1 hour ago • Review operation logs</p>
                </div>
              </div>
              <span className="text-orange-600 font-semibold text-sm">WARNING</span>
            </div>

            <div className="flex justify-between items-start bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex gap-4">
                <div className="text-blue-600 text-2xl">📈</div>
                <div>
                  <h3 className="font-semibold text-gray-800">Maintenance scheduled</h3>
                  <p className="text-sm text-gray-600">3 hours ago • Service team notified</p>
                </div>
              </div>
              <span className="text-blue-600 font-semibold text-sm">INFO</span>
            </div>

            <div className="flex justify-between items-start bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="flex gap-4">
                <div className="text-green-600 text-2xl">✔️</div>
                <div>
                  <h3 className="font-semibold text-gray-800">Daily safety test completed</h3>
                  <p className="text-sm text-gray-600">5 hours ago • All systems passed</p>
                </div>
              </div>
              <span className="text-green-600 font-semibold text-sm">COMPLETED</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">System Health</h2>

          <div className="mb-6">
            <div className="flex justify-between mb-1">
              <span className="text-gray-700">Connection</span>
              <span className="text-green-600 font-semibold">Excellent</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full">
              <div className="h-full bg-green-500 rounded-full" style={{ width: "95%" }} />
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between mb-1">
              <span className="text-gray-700">Sensor Health</span>
              <span className="text-green-600 font-semibold">Good</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full">
              <div className="h-full bg-green-500 rounded-full" style={{ width: "85%" }} />
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between mb-1">
              <span className="text-gray-700">Efficiency</span>
              <span className="text-blue-600 font-semibold">Very Good</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: "90%" }} />
            </div>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700">Current Operator</span>
            <span className="font-semibold text-gray-800">Rajesh Kumar</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-700">Shift</span>
            <span className="font-semibold text-gray-800">Morning (6AM–2PM)</span>
          </div>
        </div>
      </div>
    </div>

    
  )
}

export default Overview