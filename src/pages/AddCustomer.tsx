import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddCustomer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const customer = { name, email, phone };

    try {
      const response = await fetch("http://localhost:8083/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customer),
      });

      if (response.ok) {
        alert("✅ Customer added successfully!");
        setName("");
        setEmail("");
        setPhone("");
        navigate(-1); // Navigate back after successful addition
      } else {
        alert("❌ Failed to add customer");
      }
    } catch (error) {
      console.error("Error adding customer:", error);
    }
  };

  return (
    <div className="p-6 bg-gray-900 text-white rounded-lg shadow-lg w-96 mx-auto">
      <button onClick={() => navigate(-1)} className="mb-4 px-3 py-1 bg-gray-600 rounded hover:bg-gray-700">
        ← Back
      </button>
      <h2 className="text-2xl font-bold mb-4">Add New Customer</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 rounded text-black"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 rounded text-black"
          required
        />
        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-3 py-2 rounded text-black"
          required
        />
        <button type="submit" className="w-full bg-green-600 py-2 rounded-lg hover:bg-green-700">
          ➕ Add Customer
        </button>
      </form>
    </div>
  );
}
