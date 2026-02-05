import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-400 text-white shadow-md relative">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold">Courier Management</h1>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-5 font-semibold">
          <Link to="/" className="hover:text-gray-200">
            Home
          </Link>
          <Link to="/billing" className="hover:text-gray-200">
            Billing Report
          </Link>
          <Link to="/branch" className="hover:text-gray-200">
            Branch Master
          </Link>
          <Link to="/consignor" className="hover:text-gray-200">
            Consignor Master
          </Link>
          <Link to="/docket" className="hover:text-gray-200">
            Docket Allotment
          </Link>
          <Link to="/location" className="hover:text-gray-200">
            Location Master
          </Link>
          <Link to="/process" className="hover:text-gray-200">
            Master Process
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-blue-500 overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 p-4" : "max-h-0 p-0"
        }`}
      >
        <Link
          to="/"
          className="block hover:text-gray-200 py-2"
          onClick={() => setIsOpen(false)}
        >
          Home
        </Link>
        <Link
          to="/billing"
          className="block hover:text-gray-200 py-2"
          onClick={() => setIsOpen(false)}
        >
          Billing Report
        </Link>
        <Link
          to="/branch"
          className="block hover:text-gray-200 py-2"
          onClick={() => setIsOpen(false)}
        >
          Branch Master
        </Link>
        <Link
          to="/consignor"
          className="block hover:text-gray-200 py-2"
          onClick={() => setIsOpen(false)}
        >
          Consignor Master
        </Link>
        <Link
          to="/docket"
          className="block hover:text-gray-200 py-2"
          onClick={() => setIsOpen(false)}
        >
          Docket Allotment
        </Link>
        <Link
          to="/location"
          className="block hover:text-gray-200 py-2"
          onClick={() => setIsOpen(false)}
        >
          Location Master
        </Link>
        <Link
          to="/process"
          className="block hover:text-gray-200 py-2"
          onClick={() => setIsOpen(false)}
        >
          Master Process
        </Link>
      </div>
    </nav>
  );
}
