"use client";
import { useState, useEffect } from "react";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState(); 
  const [form, setForm] = useState({
    id: "",
    name: "",
    gender: "",
    address: "",
    date_of_birth: "",
  });

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/students");
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const resetForm = () => {
    setForm({
      id: "",
      name: "",
      gender: "",
      address: "",
      date_of_birth: "",
    });
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addStudent = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to add student");
      alert("Student added successfully");
      fetchStudents();
      resetForm();
      setMode("view");
    } catch (error) {
      alert("Error adding student");
      console.error(error);
    }
  };

  const updateStudent = async () => {
    try {
      if (!form.id) return alert("Enter Student ID to update:");
      const res = await fetch(`http://localhost:8080/api/students/${form.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to update student");
      alert("Student updated successfully");
      fetchStudents();
      resetForm();
      setMode("view");
    } catch (error) {
      alert("Error updating student");
      console.error(error);
    }
  };

  const deleteStudent = async () => {
    try {
      if (!form.id) return alert("Enter Student ID to delete:");
      const confirmed = confirm(`Delete student with ID ${form.id}?`);
      if (!confirmed) return;
      const res = await fetch(`http://localhost:8080/api/students/${form.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete student");
      alert("Student deleted successfully");
      fetchStudents();
      resetForm();
      setMode("view");
    } catch (error) {
      alert("Error deleting student");
      console.error(error);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Students</h1>

      <div className="mb-4 space-x-2">
        <button
          onClick={() => {
            setMode("add");
            resetForm();
          }}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add Student
        </button>
        <button
          onClick={() => {
            setMode("update");
            resetForm();
          }}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Update Student
        </button>
        <button
          onClick={() => {
            setMode("delete");
            resetForm();
          }}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete Student
        </button>
        <button
          onClick={() => setMode("view")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Students
        </button>
      </div>

      {(mode === "add" || mode === "update" || mode === "delete") && (
        <div className="bg-white p-6 rounded shadow max-w-md mb-6">
          <h2 className="text-xl font-semibold mb-4 capitalize">{mode} Student</h2>

          {(mode === "delete") && (
            <input
              type="text"
              name="id"
              placeholder="Student ID"
              value={form.id}
              onChange={handleInputChange}
              className="border p-2 mb-4 w-full"
              required
            />
          )}

          {(mode==="add" || mode==="update") && (
            <>
                {mode==="update" && (
                    <input
                        type="number"
                        name="id"
                        placeholder="Student ID"
                        value={form.id}
                        onChange={handleInputChange}
                        className="border p-2 mb-4 w-full"
                        required
                    />
                )}

                {(mode==="add" || mode==="update") && (
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={form.name}
                        onChange={handleInputChange}
                        className="border p-2 mb-4 w-full"
                        required
                    />
                )}

                <input
                    type="text"
                    name="gender"
                    placeholder="Gender"
                    value={form.gender}
                    onChange={handleInputChange}
                    className="border p-2 mb-4 w-full"
                    required
                />
                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={handleInputChange}
                    className="border p-2 mb-4 w-full"
                    required
                />
                <input
                    type="date"
                    name="date_of_birth"
                    placeholder="DOB"
                    value={form.date_of_birth}
                    onChange={handleInputChange}
                    className="border p-2 mb-4 w-full"
                    required
                />
            </>
          )}

          <div className="flex space-x-4">
            {mode === "add" && (
              <button onClick={addStudent} className="bg-green-600 text-white px-4 py-2 rounded">
                Add
              </button>
            )}
            {mode === "update" && (
              <button onClick={updateStudent} className="bg-yellow-600 text-white px-4 py-2 rounded">
                Update
              </button>
            )}
            {mode === "delete" && (
              <button onClick={deleteStudent} className="bg-red-600 text-white px-4 py-2 rounded">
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
            <p>Loading students...</p>
          ) : students.length === 0 ? (
            <p>No students found.</p>
          ) : (
            <table className="w-full bg-white rounded shadow border border-gray-300">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Gender</th>
                  <th className="p-2 border">Address</th>
                  <th className="p-2 border">DOB</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id} className="border-t hover:bg-gray-100">
                    <td className="p-2 border text-center">{s.id}</td>
                    <td className="p-2 border text-center">{s.name}</td>
                    <td className="p-2 border text-center">{s.gender}</td>
                    <td className="p-2 border text-center">{s.address}</td>
                    <td className="p-2 border text-center">{s.date_of_birth}</td>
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
