"use client";
import { useState } from "react";

export default function CoursesPage() {
  const [activeAction, setActiveAction] = useState(null);
  const [form, setForm] = useState({
    studentId: "",
    departmentId: "",
    courseId: "",
    courseName: ""
  });
  const [courses, setCourses] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      studentId: "",
      departmentId: "",
      courseId: "",
      courseName: ""
    });
  };

  const handleAdd = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        alert("Course added successfully!");
        resetForm();
      } else {
        alert("Failed to add course");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/courses/${form.courseId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ courseName: form.courseName })
        }
      );
      if (res.ok) {
        alert("Course updated successfully!");
        resetForm();
      } else {
        alert("Failed to update course");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/courses/${form.courseId}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        alert("Course deleted successfully!");
        resetForm();
      } else {
        alert("Failed to delete course");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleView = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/courses");
      const data = await res.json();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Courses Management</h1>

      <div className="space-x-2 mb-4">
        <button
          onClick={() => setActiveAction("add")}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Add Course
        </button>
        <button
          onClick={() => setActiveAction("update")}
          className="px-4 py-2 bg-yellow-500 text-white rounded"
        >
          Update Course
        </button>
        <button
          onClick={() => setActiveAction("delete")}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Delete Course
        </button>
        <button
          onClick={() => {
            setActiveAction("view");
            handleView();
          }}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          View Courses
        </button>
      </div>

      {activeAction === "add" && (
        <div className="space-y-4 max-w-md">
          <input
            type="text"
            name="studentId"
            value={form.studentId}
            onChange={handleChange}
            placeholder="Student ID"
            className="border p-2 w-full"
          />
          <input
            type="text"
            name="departmentId"
            value={form.departmentId}
            onChange={handleChange}
            placeholder="Department ID"
            className="border p-2 w-full"
          />
          <input
            type="text"
            name="courseId"
            value={form.courseId}
            onChange={handleChange}
            placeholder="Course ID"
            className="border p-2 w-full"
          />
          <input
            type="text"
            name="courseName"
            value={form.courseName}
            onChange={handleChange}
            placeholder="Course Name"
            className="border p-2 w-full"
          />
          <button
            onClick={handleAdd}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Save
          </button>
        </div>
      )}

      {activeAction === "update" && (
        <div className="space-y-4 max-w-md">
          <input
            type="text"
            name="courseId"
            value={form.courseId}
            onChange={handleChange}
            placeholder="Course ID"
            className="border p-2 w-full"
          />
          <input
            type="text"
            name="courseName"
            value={form.courseName}
            onChange={handleChange}
            placeholder="New Course Name"
            className="border p-2 w-full"
          />
          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Update
          </button>
        </div>
      )}

      {activeAction === "delete" && (
        <div className="space-y-4 max-w-md">
          <input
            type="text"
            name="courseId"
            value={form.courseId}
            onChange={handleChange}
            placeholder="Course ID"
            className="border p-2 w-full"
          />
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Delete
          </button>
        </div>
      )}

      {activeAction === "view" && (
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">Course ID</th>
                <th className="p-2 border">Course Name</th>
                <th className="p-2 border">Student ID</th>
                <th className="p-2 border">Department ID</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.courseId} className="border-t">
                  <td className="p-2 border text-center">{c.courseId}</td>
                  <td className="p-2 border text-center">{c.courseName}</td>
                  <td className="p-2 border text-center">{c.studentId}</td>
                  <td className="p-2 border text-center">{c.departmentId}</td>
                </tr>
              ))}
              {courses.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="p-2 border text-center text-gray-500"
                  >
                    No courses found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
