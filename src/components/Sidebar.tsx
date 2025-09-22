import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const [isCustomerMenuOpen, setIsCustomerMenuOpen] = useState(false);

  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-4">
      <div
        className="cursor-pointer p-2 hover:bg-gray-700 rounded"
        onClick={() => setIsCustomerMenuOpen(!isCustomerMenuOpen)}
      >
        Customers
      </div>
      {isCustomerMenuOpen && (
        <div className="pl-4 mt-2 space-y-2">
          <div
            className="cursor-pointer hover:text-green-400"
            onClick={() => navigate("/customers")}
          >
            View Customers
          </div>
          <div
            className="cursor-pointer hover:text-green-400"
            onClick={() => navigate("/leads")}
          >
            Leads
          </div>
          <div
            className="cursor-pointer hover:text-green-400"
            onClick={() => navigate("/tasks")}
          >
            Tasks
          </div>
          <div
            className="cursor-pointer hover:text-green-400"
            onClick={() => navigate("/deals")}
          >
            Deals
          </div>
        </div>
      )}
    </div>
  );
}
