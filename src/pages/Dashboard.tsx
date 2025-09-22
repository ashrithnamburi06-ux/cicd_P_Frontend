import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Briefcase, CheckSquare, TrendingUp, LogOut } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  const quickLinks = [
    { title: "Customers", icon: <Users className="h-10 w-10 text-blue-600" />, path: "/customers", color: "bg-blue-100/80" },
    { title: "Leads", icon: <TrendingUp className="h-10 w-10 text-green-600" />, path: "/leads", color: "bg-green-100/80" },
    { title: "Deals", icon: <Briefcase className="h-10 w-10 text-yellow-600" />, path: "/deals", color: "bg-yellow-100/80" },
    { title: "Tasks", icon: <CheckSquare className="h-10 w-10 text-purple-600" />, path: "/tasks", color: "bg-purple-100/80" },
  ];

  return (
    <div
      className="relative min-h-screen bg-cover bg-center p-6"
      style={{ backgroundImage: "url('/images/dashboard-bg.jpg')" }}
    >
      {/* Overlay - lighter so image shows */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Logout Button */}
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/login")}
            className="flex items-center text-white text-sm bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md shadow"
          >
            <LogOut className="h-4 w-4 mr-1" /> Logout
          </button>
        </div>

        {/* Welcome Section */}
        <h1 className="text-4xl font-extrabold text-white drop-shadow-lg mt-4">
          Welcome to ConnectFlow CRM
        </h1>
        <p className="text-gray-100 text-lg mb-8 drop-shadow">
          Manage everything in one place — quick access below 👇
        </p>

        {/* Quick Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((link, index) => (
            <Card
              key={index}
              className={`cursor-pointer hover:scale-105 transform transition-all duration-300 shadow-lg ${link.color}`}
              onClick={() => navigate(link.path)}
            >
              <CardContent className="flex flex-col items-center justify-center p-6">
                {link.icon}
                <h2 className="mt-3 text-lg font-semibold text-gray-800">{link.title}</h2>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overview Section */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white/90 shadow-lg rounded-2xl">
            <CardContent className="p-4">
              <h3 className="text-lg font-bold text-gray-800">This Week</h3>
              <p className="text-gray-600">+12 Customers added</p>
              <p className="text-gray-600">+8 Leads created</p>
            </CardContent>
          </Card>
          <Card className="bg-white/90 shadow-lg rounded-2xl">
            <CardContent className="p-4">
              <h3 className="text-lg font-bold text-gray-800">Top Performer</h3>
              <p className="text-gray-600">Sarah closed 5 deals 🎉</p>
            </CardContent>
          </Card>
          <Card className="bg-white/90 shadow-lg rounded-2xl">
            <CardContent className="p-4">
              <h3 className="text-lg font-bold text-gray-800">Pending Tasks</h3>
              <p className="text-gray-600">7 tasks need attention</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
