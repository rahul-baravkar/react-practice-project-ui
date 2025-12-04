import React from "react";

const AccumulationLogs = () => {
  const logs = [
    { date: "2025-12-01", ls1: 4, ls2: 0, ls3: 7, ls4: 3 },
    { date: "2025-11-29", ls1: 6, ls2: 0, ls3: 1, ls4: 2 },
    { date: "2025-11-28", ls1: 32, ls2: 13, ls3: 6, ls4: 8 },
    { date: "2025-11-27", ls1: 12, ls2: 0, ls3: 5, ls4: 4 },
    { date: "2025-11-26", ls1: 76, ls2: 14, ls3: 14, ls4: 15 },
    { date: "2025-11-25", ls1: 45, ls2: 0, ls3: 18, ls4: 12 },
  ];

  return (
    <div className="p-6">

      <div className="bg-white p-6 rounded-xl shadow-sm border w-[1200px] mx-auto mt-6">

        {/* Top Row */}
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Accumulation Logs</h1>

          {/* Refresh Button */}
          <button className="text-gray-600 hover:text-gray-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7"
                d="M4 4v6h6M20 20v-6h-6M5 19A9 9 0 0 0 19 5" />
            </svg>
          </button>
        </div>

        {/* Date Filters */}
        <div className="flex gap-3 mt-5 mb-4">

          {/* From Date */}
          <div className="flex items-center gap-3 border rounded-xl px-4 py-3 bg-gray-50 w-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7"
                d="M6 2a1 1 0 100 2h8a1 1 0 100-2H6z" />
              <path fillRule="evenodd"
                d="M4 5a2 2 0 012-2h8a2 2 0 012 2v1H4V5zm-1 3a1 1 0 011-1h14a1 1 0 011 1v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"
                clipRule="evenodd" />
            </svg>

            <input
              type="text"
              placeholder="dd/mm/yyyy"
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* To Date */}
          <div className="flex items-center gap-3 border rounded-xl px-4 py-3 bg-gray-50 w-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7"
                d="M6 2a1 1 0 100 2h8a1 1 0 100-2H6z" />
              <path fillRule="evenodd"
                d="M4 5a2 2 0 012-2h8a2 2 0 012 2v1H4V5zm-1 3a1 1 0 011-1h14a1 1 0 011 1v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"
                clipRule="evenodd" />
            </svg>

            <input
              type="text"
              placeholder="dd/mm/yyyy"
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

        </div>

        {/* Table Header */}
        <div className="grid grid-cols-5 py-3 px-4 bg-gray-50 border-t border-b text-gray-600 font-semibold text-sm">
          <p>Date</p>
          <p className="text-center">Hook Up Hits (LS1)</p>
          <p className="text-center">Hook Down Hits (LS2)</p>
          <p className="text-center">Trolley In Hits (LS3)</p>
          <p className="text-center">Trolley Out Hits (LS4)</p>
        </div>

        {/* Table Rows Using map() */}
        {logs.map((item, index) => (
          <div key={index} className="grid grid-cols-5 px-4 py-4 border-b hover:bg-gray-50">

            {/* Date */}
            <p className="text-gray-700">{item.date}</p>

            {/* LS1 */}
            <div className="flex justify-center">
              <span className="px-3 py-1 text-sm font-semibold rounded-full bg-purple-100 text-purple-600">
                {item.ls1}
              </span>
            </div>

            {/* LS2 */}
            <div className="flex justify-center">
              <span className="px-3 py-1 text-sm font-semibold rounded-full bg-purple-100 text-purple-600">
                {item.ls2}
              </span>
            </div>

            {/* LS3 */}
            <div className="flex justify-center">
              <span className="px-3 py-1 text-sm font-semibold rounded-full bg-purple-100 text-purple-600">
                {item.ls3}
              </span>
            </div>

            {/* LS4 */}
            <div className="flex justify-center">
              <span className="px-3 py-1 text-sm font-semibold rounded-full bg-purple-100 text-purple-600">
                {item.ls4}
              </span>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default AccumulationLogs;
