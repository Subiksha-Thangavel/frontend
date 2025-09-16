import React, { useState } from "react";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import SuccessPage from "./pages/SuccessPage";
import OverviewPage from "./pages/dashboard/OverviewPage";
import ManagementPage from "./pages/dashboard/ManagementPage";
import TeachersPage from "./pages/dashboard/TeachersPage";
import AnalyticsPage from "./pages/dashboard/AnalyticsPage";

function App() {
  const [currentPage, setCurrentPage] = useState("login"); // login, signup, success, dashboard
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, students, teachers, departments, subjects, timetable, attendance, tasks, reports

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentPage("success");
  };

  const handleSignupSuccess = (user) => {
    setCurrentUser(user);
    setCurrentPage("success");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage("login");
  };

  const handleContinueToDashboard = () => {
    setCurrentPage("dashboard");
    setActiveTab("dashboard");
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "login":
        return (
          <LoginPage 
            onLogin={handleLogin}
            onSwitchToSignup={() => setCurrentPage("signup")}
          />
        );
      case "signup":
        return (
          <SignupPage 
            onSignupSuccess={handleSignupSuccess}
            onSwitchToLogin={() => setCurrentPage("login")}
          />
        );
      case "success":
        return (
          <SuccessPage 
            user={currentUser}
            onLogout={handleLogout}
            onContinue={handleContinueToDashboard}
          />
        );
      case "dashboard":
        return (
          <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f3f4f6" }}>
            {/* Left Sidebar */}
            <aside style={{
              width: "240px",
              backgroundColor: "#0f172a",
              color: "white",
              display: "flex",
              flexDirection: "column",
              position: "sticky",
              top: 0,
              height: "100vh"
            }}>
              <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ fontWeight: 700, fontSize: "16px" }}>Smart Curriculum System</div>
              </div>
              <nav style={{ padding: "0.75rem 0" }}>
                {[
                  { id: "dashboard", label: "Dashboard", icon: "🏠" },
                  { id: "students", label: "Students", icon: "🧑‍🎓" },
                  { id: "teachers", label: "Teachers", icon: "🧑‍🏫" },
                  { id: "departments", label: "Departments", icon: "🏢" },
                  { id: "subjects", label: "Subjects", icon: "📚" },
                  { id: "timetable", label: "Timetable", icon: "🗓️" },
                  { id: "attendance", label: "Attendance", icon: "✅" },
                  { id: "tasks", label: "Tasks", icon: "📝" },
                  { id: "reports", label: "Reports", icon: "📈" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.75rem 1rem",
                      backgroundColor: activeTab === item.id ? "#1e293b" : "transparent",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      fontSize: "14px"
                    }}
                    onMouseOver={(e) => {
                      if (activeTab !== item.id) {
                        e.currentTarget.style.backgroundColor = "#162336";
                      }
                    }}
                    onMouseOut={(e) => {
                      if (activeTab !== item.id) {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }
                    }}
                  >
                    <span style={{ width: "20px" }}>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </aside>

            {/* Main Area */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              {/* Top Header inside main */}
              <div style={{
                backgroundColor: "white",
                padding: "0.75rem 1rem",
                borderBottom: "1px solid #e5e7eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}>
                <div style={{ fontWeight: 600 }}>Admin Dashboard</div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ fontSize: "14px", color: "#334155" }}>{currentUser?.fullName || "Admin"}</div>
                  <button
                    onClick={handleLogout}
                    style={{
                      backgroundColor: "#1e40af",
                      color: "white",
                      border: "none",
                      padding: "0.4rem 0.7rem",
                      borderRadius: "6px",
                      cursor: "pointer"
                    }}
                  >
                    Logout
                  </button>
                </div>
              </div>

              {/* Page Content */}
              <div style={{ padding: "1rem" }}>
                {activeTab === "dashboard" && <OverviewPage />}
                {activeTab === "teachers" && <TeachersPage />}
                {activeTab === "students" && (
                  <div style={{ backgroundColor: "white", padding: "1rem", borderRadius: "8px", border: "1px solid #e5e7eb" }}>Students page coming soon.</div>
                )}
                {activeTab === "departments" && (
                  <div style={{ backgroundColor: "white", padding: "1rem", borderRadius: "8px", border: "1px solid #e5e7eb" }}>Departments page coming soon.</div>
                )}
                {activeTab === "subjects" && (
                  <div style={{ backgroundColor: "white", padding: "1rem", borderRadius: "8px", border: "1px solid #e5e7eb" }}>Subjects page coming soon.</div>
                )}
                {activeTab === "timetable" && (
                  <div style={{ backgroundColor: "white", padding: "1rem", borderRadius: "8px", border: "1px solid #e5e7eb" }}>Timetable page coming soon.</div>
                )}
                {activeTab === "attendance" && <ManagementPage />}
                {activeTab === "tasks" && (
                  <div style={{ backgroundColor: "white", padding: "1rem", borderRadius: "8px", border: "1px solid #e5e7eb" }}>Tasks page coming soon.</div>
                )}
                {activeTab === "reports" && <AnalyticsPage />}
              </div>
            </div>
          </div>
        );
      default:
        return <LoginPage onLogin={handleLogin} onSwitchToSignup={() => setCurrentPage("signup")} />;
    }
  };

  return (
    <div>
      {renderCurrentPage()}
    </div>
  );
}

export default App;
