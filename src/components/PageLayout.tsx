import { Link, useNavigate } from "react-router-dom";

export default function PageLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="flex h-screen text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 bg-opacity-95 p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-8">⚡ ConnectFlow CRM</h1>
          <nav className="flex flex-col gap-4">
            <Link to="/" className="hover:text-blue-400">🏠 Dashboard</Link>
            <Link to="/customers" className="hover:text-blue-400">👥 Customers</Link>
            <Link to="/leads" className="hover:text-blue-400">📈 Leads</Link>
            <Link to="/deals" className="hover:text-blue-400">💼 Deals</Link>
            <Link to="/tasks" className="hover:text-blue-400">✅ Tasks</Link>
          </nav>
        </div>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="mt-6 py-2 px-4 bg-red-500 hover:bg-red-600 rounded-lg font-semibold"
        >
          🚪 Logout
        </button>
      </aside>

      {/* Main content with background */}
      <main
        className="flex-1 relative overflow-y-auto p-6"
        style={{
          backgroundImage: "url('/image.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay - added extra padding */}
        <div className="bg-black bg-opacity-30 rounded-2xl p-6 min-h-full mt-6">
          {children}
        </div>
      </main>
    </div>
  );
}
