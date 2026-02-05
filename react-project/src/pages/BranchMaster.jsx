// src/pages/BranchMaster.jsx
import React, { useState } from "react";

export default function BranchMaster() {
  const initialForm = {
    branchName: "",
    contactPerson: "",
    address: "",
    district: "",
    password: "",
    email: "",
    remarks: "",
  };

  const [formData, setFormData] = useState(initialForm);
  const [branches, setBranches] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add new branch
  const handleSubmit = () => {
    if (isEditing) {
      const updatedBranches = [...branches];
      updatedBranches[editIndex] = formData;
      setBranches(updatedBranches);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setBranches([...branches, formData]);
    }
    setFormData(initialForm);
  };

  // Edit existing branch
  const handleEdit = (index) => {
    setFormData(branches[index]);
    setIsEditing(true);
    setEditIndex(index);
  };

  // Cancel editing or adding
  const handleCancel = () => {
    setFormData(initialForm);
    setIsEditing(false);
    setEditIndex(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Branch Master</h1>

      {/* Form */}
      <div className="bg-white p-6 rounded shadow-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="branchName"
            placeholder="Branch Name"
            value={formData.branchName}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="contactPerson"
            placeholder="Contact Person"
            value={formData.contactPerson}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="district"
            placeholder="District"
            value={formData.district}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="email"
            name="email"
            placeholder="Email ID"
            value={formData.email}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <textarea
            name="address"
            placeholder="Address / Location"
            value={formData.address}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <textarea
            name="remarks"
            placeholder="Remarks"
            value={formData.remarks}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
        </div>

        {/* Buttons */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            {isEditing ? "Edit" : "Submit"}
          </button>
          <button
            onClick={handleCancel}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            onClick={() => setFormData(initialForm)}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Add New
          </button>
        </div>
      </div>

      {/* Branches Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">Branch Name</th>
              <th className="p-2 border">Contact Person</th>
              <th className="p-2 border">Address</th>
              <th className="p-2 border">District</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Remarks</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {branches.map((branch, index) => (
              <tr key={index} className="text-center">
                <td className="p-2 border">{branch.branchName}</td>
                <td className="p-2 border">{branch.contactPerson}</td>
                <td className="p-2 border">{branch.address}</td>
                <td className="p-2 border">{branch.district}</td>
                <td className="p-2 border">{branch.email}</td>
                <td className="p-2 border">{branch.remarks}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-yellow-400 px-2 py-1 rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      const updated = branches.filter((_, i) => i !== index);
                      setBranches(updated);
                    }}
                    className="bg-red-500 px-2 py-1 rounded text-white"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {branches.length === 0 && (
              <tr>
                <td colSpan="7" className="p-2">
                  No branches added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
