import React from 'react'

const Tickets = () => {
  return (
    
     <div>
         
    <div className="bg-white p-6 rounded-xl shadow-sm border w-[1200px] mx-auto mt-6">

      {/* Top Row */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Tickets</h1>

        {/* Refresh Icon */}
        <button className="text-gray-600 hover:text-gray-800">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              d="M4 4v6h6M20 20v-6h-6M5 19A9 9 0 0 0 19 5"
            />
          </svg>
        </button>
      </div>

      {/* Search Row */}
      <div className="flex gap-3 mt-5 mb-4">

        {/* Search Box */}
        <div className="flex items-center gap-3 border rounded-xl px-4 py-3 bg-gray-50 w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              d="M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"
            />
          </svg>

          <input
            type="text"
            placeholder="Search tickets..."
            className="w-full bg-transparent outline-none text-gray-700"
          />
        </div>

        {/* Status Dropdown */}
        <select className="border px-4 py-3 rounded-xl bg-white text-gray-700">
          <option>All Status</option>
          <option>OPEN</option>
          <option>CLOSED</option>
        </select>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-3 py-3 px-4 bg-gray-50 border-t border-b text-gray-600 font-semibold text-sm">
        <p>Date</p>
        <p className="text-center">Status</p>
        <p className="text-right">Problem Type</p>
      </div>

      {/* Table Rows */}
      {[
        { date: "Nov 27, 2025, 5:02:08 PM", status: "OPEN", problem: "Trolley movement" },
        { date: "Nov 26, 2025, 12:19:20 PM", status: "CLOSED", problem: "Trolley movement" },
        { date: "Nov 26, 2025, 12:19:15 PM", status: "CLOSED", problem: "Trolley movement" },
        { date: "Nov 26, 2025, 12:19:13 PM", status: "CLOSED", problem: "Long travel movement" },
        { date: "Nov 26, 2025, 12:19:08 PM", status: "CLOSED", problem: "Trolley movement" },
        { date: "Nov 26, 2025, 12:19:05 PM", status: "CLOSED", problem: "Trolley movement" },
        { date: "Nov 26, 2025, 12:19:02 PM", status: "CLOSED", problem: "Hoist movement" },
        { date: "Nov 26, 2025, 12:18:58 PM", status: "CLOSED", problem: "Trolley movement" },
      ].map((item, index) => (
        <div
          key={index}
          className="grid grid-cols-3 px-4 py-4 border-b hover:bg-gray-50"
        >
          {/* Date */}
          <p className="text-gray-700">{item.date}</p>

          {/* Status Badge */}
          <div className="flex justify-center">
            {item.status === "OPEN" ? (
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-600">
                OPEN
              </span>
            ) : (
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                CLOSED
              </span>
            )}
          </div>

          {/* Problem */}
          <p className="text-right text-gray-700">{item.problem}</p>
        </div>
      ))}
    </div>
    </div>
  
  )
}

export default Tickets