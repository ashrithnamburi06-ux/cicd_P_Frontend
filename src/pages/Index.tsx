import PageLayout from "../components/PageLayout";

export default function Index() {
  return (
    <PageLayout>
      <h1 className="text-4xl font-bold mb-6">⚡ Dashboard</h1>
      <p className="text-lg mb-6">
        Welcome to <strong>ConnectFlow CRM</strong>. This is your central hub to
        monitor business performance and quickly access your customers, leads,
        deals, and tasks.
      </p>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold">👥 120</h2>
          <p>Total Customers</p>
        </div>
        <div className="bg-green-500 text-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold">📈 35</h2>
          <p>Active Leads</p>
        </div>
        <div className="bg-yellow-500 text-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold">💼 15</h2>
          <p>Ongoing Deals</p>
        </div>
        <div className="bg-red-500 text-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold">✅ 42</h2>
          <p>Pending Tasks</p>
        </div>
      </div>
    </PageLayout>
  );
}
