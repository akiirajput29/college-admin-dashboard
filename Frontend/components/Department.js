"use client";
import { useState } from "react";

export default function Department() {
  const [mode, setMode] = useState(""); // "", "add", "view", "update", "delete"
  const [studentId, setStudentId] = useState("");
  const [deptId, setDeptId] = useState("");
  const [deptName, setDeptName] = useState("");
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  const reset = () => {
    setStudentId("");
    setDeptId("");
    setDeptName("");
  };

  const handleView = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/departments");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setDepartments(Array.isArray(data) ? data : []);
      setMode("view");
    } catch (err) {
      console.error(err);
      alert("Error fetching departments");
    } finally {
      setLoading(false);
    }
  };


  const handleAdd = async (e) => {
    e?.preventDefault();
    if (!studentId || !deptId || !deptName) {
      alert("Enter Student ID, Department ID and Department Name:");
      return;
    }
    setLoading(true);
    try {
      const payload = { id: Number(deptId), name: deptName };
      const res = await fetch(`http://localhost:8080/api/departments?studentId=${studentId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Server error adding department");
      }
      const saved = await res.json();
      alert("Department added");
      reset();

      if (mode === "view") handleView();
      else setMode(""); 
    } catch (err) {
      console.error(err);
      alert("Error adding department: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };


  const handleUpdate = async (e) => {
    e?.preventDefault();
    if (!deptId || !deptName) {
      alert("Enter Department ID and new name:");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8080/api/departments/${deptId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: deptName }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Server error updating");
      }
      const updated = await res.json();
      alert("Department updated");
      reset();
      if (mode === "view") handleView();
      else setMode("");
    } catch (err) {
      console.error(err);
      alert("Error updating department: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  // Delete: requires deptId
  const handleDelete = async (e) => {
    e?.preventDefault();
    if (!deptId) {
      alert("Enter Department ID to delete:");
      return;
    }
    if (!confirm(`Delete department ${deptId}?`)) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8080/api/departments/${deptId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Server error deleting");
      }
      alert("Department deleted");
      reset();
      if (mode === "view") handleView();
      else setMode("");
    } catch (err) {
      console.error(err);
      alert("Error deleting department: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Departments</h1>

      <div className="space-x-2 mb-4">
        <button onClick={() => { setMode("add"); reset(); }} className="px-4 py-2 bg-green-600 text-white rounded">Add Department</button>
        <button onClick={() => { setMode("update"); reset(); }} className="px-4 py-2 bg-yellow-500 text-white rounded">Update Department</button>
        <button onClick={() => { setMode("delete"); reset(); }} className="px-4 py-2 bg-red-600 text-white rounded">Delete Department</button>
        <button onClick={() => handleView()} className="px-4 py-2 bg-blue-600 text-white rounded">View Departments</button>
      </div>

      {mode === "add" && (
        <form onSubmit={handleAdd} className="space-y-3">
          <div>
            <label className="block text-sm">Student ID</label>
            <input className="border p-2 w-full" value={studentId} onChange={(e) => setStudentId(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm">Department ID (manual)</label>
            <input className="border p-2 w-full" value={deptId} onChange={(e) => setDeptId(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm">Department Name</label>
            <input className="border p-2 w-full" value={deptName} onChange={(e) => setDeptName(e.target.value)} />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? "Saving..." : "Save"}</button>
            <button type="button" onClick={() => { reset(); setMode(""); }} className="bg-gray-200 px-4 py-2 rounded">Cancel</button>
          </div>
        </form>
      )}

      {mode === "update" && (
        <form onSubmit={handleUpdate} className="space-y-3">
          <div>
            <label className="block text-sm">Department ID</label>
            <input className="border p-2 w-full" value={deptId} onChange={(e) => setDeptId(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm">New Department Name</label>
            <input className="border p-2 w-full" value={deptName} onChange={(e) => setDeptName(e.target.value)} />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="bg-yellow-500 text-white px-4 py-2 rounded" disabled={loading}>{loading ? "Updating..." : "Update"}</button>
            <button type="button" onClick={() => { reset(); setMode(""); }} className="bg-gray-200 px-4 py-2 rounded">Cancel</button>
          </div>
        </form>
      )}

      {mode === "delete" && (
        <form onSubmit={handleDelete} className="space-y-3">
          <div>
            <label className="block text-sm">Department ID</label>
            <input className="border p-2 w-full" value={deptId} onChange={(e) => setDeptId(e.target.value)} />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? "Deleting..." : "Delete"}</button>
            <button type="button" onClick={() => { reset(); setMode(""); }} className="bg-gray-200 px-4 py-2 rounded">Cancel</button>
          </div>
        </form>
      )}

      {mode === "view" && (
        <div className="mt-4">
          {loading ? <p>Loading...</p> : departments.length === 0 ? <p>No departments found.</p> : (
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 border">Department ID</th>
                  <th className="p-2 border">Department Name</th>
                  <th className="p-2 border">Student ID</th>
                  <th className="p-2 border">Student Name</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((d) => (
                  <tr key={d.id}>
                    <td className="p-2 border text-center">{d.id}</td>
                    <td className="p-2 border text-center">{d.name}</td>
                    <td className="p-2 border text-center">{d.student ? d.student.id : "N/A"}</td>
                    <td className="p-2 border text-center">{d.student ? d.student.name : "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
