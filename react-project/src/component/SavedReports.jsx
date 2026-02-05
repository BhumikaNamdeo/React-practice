export default function SavedReports({ reports }) {
  if (reports.length === 0) {
    return <p className="mt-4 text-gray-500">No reports saved yet.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg shadow mt-8">
      <table className="w-full text-left divide-y divide-gray-200">
        <thead className="bg-blue-100 text-blue-700">
          <tr>
            <th className="px-3 py-2 text-sm md:text-base">Bill No</th>
            <th className="px-3 py-2 text-sm md:text-base">Date</th>
            <th className="px-3 py-2 text-sm md:text-base">Consignor</th>
            <th className="px-3 py-2 text-sm md:text-base">Consignee</th>
            <th className="px-3 py-2 text-sm md:text-base">Origin</th>
            <th className="px-3 py-2 text-sm md:text-base">Destination</th>
            <th className="px-3 py-2 text-sm md:text-base">Weight</th>
            <th className="px-3 py-2 text-sm md:text-base">Rate</th>
            <th className="px-3 py-2 text-sm md:text-base">Total</th>
            
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {reports.map((r, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="px-3 py-2 text-sm md:text-base">{r.billNo}</td>
              <td className="px-3 py-2 text-sm md:text-base">{r.date}</td>
              <td className="px-3 py-2 text-sm md:text-base">{r.consignor}</td>
              <td className="px-3 py-2 text-sm md:text-base">{r.consignee}</td>
              <td className="px-3 py-2 text-sm md:text-base">{r.origin}</td>
              <td className="px-3 py-2 text-sm md:text-base">{r.destination}</td>
              <td className="px-3 py-2 text-sm md:text-base">{r.weight}</td>
              <td className="px-3 py-2 text-sm md:text-base">{r.rate}</td>
              <td className="px-3 py-2 text-sm md:text-base">{r.total}</td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
