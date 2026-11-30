
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

interface Overview {
  total_users: number;
  total_students: number;
  total_teachers: number;
  total_admins: number;
  active_users: number;
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [overview, setOverview] = useState<Overview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const response = await api.get<Overview>("/users/admin/overview");
        setOverview(response.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load admin dashboard. Please login again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  if (loading) return <div>Loading admin dashboard...</div>;

  if (error || !overview) {
    return <div>{error || "Dashboard data unavailable."}</div>;
  }

  const cards = [
    { title: "Total Users", value: overview.total_users, icon: "👥" },
    { title: "Students", value: overview.total_students, icon: "🎓" },
    { title: "Teachers", value: overview.total_teachers, icon: "👨‍🏫" },
    { title: "Admins", value: overview.total_admins, icon: "🛡️" },
    { title: "Active Users", value: overview.active_users, icon: "✅" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f4f7fb",
      fontFamily: "Arial, sans-serif",
    }}>
      <header style={{
        background: "#14243a",
        color: "white",
        padding: "22px 5%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <div>
          <h2 style={{ margin: 0 }}>VaaniSetu</h2>
          <p style={{ margin: "6px 0 0", color: "#b8c8d9" }}>
            Administration Portal
          </p>
        </div>

        <button onClick={handleLogout} style={{
          background: "#e65c5c",
          color: "white",
          border: "none",
          padding: "11px 20px",
          borderRadius: "7px",
          cursor: "pointer",
        }}>
          Logout
        </button>
      </header>

      <main style={{ padding: "35px 5%" }}>
        <h1 style={{ color: "#14243a" }}>Admin Dashboard</h1>
        <p style={{ color: "#64748b" }}>
          Welcome to VaaniSetu administration. Manage your campus from here.
        </p>

        <h2 style={{ marginTop: "35px", color: "#14243a" }}>
          Dashboard Overview
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}>
          {cards.map((card) => (
            <div key={card.title} style={{
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 3px 12px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "28px" }}>{card.icon}</div>
              <h3 style={{ color: "#64748b", fontSize: "15px" }}>
                {card.title}
              </h3>
              <h1 style={{ color: "#14243a", margin: 0 }}>
                {card.value}
              </h1>
            </div>
          ))}
        </div>

        <h2 style={{ marginTop: "40px", color: "#14243a" }}>
          Management Modules
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}>
          {[
            ["🎓", "Student Management", "View and manage student accounts."],
            ["👨‍🏫", "Teacher Management", "View and manage teacher accounts."],
            ["📅", "Timetable Management", "Manage campus class schedules."],
            ["📚", "Study Materials", "Manage academic learning resources."],
          ].map(([icon, title, description]) => (
            <div key={title} style={{
              background: "white",
              padding: "24px",
              borderRadius: "12px",
              boxShadow: "0 3px 12px rgba(0,0,0,0.06)",
            }}>
              <h2>{icon}</h2>
              <h3 style={{ color: "#14243a" }}>{title}</h3>
              <p style={{ color: "#64748b" }}>{description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;

