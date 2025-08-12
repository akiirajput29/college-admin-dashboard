"use client";
import { useRouter } from "next/navigation";

export default function Sidebar({ activeSection, setActiveSection }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/login");
  };

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col justify-between">
      <div>
        <div
          className="p-4 text-2xl font-bold border-b border-gray-700 cursor-pointer"
          onClick={() => setActiveSection("dashboard")}
        >
          Admin Dashboard
        </div>
        <nav>
          <button
            className={`w-full text-left p-4 hover:bg-gray-700 ${
              activeSection === "students" ? "bg-gray-700" : ""
            }`}
            onClick={() => setActiveSection("students")}
          >
            Students
          </button>
          <button
            className={`w-full text-left p-4 hover:bg-gray-700 ${
              activeSection === "teachers" ? "bg-gray-700" : ""
            }`}
            onClick={() => setActiveSection("teachers")}
          >
            Teachers
          </button>
          <button
            className={`w-full text-left p-4 hover:bg-gray-700 ${
              activeSection === "courses" ? "bg-gray-700" : ""
            }`}
            onClick={() => setActiveSection("courses")}
          >
            Courses
          </button>
          <button
            className={`w-full text-left p-4 hover:bg-gray-700 ${
              activeSection === "departments" ? "bg-gray-700" : ""
            }`}
            onClick={() => setActiveSection("departments")}
          >
            Departments
          </button>
        </nav>
      </div>
      <div>
        <button
          className="w-full p-4 bg-red-600 hover:bg-red-700"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
