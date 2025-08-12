"use client";
import { useState, useEffect } from "react";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState();
  const [form, setForm] = useState({
    id: "",
    name: "",
  });

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/teacher");
      const data = await res.json();
      setTeachers(data);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const resetForm = () => {
    setForm({
      id: "",
      name: "",
    });
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addTeacher = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/teacher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to add teacher");
      alert("Teacher added successfully");
      fetchTeachers();
      resetForm();
      setMode("view");
    } catch (error) {
      alert("Error adding teacher");
      console.error(error);
    }
  };

  const updateTeacher = async () => {
    try {
      if (!form.id) return alert("Enter Teacher ID to update:");
      const res = await fetch(`http://localhost:8080/api/teacher/${form.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to update teacher");
      alert("Teacher updated successfully");
      fetchTeachers();
      resetForm();
      setMode("view");
    } catch (error) {
      alert("Error updating teacher");
      console.error(error);
    }
  };

  const deleteTeacher = async () => {
    try {
      if (!form.id) return alert("Enter Teacher ID to delete:");
      const confirmed = confirm(`Delete teacher with ID ${form.id}?`);
      if (!confirmed) return;
      const res = await fetch(`http://localhost:8080/api/teacher/${form.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete teacher");
      alert("Teacher deleted successfully");
      fetchTeachers();
      resetForm();
      setMode("view");
    } catch (error) {
      alert("Error deleting teacher");
      console.error(error);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Teachers</h1>

      <div className="mb-4 space-x-2">
        <button
          onClick={() => {
            setMode("add");
            resetForm();
          }}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add Teacher
        </button>
        <button
          onClick={() => {
            setMode("update");
            resetForm();
          }}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Update Teacher
        </button>
        <button
          onClick={() => {
            setMode("delete");
            resetForm();
          }}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete Teacher
        </button>
        <button
          onClick={() => setMode("view")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Teachers
        </button>
      </div>

      {(mode === "add" || mode === "update" || mode === "delete") && (
        <div className="bg-white p-6 rounded shadow max-w-md mb-6">
          <h2 className="text-xl font-semibold mb-4 capitalize">{mode} Teacher</h2>

          {(mode === "delete" || mode === "update") && (
            <input
              type="text"
              name="id"
              placeholder="Teacher ID"
              value={form.id}
              onChange={handleInputChange}
              className="border p-2 mb-4 w-full"
              required
            />
          )}
          {(mode === "update") && (
            <input
              type="text"
              name="name"
              placeholder="Teacher Name"
              value={form.name}
              onChange={handleInputChange}
              className="border p-2 mb-4 w-full"
              required
            />
          )}

          {(mode === "add") && (
            <>
              <input
                type="text"
                name="name"
                placeholder="Teacher Name"
                value={form.name}
                onChange={handleInputChange}
                className="border p-2 mb-4 w-full"
                required={mode !== "delete"}
              />
            </>
          )}

          <div className="flex space-x-4">
            {mode === "add" && (
              <button onClick={addTeacher} className="bg-green-600 text-white px-4 py-2 rounded">
                Add
              </button>
            )}
            {mode === "update" && (
              <button onClick={updateTeacher} className="bg-yellow-600 text-white px-4 py-2 rounded">
                Update
              </button>
            )}
            {mode === "delete" && (
              <button onClick={deleteTeacher} className="bg-red-600 text-white px-4 py-2 rounded">
                Delete
              </button>
            )}
            <button
              onClick={() => {
                resetForm();
                setMode("view");
              }}
              className="bg-gray-600 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {mode === "view" && (
        <div className="overflow-auto">
          {loading ? (
            <p>Loading teachers...</p>
          ) : teachers.length === 0 ? (
            <p>No teachers found.</p>
          ) : (
            <table className="w-full bg-white rounded shadow border border-gray-300">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Name</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((t) => (
                  <tr key={t.id} className="border-t hover:bg-gray-100">
                    <td className="p-2 border text-center">{t.id}</td>
                    <td className="p-2 border text-center">{t.name}</td>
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
