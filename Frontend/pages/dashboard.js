"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Students from "@/components/Students";
import Teachers from "@/components/Teachers";
import Department from "@/components/Department";
import CoursesPage from "@/components/Course";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="flex h-screen">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 p-6 overflow-y-auto">
        {activeSection === "dashboard" && (
          <h1 className="text-3xl font-bold">Welcome Admin</h1>
        )}
        {activeSection === "students" && <Students />}
        {activeSection === "teachers" && <Teachers />}
        {activeSection === "courses" && <CoursesPage />}
        {activeSection === "departments" && <Department />}
      </main>
    </div>
  );
}
