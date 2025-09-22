import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  active: boolean;
}

interface Stats {
  total: number;
  active: number;
  inactive: number;
}

export default function Customers() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, active: 0, inactive: 0 });

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:8083/api/customers");
      const data = await res.json();
      setCustomers(data);

      const resStats = await fetch("http://localhost:8083/api/customers/stats");
      const statsData = await resStats.json();
      setStats(statsData);
    } catch {
      toast.error("Failed to fetch customer data");
    }
  };

  const addCustomer = async () => {
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill all fields");
      return;
    }
    try {
      const res = await fetch("http://localhost:8083/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Add failed");
      toast.success("Customer added");
      setForm({ name: "", email: "", phone: "" });
      setShowForm(false);
      fetchData();
    } catch {
      toast.error("Failed to add customer");
    }
  };

  const toggleCustomer = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8083/api/customers/${id}/toggle`, {
        method: "PUT",
      });
      if (!res.ok) throw new Error("Toggle failed");
      toast.info("Customer status updated");
      fetchData();
    } catch {
      toast.error("Failed to update status");
    }
  };

  const deleteCustomer = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;
    try {
      const res = await fetch(`http://localhost:8083/api/customers/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Customer deleted");
      fetchData();
    } catch {
      toast.error("Failed to delete customer");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredCustomers = customers.filter(
    (c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedCustomers = filteredCustomers.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filteredCustomers.length / pageSize);

  const pieData = [
    { name: "Active", value: stats.active },
    { name: "Inactive", value: stats.inactive },
  ];
  const COLORS = ["#22c55e", "#ef4444"];

  return (
    <>
      <Navbar />
      <div
        className="pt-24 px-10 text-white min-h-screen"
        style={{
          backgroundImage: "url('/images/crm-background.jpg')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          className="mb-6 px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 transition"
        >
          ← Back
        </button>

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold flex gap-3 items-center">
            <span>👥</span> Customers
          </h1>
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 px-5 py-2 rounded shadow hover:bg-green-700 transition"
          >
            ➕ Add Customer
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center z-50">
            <div className="bg-gray-900 p-6 rounded shadow-lg w-96 text-white">
              <h2 className="text-xl mb-4 font-bold">Add Customer</h2>
              <input
                placeholder="Name"
                className="w-full p-2 mb-3 border border-gray-700 rounded bg-gray-700 text-white"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full p-2 mb-3 border border-gray-700 rounded bg-gray-700 text-white"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                placeholder="Phone"
                className="w-full p-2 mb-4 border border-gray-700 rounded bg-gray-700 text-white"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <div className="flex justify-end gap-2">
                <button
                  className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-700 text-white"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 rounded bg-green-600 hover:bg-green-700 text-white"
                  onClick={addCustomer}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        <input
          type="text"
          placeholder="Search customers by name or email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md p-3 rounded mb-6 text-black shadow-sm"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-3">
            <div className="p-4 bg-gray-800 rounded shadow border border-gray-700">
              Total Customers: <span className="font-semibold">{stats.total}</span>
            </div>
            <div className="p-4 bg-gray-800 rounded shadow border border-green-600 text-green-500">
              Active Customers: <span className="font-semibold">{stats.active}</span>
            </div>
            <div className="p-4 bg-gray-800 rounded shadow border border-red-600 text-red-500">
              Inactive Customers: <span className="font-semibold">{stats.inactive}</span>
            </div>
          </div>

          <div className="p-4 bg-gray-800 rounded shadow border border-gray-700">
            <h2 className="font-bold mb-4">Customers Distribution</h2>
            {stats.total > 0 ? (
              <PieChart width={320} height={240}>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            ) : (
              <p>No customer data</p>
            )}
          </div>
        </div>

        <div className="bg-gray-800 rounded shadow border border-gray-700 p-6">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            📋 Customer List
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left border-separate border-spacing-0">
              <thead>
                <tr className="bg-gray-900">
                  <th className="py-3 px-5 border-b border-gray-700">Name</th>
                  <th className="py-3 px-5 border-b border-gray-700">Email</th>
                  <th className="py-3 px-5 border-b border-gray-700">Phone</th>
                  <th className="py-3 px-5 border-b border-gray-700">Status</th>
                  <th className="py-3 px-5 border-b border-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedCustomers.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-700 transition">
                    <td className="py-3 px-5 border-b border-gray-700">{c.name}</td>
                    <td className="py-3 px-5 border-b border-gray-700">{c.email}</td>
                    <td className="py-3 px-5 border-b border-gray-700">{c.phone}</td>
                    <td className="py-3 px-5 border-b border-gray-700 font-semibold">
                      {c.active ? (
                        <span className="text-green-400">Active</span>
                      ) : (
                        <span className="text-red-400">Inactive</span>
                      )}
                    </td>
                    <td className="py-3 px-5 border-b border-gray-700">
                      <button
                        onClick={() => toggleCustomer(c.id)}
                        className={`mr-2 px-4 py-2 rounded font-medium text-white transition ${
                          c.active
                            ? "bg-red-600 hover:bg-red-700"
                            : "bg-blue-600 hover:bg-blue-700"
                        }`}
                      >
                        {c.active ? "Deactivate" : "Activate"}
                      </button>
                      <button
                        onClick={() => deleteCustomer(c.id)}
                        className="bg-red-700 hover:bg-red-800 px-4 py-2 rounded text-white font-medium transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredCustomers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center p-6 text-gray-400">
                      No matching customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex justify-center items-center mt-6 gap-3">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3500}
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
        draggable
      />
    </>
  );
}
