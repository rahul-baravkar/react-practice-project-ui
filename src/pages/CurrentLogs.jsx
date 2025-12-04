import React from "react";
import rotate from "@/assets/rotate.png"
const CurrentLogs = () => {
  return (
    <div className="bg-white p-6 pb-5 rounded-xl shadow-sm border w-[1200px] mx-auto mt-6">

      {/* Header Row */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Current Logs</h1>
        <img className="ml-auto w-9 h-9" src={rotate} alt="" />

        {/* Refresh Icon */}
        <button className="text-gray-600 hover:text-gray-800">
          
        </button>
      </div>

      {/* Search Box */}
      <div className="mt-5 mb-3">
        <div className="flex items-center gap-3 border rounded-xl px-4 py-3 bg-gray-50 hover:border-red-500">
         

          <input

            type="text"
            placeholder="Search parameters..."
            className="w-full bg-transparent outline-none  text-gray-700 "
          />
        </div>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-3 py-3 px-4 bg-gray-50 border-t border-b text-gray-600 font-semibold text-sm">
        <p>Parameter</p>
        <p className="text-center">Status</p>
        <p className="text-right">Value</p>
      </div>

      {/* Table Rows */}
      {[
        "LS1",
        "LS2",
        "LS3",
        "LS4",
        "TEST",
        "UTILIZATION",
        "OVERLOAD",
      ].map((item) => (
        <div
          key={item}
          className="grid grid-cols-3 px-4 py-4 border-b hover:bg-gray-50"
        >
          <p className="text-gray-700">{item}</p>
          <div className="flex justify-center">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          </div>
          <p className="text-right text-gray-700">0</p>
        </div>
      ))}

      {/* Last Row with Red Dot */}
      <div className="grid grid-cols-3 px-4 py-4 border-b hover:bg-gray-50">
        <p className="font-semibold text-gray-800">LOAD</p>

        <div className="flex justify-center">
          <span className="w-3 h-3 bg-red-500 rounded-full"></span>
        </div>

        <p className="text-right font-semibold text-gray-900">0.2 T</p>
      </div>

      {/* Footer Info */}
      <div className="flex justify-between items-center text-sm text-gray-500 py-3 px-2 bg-gray-50 mt-2 rounded-lg">
        <p>Last Updated: Dec 1, 2025, 11:05:01 AM</p>

        <p>
          System Status:{" "}
          <span className="text-green-600 font-semibold">Running</span>
        </p>
      </div>
    </div>
  );
};

export default CurrentLogs;
