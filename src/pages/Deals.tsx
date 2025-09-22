import React from "react";
import { ArrowLeft, Briefcase } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useNavigate } from "react-router-dom";

const Deals = () => {
  const navigate = useNavigate();

  const data = [
    { name: "Jan", Closed: 5, Pending: 3 },
    { name: "Feb", Closed: 8, Pending: 4 },
    { name: "Mar", Closed: 6, Pending: 2 },
    { name: "Apr", Closed: 9, Pending: 5 },
    { name: "May", Closed: 12, Pending: 3 },
  ];

  return (
    <div className="relative min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/bg.jpg')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <button onClick={() => navigate(-1)} className="flex items-center px-3 py-1 mb-6 bg-gray-700 text-white text-sm rounded-md">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>

        <div className="flex flex-col items-start mb-10">
          <Briefcase className="h-10 w-10 text-purple-400 mb-2" />
          <h1 className="text-4xl font-bold text-white">Deals</h1>
          <p className="text-gray-300 mt-2">
            Track your deals pipeline and monitor performance over time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow text-center text-white text-2xl font-semibold">
              80 <p className="text-base font-normal">Total Deals</p>
            </div>
            <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow text-center text-white text-2xl font-semibold">
              50 <p className="text-base font-normal">Closed</p>
            </div>
            <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow text-center text-white text-2xl font-semibold">
              30 <p className="text-base font-normal">Pending</p>
            </div>
          </div>

          <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow">
            <h2 className="text-xl text-white font-bold mb-4">Deals Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Closed" fill="#34D399" />
                <Bar dataKey="Pending" fill="#FBBF24" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deals;
