import React from "react";
import { ArrowLeft, CheckSquare } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useNavigate } from "react-router-dom";

const Tasks = () => {
  const navigate = useNavigate();

  const data = [
    { name: "Mon", Completed: 5, Pending: 2 },
    { name: "Tue", Completed: 8, Pending: 4 },
    { name: "Wed", Completed: 6, Pending: 1 },
    { name: "Thu", Completed: 10, Pending: 3 },
    { name: "Fri", Completed: 7, Pending: 2 },
  ];

  return (
    <div className="relative min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/bg.jpg')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <button onClick={() => navigate(-1)} className="flex items-center px-3 py-1 mb-6 bg-gray-700 text-white text-sm rounded-md">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>

        <div className="flex flex-col items-start mb-10">
          <CheckSquare className="h-10 w-10 text-blue-400 mb-2" />
          <h1 className="text-4xl font-bold text-white">Tasks</h1>
          <p className="text-gray-300 mt-2">
            Stay organized by tracking completed and pending tasks daily.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow text-center text-white text-2xl font-semibold">
              20 <p className="text-base font-normal">Total Tasks</p>
            </div>
            <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow text-center text-white text-2xl font-semibold">
              15 <p className="text-base font-normal">Completed</p>
            </div>
            <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow text-center text-white text-2xl font-semibold">
              5 <p className="text-base font-normal">Pending</p>
            </div>
          </div>

          <div className="bg-gray-800 bg-opacity-70 p-6 rounded-2xl shadow">
            <h2 className="text-xl text-white font-bold mb-4">Tasks Progress</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Completed" stroke="#34D399" strokeWidth={3} />
                <Line type="monotone" dataKey="Pending" stroke="#F87171" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
