import React, { useState, useEffect } from "react";
import cjcLogo from "./assets/logo (1).jpeg";
import {
  LogOut,
  Users,
  UserCheck,
  Shield,
  UserPlus,
  Layers,
  ChevronDown,
  ChevronRight,
  BookOpen,
  User,
  Settings,
  Trash2,
  Lock,
  Plus,
  Calendar,
  Menu,
  X
} from "lucide-react";

export default function CJCDashboard() {
  const [systemRole, setSystemRole] = useState("ADMIN");
  const [isAdminDropdownOpen, setIsAdminDropdownOpen] = useState(false);
  const [currentView, setCurrentView] = useState("ADMIN_OVERVIEW");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);

  // Fallback responsiveness listener using standard React hooks instead of utility classes
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobileView(mobile);
      if (!mobile) setIsMobileMenuOpen(false);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleRoleChange = (role) => {
    setSystemRole(role);
    setIsMobileMenuOpen(false);
    if (role === "ADMIN") {
      setIsAdminDropdownOpen(false);
      setCurrentView("ADMIN_OVERVIEW");
    } else if (role === "TEACHER") {
      setIsAdminDropdownOpen(false);
      setCurrentView("TEACHER_ROSTER");
    } else if (role === "STUDENT") {
      setIsAdminDropdownOpen(false);
      setCurrentView("STUDENT_PROFILE");
    }
  };

  const handleNavClick = (view) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  // Color Theme Variables mapped back out of Tailwind specs
  const colors = {
    ADMIN: "#4f46e5",
    TEACHER: "#7c3aed",
    STUDENT: "#059669",
    bgMain: "#F4F7FE",
    textMain: "#1E293B",
    border: "#e2e8f0",
    textLight: "#94a3b8"
  };

  const SidebarContent = () => (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "24px" }}>
        
        {/* Brand Section */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "12px", overflow: "hidden", backgroundColor: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${colors.border}` }}>
              <img src={cjcLogo} alt="Logo" style={{ height: "100%", width: "100%", objectFit: "contain" }} />
            </div>
            <div style={{ textAlign: "left" }}>
              <span style={{ fontSize: "16px", fontWeight: "900", color: "#0f172a", display: "block", lineHeight: "1.2" }}>EduPortal</span>
              <span style={{ fontSize: "10px", fontWeight: "700", color: "#4f46e5", textTransform: "uppercase", trackingSpace: "0.1em", display: "block", marginTop: "2px" }}>CJC Classes</span>
            </div>
          </div>
          {isMobileView && (
            <button onClick={() => setIsMobileMenuOpen(false)} style={{ padding: "6px", background: "none", border: "none", color: "#64748b", cursor: "pointer" }}>
              <X style={{ width: "20px", height: "20px" }} />
            </button>
          )}
        </div>

        {/* Role Selection Switcher */}
        <div style={{ backgroundColor: "#f8fafc", border: `1px solid ${colors.border}`, padding: "12px", borderRadius: "16px", textAlign: "left" }}>
          <span style={{ fontSize: "10px", fontWeight: "700", color: colors.textLight, textTransform: "uppercase", display: "block", marginBottom: "8px", paddingLeft: "4px" }}>
            Select Current Role
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <button 
              onClick={() => handleRoleChange("ADMIN")}
              style={{
                width: "100%", textAlign: "left", padding: "8px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: "700", border: systemRole === "ADMIN" ? "none" : `1px solid ${colors.border}`, cursor: "pointer",
                backgroundColor: systemRole === "ADMIN" ? colors.ADMIN : "#ffffff", color: systemRole === "ADMIN" ? "#ffffff" : "#475569"
              }}
            >
              ROLE_ADMIN
            </button>
            <button 
              onClick={() => handleRoleChange("TEACHER")}
              style={{
                width: "100%", textAlign: "left", padding: "8px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: "700", border: systemRole === "TEACHER" ? "none" : `1px solid ${colors.border}`, cursor: "pointer",
                backgroundColor: systemRole === "TEACHER" ? colors.TEACHER : "#ffffff", color: systemRole === "TEACHER" ? "#ffffff" : "#475569"
              }}
            >
              ROLE_TEACHER
            </button>
            <button 
              onClick={() => handleRoleChange("STUDENT")}
              style={{
                width: "100%", textAlign: "left", padding: "8px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: "700", border: systemRole === "STUDENT" ? "none" : `1px solid ${colors.border}`, cursor: "pointer",
                backgroundColor: systemRole === "STUDENT" ? colors.STUDENT : "#ffffff", color: systemRole === "STUDENT" ? "#ffffff" : "#475569"
              }}
            >
              ROLE_STUDENT
            </button>
          </div>
        </div>

        {/* Active Navigation Panels */}
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: "11px", fontWeight: "900", color: colors.textLight, textTransform: "uppercase", paddingLeft: "4px", marginBottom: "8px" }}>
            Active Panels
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {systemRole === "ADMIN" && (
              <>
                <button
                  onClick={() => {
                    setIsAdminDropdownOpen(!isAdminDropdownOpen);
                    handleNavClick("ADMIN_OVERVIEW");
                  }}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", fontSize: "12px", fontWeight: "700", borderRadius: "12px", border: "none", cursor: "pointer",
                    backgroundColor: isAdminDropdownOpen || currentView === "ADMIN_OVERVIEW" ? "#eef2ff" : "transparent",
                    color: isAdminDropdownOpen || currentView === "ADMIN_OVERVIEW" ? colors.ADMIN : "#475569"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <Shield style={{ width: "16px", height: "16px" }} />
                    <span>Admin Console</span>
                  </div>
                  {isAdminDropdownOpen ? <ChevronDown style={{ width: "12px", height: "12px" }} /> : <ChevronRight style={{ width: "12px", height: "12px" }} />}
                </button>

                {isAdminDropdownOpen && (
                  <div style={{ paddingLeft: "16px", marginTop: "4px", display: "flex", flexDirection: "column", gap: "4px", borderLeft: `1px solid ${colors.border}`, marginLeft: "20px" }}>
                    {[
                      { view: "ADMIN_OVERVIEW", label: "Console Home", icon: <Layers style={{ width: "14px", height: "14px" }} /> },
                      { view: "ADD_STUDENT", label: "Add Student", icon: <UserPlus style={{ width: "14px", height: "14px" }} /> },
                      { view: "VIEW_STUDENTS", label: "View Students", icon: <Users style={{ width: "14px", height: "14px" }} /> },
                      { view: "VIEW_TRAINERS", label: "View Trainers", icon: <UserCheck style={{ width: "14px", height: "14px" }} /> },
                      { view: "VIEW_BATCHES", label: "View Batches", icon: <Calendar style={{ width: "14px", height: "14px" }} /> }
                    ].map((item) => (
                      <button
                        key={item.view}
                        onClick={() => handleNavClick(item.view)}
                        style={{
                          width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "8px 12px", fontSize: "12px", border: "none", borderRadius: "8px", cursor: "pointer",
                          backgroundColor: currentView === item.view ? "#eef2ff" : "transparent",
                          color: currentView === item.view ? colors.ADMIN : "#64748b",
                          fontWeight: currentView === item.view ? "700" : "600"
                        }}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}

            {systemRole === "TEACHER" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <button
                  onClick={() => handleNavClick("TEACHER_ROSTER")}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px", fontSize: "12px", fontWeight: "700", borderRadius: "12px", border: "none", cursor: "pointer",
                    backgroundColor: currentView === "TEACHER_ROSTER" ? "#f5f3ff" : "transparent", color: currentView === "TEACHER_ROSTER" ? colors.TEACHER : "#475569"
                  }}
                >
                  <Users style={{ width: "16px", height: "16px" }} />
                  <span>Class Roster</span>
                </button>
                <button
                  onClick={() => handleNavClick("GRADING")}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px", fontSize: "12px", fontWeight: "700", borderRadius: "12px", border: "none", cursor: "pointer",
                    backgroundColor: currentView === "GRADING" ? "#f5f3ff" : "transparent", color: currentView === "GRADING" ? colors.TEACHER : "#475569"
                  }}
                >
                  <BookOpen style={{ width: "16px", height: "16px" }} />
                  <span>Grading Portal</span>
                </button>
              </div>
            )}

            {systemRole === "STUDENT" && (
              <button
                onClick={() => handleNavClick("STUDENT_PROFILE")}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px", fontSize: "12px", fontWeight: "700", borderRadius: "12px", border: "none", cursor: "pointer",
                  backgroundColor: currentView === "STUDENT_PROFILE" ? "#ecfdf5" : "transparent", color: currentView === "STUDENT_PROFILE" ? colors.STUDENT : "#475569"
                }}
              >
                <User style={{ width: "16px", height: "16px" }} />
                <span>Personal Profile</span>
              </button>
            )}
          </nav>
        </div>
      </div>

      {/* Footer Actions */}
      <div style={{ pt: "16px", borderTop: `1px solid ${colors.border}`, display: "flex", flexDirection: "column", gap: "4px", marginTop: "auto", textAlign: "left" }}>
        {systemRole === "ADMIN" && (
          <button
            onClick={() => handleNavClick("SETTINGS")}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px", fontSize: "12px", fontWeight: "700", borderRadius: "12px", border: "none", cursor: "pointer",
              backgroundColor: currentView === "SETTINGS" ? "#f1f5f9" : "transparent", color: currentView === "SETTINGS" ? "#0f172a" : "#475569"
            }}
          >
            <Settings style={{ width: "16px", height: "16px", color: "#64748b" }} />
            <span>System Settings</span>
          </button>
        )}

        <button style={{ width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px", fontSize: "12px", fontWeight: "700", color: "#f43f5e", backgroundColor: "transparent", border: "none", borderRadius: "12px", cursor: "pointer" }}>
          <LogOut style={{ width: "16px", height: "16px" }} />
          <span>Exit Session</span>
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", height: "100vh", backgroundColor: colors.bgMain, color: colors.textMain, fontFamily: "sans-serif", position: "relative", overflow: "hidden" }}>
      
      {/* Desktop Sidebar layout conditional rendering */}
      {!isMobileView && (
        <aside style={{ width: "256px", backgroundColor: "#ffffff", borderRight: `1px solid ${colors.border}`, display: "flex", flexDirection: "column", padding: "24px", zIndex: 10 }}>
          <SidebarContent />
        </aside>
      )}

      {/* Mobile Drawer Overlay */}
      {isMobileView && isMobileMenuOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(15, 23, 42, 0.4)", zIndex: 50, display: "flex", justifyContent: "flex-start" }}>
          <aside style={{ width: "256px", height: "100%", backgroundColor: "#ffffff", display: "flex", flexDirection: "column", padding: "24px", overflowY: "auto", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}>
            <SidebarContent />
          </aside>
          <div style={{ flex: 1 }} onClick={() => setIsMobileMenuOpen(false)}></div>
        </div>
      )}

      {/* Workspace Core Frame Container */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        
        {/* Top bar header workspace scope */}
        <header style={{ height: "64px", backgroundColor: "#ffffff", borderBottom: `1px solid ${colors.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {isMobileView && (
              <button onClick={() => setIsMobileMenuOpen(true)} style={{ padding: "8px", backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, borderRadius: "12px", cursor: "pointer", display: "flex", alignItems: "center" }}>
                <Menu style={{ width: "20px", height: "20px", color: "#475569" }} />
              </button>
            )}
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "12px", fontWeight: "700", color: colors.textLight, textTransform: "uppercase" }}>Scope Workspace:</span>
              <span style={{ fontSize: "14px", fontWeight: "900", color: "#1e293b" }}>Class Portal</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "12px", fontWeight: "700", color: colors.textLight, textTransform: "uppercase" }}>Status:</span>
            <span style={{
              fontSize: "12px", fontWeight: "900", padding: "4px 10px", borderRadius: "6px", border: "1px solid",
              backgroundColor: systemRole === "ADMIN" ? "#eef2ff" : systemRole === "TEACHER" ? "#f5f3ff" : "#ecfdf5",
              borderColor: systemRole === "ADMIN" ? "#c7d2fe" : systemRole === "TEACHER" ? "#ddd6fe" : "#a7f3d0",
              color: systemRole === "ADMIN" ? colors.ADMIN : systemRole === "TEACHER" ? colors.TEACHER : colors.STUDENT
            }}>
              {systemRole}
            </span>
          </div>
        </header>

        {/* Primary View Router Blocks */}
        <main style={{ flex: 1, overflowY: "auto", padding: "32px", display: "flex", flexDirection: "column", gap: "24px" }}>

          {/* ADMIN OVERVIEW */}
          {systemRole === "ADMIN" && currentView === "ADMIN_OVERVIEW" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "24px", textAlign: "left" }}>
              <div>
                <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>Admin Master Console</h1>
                <p style={{ fontSize: "14px", color: "#64748b", marginTop: "4px" }}>Absolute data authority: unrestricted setups and rules.</p>
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
                <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, padding: "20px", borderRadius: "16px", display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ padding: "12px", backgroundColor: "#eef2ff", borderRadius: "12px", color: colors.ADMIN }}><Users style={{ width: "24px", height: "24px" }}/></div>
                  <div>
                    <span style={{ fontSize: "12px", color: colors.textLight, fontWeight: "700", textTransform: "uppercase", display: "block" }}>Total Students</span>
                    <span style={{ fontSize: "20px", fontWeight: "900", color: "#0f172a" }}>342</span>
                  </div>
                </div>
                <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, padding: "20px", borderRadius: "16px", display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ padding: "12px", backgroundColor: "#f5f3ff", borderRadius: "12px", color: colors.TEACHER }}><UserCheck style={{ width: "24px", height: "24px" }}/></div>
                  <div>
                    <span style={{ fontSize: "12px", color: colors.textLight, fontWeight: "700", textTransform: "uppercase", display: "block" }}>Active Trainers</span>
                    <span style={{ fontSize: "20px", fontWeight: "900", color: "#0f172a" }}>14</span>
                  </div>
                </div>
                <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, padding: "20px", borderRadius: "16px", display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ padding: "12px", backgroundColor: "#fef3c7", borderRadius: "12px", color: "#d97706" }}><Layers style={{ width: "24px", height: "24px" }}/></div>
                  <div>
                    <span style={{ fontSize: "12px", color: colors.textLight, fontWeight: "700", textTransform: "uppercase", display: "block" }}>System Batches</span>
                    <span style={{ fontSize: "20px", fontWeight: "900", color: "#0f172a" }}>8 Batches</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ADD STUDENT */}
          {systemRole === "ADMIN" && currentView === "ADD_STUDENT" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>Onboard New Student</h1>
              <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, borderRadius: "16px", padding: "20px", maxWidth: "560px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: colors.textLight, marginBottom: "4px" }}>Full Name</label>
                    <input type="text" placeholder="Rahul Sharma" style={{ width: "100%", backgroundColor: "#f8fafc", border: `1px solid ${colors.border}`, fontSize: "14px", borderRadius: "8px", padding: "10px", boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: colors.textLight, marginBottom: "4px" }}>Course Track ID</label>
                    <input type="text" placeholder="JAVA-FS-2026" style={{ width: "100%", backgroundColor: "#f8fafc", border: `1px solid ${colors.border}`, fontSize: "14px", borderRadius: "8px", padding: "10px", boxSizing: "border-box" }} />
                  </div>
                </div>
                <button style={{ alignSelf: "flex-start", backgroundColor: colors.ADMIN, color: "#ffffff", border: "none", fontSize: "12px", fontWeight: "700", padding: "10px 16px", borderRadius: "12px", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                  <Plus style={{ width: "16px", height: "16px" }} /> Save Candidate Map
                </button>
              </div>
            </div>
          )}

          {/* VIEW STUDENTS */}
          {systemRole === "ADMIN" && currentView === "VIEW_STUDENTS" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>System Student Registry</h1>
              <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, borderRadius: "16px", overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px", textAlign: "left" }}>
                  <thead style={{ backgroundColor: "#f8fafc", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: colors.textLight, borderBottom: `1px solid ${colors.border}` }}>
                    <tr>
                      <th style={{ padding: "12px 24px" }}>Student Name</th>
                      <th style={{ padding: "12px 24px" }}>Course Track</th>
                      <th style={{ padding: "12px 24px", textAlign: "right" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody style={{ fontSize: "14px" }}>
                    <tr style={{ borderBottom: `1px solid #f1f5f9` }}>
                      <td style={{ padding: "16px 24px", fontWeight: "700", color: "#0f172a" }}>Rinku Salunke</td>
                      <td style={{ padding: "16px 24px", color: "#475569" }}>Full Stack Java Development</td>
                      <td style={{ padding: "16px 24px", textAlign: "right" }}>
                        <button style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#e11d48", backgroundColor: "#fff1f2", border: "none", padding: "6px 12px", borderRadius: "8px", fontWeight: "700", cursor: "pointer" }}>
                          <Trash2 style={{ width: "14px", height: "14px" }} /> Delete
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW TRAINERS */}
          {systemRole === "ADMIN" && currentView === "VIEW_TRAINERS" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>Technical Trainers</h1>
                <button style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: colors.ADMIN, color: "#ffffff", border: "none", fontSize: "12px", fontWeight: "700", padding: "10px 16px", borderRadius: "12px", cursor: "pointer" }}>
                  <UserPlus style={{ width: "16px", height: "16px" }} /> Add New Teacher
                </button>
              </div>
              <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, borderRadius: "16px", overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px", textAlign: "left" }}>
                  <thead style={{ backgroundColor: "#f8fafc", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: colors.textLight, borderBottom: `1px solid ${colors.border}` }}>
                    <tr>
                      <th style={{ padding: "12px 24px" }}>Faculty Instructor</th>
                      <th style={{ padding: "12px 24px" }}>Department Domain</th>
                    </tr>
                  </thead>
                  <tbody style={{ fontSize: "14px" }}>
                    <tr>
                      <td style={{ padding: "16px 24px", fontWeight: "700", color: "#0f172a" }}>Prof. K. P. Shinde</td>
                      <td style={{ padding: "16px 24px", color: "#475569" }}>Enterprise Java Architecture & Frameworks</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW BATCHES */}
          {systemRole === "ADMIN" && currentView === "VIEW_BATCHES" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>Active Track Batches</h1>
              <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, borderRadius: "16px", overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "400px", textAlign: "left" }}>
                  <thead style={{ backgroundColor: "#f8fafc", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: colors.textLight, borderBottom: `1px solid ${colors.border}` }}>
                    <tr>
                      <th style={{ padding: "12px 24px" }}>Batch ID Code</th>
                      <th style={{ padding: "12px 24px" }}>Scheduled Slot</th>
                    </tr>
                  </thead>
                  <tbody style={{ fontSize: "14px" }}>
                    <tr>
                      <td style={{ padding: "16px 24px", fontFamily: "monospace", fontWeight: "700", color: colors.ADMIN }}>JAVA-FS-2026</td>
                      <td style={{ padding: "16px 24px", color: "#475569" }}>09:00 AM - 11:30 AM IST</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SYSTEM SETTINGS */}
          {systemRole === "ADMIN" && currentView === "SETTINGS" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>System Global Settings</h1>
              <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, borderRadius: "16px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <p style={{ fontWeight: "600", color: "#334155", fontSize: "14px" }}>Database & Security Infrastructure Scope:</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px", border: "1px solid #f1f5f9", borderRadius: "12px", backgroundColor: "#f8fafc" }}>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#475569" }}>Enforce Strict Role-Based Filtering</span>
                  <input type="checkbox" defaultChecked style={{ width: "16px", height: "16px", cursor: "pointer" }} />
                </div>
              </div>
            </div>
          )}

          {/* TEACHER ROSTER */}
          {systemRole === "TEACHER" && currentView === "TEACHER_ROSTER" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>My Active Class Roster</h1>
              <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, borderRadius: "16px", overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px", textAlign: "left" }}>
                  <thead style={{ backgroundColor: "#f8fafc", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: colors.textLight, borderBottom: `1px solid ${colors.border}` }}>
                    <tr>
                      <th style={{ padding: "12px 24px" }}>Student Name</th>
                      <th style={{ padding: "12px 24px" }}>Course Tracking</th>
                      <th style={{ padding: "12px 24px", textAlign: "right" }}>Status</th>
                    </tr>
                  </thead>
                  <tbody style={{ fontSize: "14px" }}>
                    <tr>
                      <td style={{ padding: "16px 24px", fontWeight: "700", color: "#0f172a" }}>Rinku Salunke</td>
                      <td style={{ padding: "16px 24px", color: "#475569" }}>Full Stack Java Development</td>
                      <td style={{ padding: "16px 24px", textAlign: "right" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#d97706", backgroundColor: "#fef3c7", padding: "4px 10px", borderRadius: "6px", fontWeight: "700" }}>
                          <Lock style={{ width: "12px", height: "12px" }} /> Locked
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TEACHER GRADING */}
          {systemRole === "TEACHER" && currentView === "GRADING" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>Grading Portal Workspace</h1>
              <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, padding: "20px", borderRadius: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <p style={{ fontSize: "14px", fontWeight: "500", color: "#475569" }}>Faculty Update Permission Panel:</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #f1f5f9", paddingTop: "16px", flexWrap: "wrap", gap: "12px" }}>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a" }}>Rinku Salunke</p>
                    <p style={{ fontSize: "12px", color: colors.textLight }}>Java Certification Grade</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <input type="text" defaultValue="A+" style={{ width: "64px", textAlign: "center", fontSize: "12px", fontWeight: "700", backgroundColor: "#f8fafc", border: `1px solid ${colors.border}`, padding: "6px", borderRadius: "8px" }} />
                    <button style={{ backgroundColor: colors.TEACHER, color: "#ffffff", border: "none", fontSize: "12px", fontWeight: "700", padding: "8px 12px", borderRadius: "8px", cursor: "pointer" }}>
                      Update Grade
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STUDENT PROFILE */}
          {systemRole === "STUDENT" && currentView === "STUDENT_PROFILE" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a" }}>My Personal Profile</h1>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
                <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, padding: "20px", borderRadius: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "10px", fontWeight: "700", color: colors.textLight, textTransform: "uppercase" }}>Candidate Name</span>
                  <p style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>Rinku Salunke</p>
                  <span style={{ fontSize: "10px", fontWeight: "700", color: colors.textLight, textTransform: "uppercase", marginTop: "8px" }}>Registered Stream</span>
                  <p style={{ fontSize: "14px", fontMedium: "500", color: "#475569" }}>Full Stack Java Ecosystem</p>
                </div>

                <div style={{ backgroundColor: "#ffffff", border: `1px solid ${colors.border}`, padding: "20px", borderRadius: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "10px", fontWeight: "700", color: colors.textLight, textTransform: "uppercase" }}>Report Card Status</span>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#f0fdf4", border: "1px solid #bbf7d0", padding: "12px", borderRadius: "12px" }}>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: "#166534" }}>Java Architecture Grade</span>
                    <span style={{ fontSize: "14px", fontWeight: "900", color: colors.STUDENT, backgroundColor: "#ffffff", border: "1px solid #bbf7d0", padding: "4px 10px", borderRadius: "6px" }}>A+</span>
                  </div>
                  <p style={{ fontSize: "10px", color: colors.textLight, fontStyle: "italic", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
                    <Lock style={{ width: "10px", height: "10px" }} /> Read-only dashboard block view.
                  </p>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}