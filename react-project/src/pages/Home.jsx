// src/pages/Home.jsx
import { Link } from "react-router-dom";

export default function Home() {
  const modules = [
    { name: "Billing Report", path: "/billing" },
    { name: "Branch Master", path: "/branch" },
    { name: "Consignor Master", path: "/consignor" },
    { name: "Docket Allotment", path: "/docket" },
    { name: "Location Master", path: "/location" },
    { name: "Master Process", path: "/process" },
  ];

  return (
    <div className="container mx-auto">
      {/* Hero Section */} 
      <section className="my-18 text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to Courier Management System</h1>
        <p className="text-gray-700">Manage all courier operations efficiently from a single dashboard.</p>
      </section>

      {/* Module Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((mod) => (
          <Link
            key={mod.name}
            to={mod.path}
            className="bg-blue-400 text-white p-6 rounded-lg shadow-md hover:bg-blue-500 transition duration-300"
          >
            <h2 className="text-xl font-semibold">{mod.name}</h2>
          </Link>
        ))}
      </section>
    </div>
  );
}
