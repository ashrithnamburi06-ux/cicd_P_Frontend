export function CustomerManagement() {
  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold h-wow">Customers</h1>
        <p className="text-base text-slate-200">Manage and track customer relationships here.</p>
      </div>

      <div className="card-glass p-6">
        <div className="text-sm text-slate-200">Demo customer table with wow theme.</div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-100">
            <thead>
              <tr className="text-slate-300">
                <th className="pb-2">Name</th>
                <th className="pb-2">Company</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-white/10">
                <td className="py-3">Asha Singh</td>
                <td className="py-3">Solaris</td>
                <td className="py-3">Active</td>
              </tr>
              <tr className="border-t border-white/10">
                <td className="py-3">Marc Lopez</td>
                <td className="py-3">Nova</td>
                <td className="py-3">Lead</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CustomerManagement;