import { useState } from "react";
import SavedReports from "../component/SavedReports";

export default function BillingReport() {
  const [form, setForm] = useState({
    billNo: "",
    consignor: "",
    consignee: "",
    date: "",
    origin: "",
    destination: "",
    weight: "",
    rate: "",
    total: 0,
  });
  const [reports, setReports] = useState([])

  // Dummy dropdown options (future me master se aayenge)
  const origins = ["Indore", "Bhopal", "Ujjain"];
  const destinations = ["Mumbai", "Pune", "Delhi"];

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedForm = { ...form, [name]: value };

    // Auto calculate total
    if (name === "weight" || name === "rate") {
      const weight = parseFloat(
        name === "weight" ? value : updatedForm.weight
      ) || 0;
      const rate = parseFloat(name === "rate" ? value : updatedForm.rate) || 0;
      updatedForm.total = weight * rate;
    }

    setForm(updatedForm);
  };

  // Handle clear
  const handleClear = () => {
    setForm({
      billNo: "",
      consignor: "",
      consignee: "",
      date: "",
      origin: "",
      destination: "",
      weight: "",
      rate: "",
      total: 0,
     
    });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setReports([...reports, form]);
    alert("Billing Report Saved!");
    console.log(form);
  };

  return (
    <div className="container mx-auto p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          Billing Report Form
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Bill No */}
          <div>
            <label className="block mb-2 font-medium">Bill No</label>
            <input
              type="text"
              name="billNo"
              value={form.billNo}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Bill No"
              required
            />
          </div>

          {/* Date */}
          <div>
            <label className="block mb-2 font-medium">Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Consignor */}
          <div>
            <label className="block mb-2 font-medium">Consignor</label>
            <input
              type="text"
              name="consignor"
              value={form.consignor}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Consignor"
              required
            />
          </div>

          {/* Consignee */}
          <div>
            <label className="block mb-2 font-medium">Consignee</label>
            <input
              type="text"
              name="consignee"
              value={form.consignee}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Consignee"
              required
            />
          </div>

          {/* Origin */}
          <div>
            <label className="block mb-2 font-medium">Origin</label>
            <select
              name="origin"
              value={form.origin}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
              required
            >
              <option value="">Select Origin</option>
              {origins.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          {/* Destination */}
          <div>
            <label className="block mb-2 font-medium">Destination</label>
            <select
              name="destination"
              value={form.destination}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
              required
            >
              <option value="">Select Destination</option>
              {destinations.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Weight */}
          <div>
            <label className="block mb-2 font-medium">Weight (kg)</label>
            <input
              type="number"
              name="weight"
              value={form.weight}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Weight"
              step="0.01"
              required
            />
          </div>

          {/* Rate */}
          <div>
            <label className="block mb-2 font-medium">Rate (/kg)</label>
            <input
              type="number"
              name="rate"
              value={form.rate}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Rate"
              step="0.01"
              required
            />
          </div>

          {/* Total */}
          <div>
            <label className="block mb-2 font-medium">Total</label>
            <input
              type="number"
              name="total"
              value={form.total}
              readOnly
              className="w-full border rounded-lg p-2 bg-gray-100 text-gray-700"
            />
          </div>

        

          {/* Buttons */}
          <div className="md:col-span-2 flex justify-end gap-4 mt-4">
            <button
              type="button"
              onClick={handleClear}
              className="bg-gray-300 hover:bg-gray-400 text-black px-6 py-2 rounded-lg transition"
            >
              Clear
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg transition"
            >
              Save Report
            </button>
          </div>
        </form>
        <SavedReports reports={reports} />
      </div>
    </div>
  );
}
