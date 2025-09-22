import React from "react";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useNavigate } from "react-router-dom";

const Leads = () => {
  const navigate = useNavigate();

  const data = [
    { name: "Cold", value: 40, color: "#60A5FA" },
    { name: "Warm", value: 35, color: "#FBBF24" },
    { name: "Hot", value: 25, color: "#F87171" },
  ];

  return (
    <div className="relative min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/bg.jpg')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Back button */}
        <button onClick={() => navigate(-1)} className="flex items-center px-3 py-1 mb-6 bg-gray-700 text-white text-sm rounded-md">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>

        {/* Title */}
        <div className="flex flex-col items-start mb-10">
          <TrendingUp className="h-10 w-10 text-green-400 mb-2" />
          <h1 className="text-4xl font-bold text-white">Leads</h1>
          <p className="text-gray-300 mt-2">
            Monitor and analyze all your sales leads — from cold to hot.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Info cards */}
          <div className="space-y-6">
            <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow text-center text-white text-2xl font-semibold">
              100 <p className="text-base font-normal">Total Leads</p>
            </div>
            <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow text-center text-white text-2xl font-semibold">
              35 <p className="text-base font-normal">Warm Leads</p>
            </div>
            <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow text-center text-white text-2xl font-semibold">
              25 <p className="text-base font-normal">Hot Leads</p>
            </div>
          </div>

          {/* Pie chart */}
          <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow">
            <h2 className="text-xl text-white font-bold mb-4">Leads Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={data} dataKey="value" outerRadius={120} label>
                  {data.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leads;
