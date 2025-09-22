import React, { useState } from "react";

export default function Navbar() {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white flex items-center justify-between p-4 fixed w-full top-0 z-20 shadow-md">
      <div className="text-xl font-bold">CRM Pro</div>
      <div className="flex items-center gap-6 relative">
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="relative p-2 focus:outline-none hover:bg-gray-800 rounded"
          aria-label="Toggle Notifications"
        >
          🔔
          <span className="absolute top-0 right-0 bg-red-600 text-[10px] px-1 rounded-full">
            3
          </span>
        </button>
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/40"
            alt="User avatar"
            className="rounded-full w-10 h-10 border-2 border-white"
          />
          <span className="font-medium tracking-wide text-white">
            John Doe
          </span>
        </div>

        {notifOpen && (
          <div className="absolute top-14 right-0 bg-gray-800 p-4 rounded-md shadow-lg w-64 z-30">
            <h4 className="font-semibold mb-2">Notifications</h4>
            <ul className="space-y-1 text-sm text-gray-300">
              <li className="bg-gray-700 p-2 rounded">No new notifications</li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
