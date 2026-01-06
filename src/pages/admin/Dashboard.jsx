import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import ServicesEditor from "../../components/admin/ServicesEditor";
import TeacherCardEditor from "../../components/admin/TeacherCardEditor";
import { FaSignOutAlt, FaTachometerAlt } from "react-icons/fa";

const Dashboard = () => {
  const { logout, currentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/admin/login");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-cairo" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <FaTachometerAlt className="text-blue-600 text-2xl ml-2" />
              <h1 className="text-xl font-bold text-gray-800">
                لوحة تحكم المسؤول
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-600 text-sm hidden sm:block">
                {currentUser && currentUser.email}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors px-3 py-2 rounded-md hover:bg-gray-50"
              >
                <FaSignOutAlt />
                <span>تسجيل الخروج</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="space-y-6">
          <ServicesEditor />
          <TeacherCardEditor />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
