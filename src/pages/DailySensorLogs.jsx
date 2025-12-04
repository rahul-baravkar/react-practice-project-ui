import React from "react";

const DailySensorLogs = () => {
  const logs = [
    {
      time: "2:30:22 PM",
      shift: "Afternoon",
      operator: "Rajesh Kumar",
      event: "Triggered",
      status: "Normal",
      details: "Hook reached down position, load 2.5T",
    },
    {
      time: "1:45:15 PM",
      shift: "Afternoon",
      operator: "Rajesh Kumar",
      event: "Triggered",
      status: "Normal",
      details: "Hook reached down position, load 3.2T",
    },
    {
      time: "12:10:30 PM",
      shift: "Morning",
      operator: "Amit Patel",
      event: "Triggered",
      status: "Normal",
      details: "Hook reached down position, load 4.1T",
    },
    {
      time: "11:25:45 AM",
      shift: "Morning",
      operator: "Amit Patel",
      event: "Triggered",
      status: "Normal",
      details: "Hook reached down position, load 2.8T",
    },
    {
      time: "10:50:10 AM",
      shift: "Morning",
      operator: "Amit Patel",
      event: "Triggered",
      status: "Warning",
      details: "Hook reached down position, load 8.9T (near limit)",
    },
    {
      time: "10:15:22 AM",
      shift: "Morning",
      operator: "Amit Patel",
      event: "Triggered",
      status: "Normal",
      details: "Hook reached down position, load 3.5T",
    },
    {
      time: "9:40:05 AM",
      shift: "Morning",
      operator: "Amit Patel",
      event: "Triggered",
      status: "Normal",
      details: "Hook reached down position, load 2.1T",
    },
    {
      time: "9:18:00 AM",
      shift: "Morning",
      operator: "Amit Patel",
      event: "Test",
      status: "Passed",
      details: "Daily safety test – LS3 responded correctly",
    },
    {
      time: "8:55:30 AM",
      shift: "Morning",
      operator: "Amit Patel",
      event: "Triggered",
      status: "Normal",
      details: "Hook reached down position, load 1.8T",
    },
    {
      time: "8:20:15 AM",
      shift: "Morning",
      operator: "Amit Patel",
      event: "Triggered",
      status: "Normal",
      details: "Hook reached down position, load 3.7T",
    },
  ];

  const badgeStyles = {
    Triggered: "bg-gray-200 text-gray-700",
    Normal: "bg-gray-200 text-gray-700",
    Warning: "bg-orange-100 text-orange-600",
    Test: "bg-blue-100 text-blue-600",
    Passed: "bg-green-100 text-green-600",
  };

  return (
    <div className="p-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border w-[1200px] mx-auto">

        {/* Heading */}
        <h1 className="text-xl font-semibold mb-6">Daily Sensor Log</h1>

        {/* Filters Row */}
        <div className="flex items-center gap-3 mb-6">

          {/* Date Picker */}
          <div className="flex items-center gap-2 border rounded-xl px-4 py-3 bg-gray-50">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-400"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeWidth="1.5" d="M6 2h12M6 2v2M18 2v2M3 8h18M5 8v12a2 2 0 002 2h10a2 2 0 002-2V8" />
            </svg>
            <input type="text" placeholder="01/12/2025"
              className="bg-transparent outline-none" />
          </div>

          {/* Sensor Dropdown */}
          <select className="border rounded-xl px-4 py-3 bg-gray-50 outline-none">
            <option>LS1 – Hook Up</option>
            <option>LS2 – Hook Down</option>
            <option>LS3 – Trolley In</option>
            <option>LS4 – Trolley Out</option>
          </select>

          {/* Filter Tag */}
          <div className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg">
            Filtering: LS1
          </div>

          {/* Refresh Button */}
          <button className="ml-auto text-gray-600 hover:text-gray-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeWidth="1.7" d="M4 4v6h6M20 20v-6h-6M5 19A9 9 0 0 0 19 5" />
            </svg>
          </button>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-6 py-3 px-4 bg-gray-50 border-t border-b text-sm font-semibold text-gray-600">
          <p>Time</p>
          <p>Shift</p>
          <p>Operator</p>
          <p>Event Type</p>
          <p>Status</p>
          <p>Details</p>
        </div>

        {/* Table Rows */}
        {logs.map((row, index) => (
          <div key={index}
            className="grid grid-cols-6 px-4 py-4 border-b hover:bg-gray-50 text-gray-700 text-sm">

            <p>{row.time}</p>
            <p>{row.shift}</p>
            <p>{row.operator}</p>

            {/* Event Badge */}
            <span className={`px-3 py-1 rounded-full text-xs font-semibold text-center w-fit ${badgeStyles[row.event]}`}>
              {row.event}
            </span>

            {/* Status Badge */}
            <span className={`px-3 py-1 rounded-full text-xs font-semibold w-fit ${badgeStyles[row.status]}`}>
              {row.status}
            </span>

            <p>{row.details}</p>
          </div>
        ))}

        {/* Footer Legend */}
        <div className="flex gap-6 items-center mt-4 text-sm">

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
            Test Done (TD)
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            Triggered
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            Not Triggered
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-end gap-2 mt-6">
          <button className="border rounded-md px-3 py-1">1</button>
          <button className="border rounded-md px-3 py-1">2</button>
          <button className="border rounded-md px-3 py-1">3</button>
          <span className="px-3 py-1">…</span>
          <button className="border rounded-md px-3 py-1">2196</button>
        </div>

      </div>
    </div>
  );
};

export default DailySensorLogs;
