import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

interface Student {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface DashboardData {
  message: string;
  student: Student;
  features: string[];
}

function StudentDashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get<DashboardData>("/student/dashboard");
        setDashboard(response.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load your dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  if (error || !dashboard) {
    return <div>{error || "Dashboard data unavailable."}</div>;
  }

  return (
    <div className="student-dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-label">VAANISETU</p>

          <h1>Student Dashboard</h1>

          <p>Welcome back, {dashboard.student.name}!</p>
        </div>

        <button
          className="dashboard-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <section className="welcome-card">
          <p className="dashboard-label">STUDENT PORTAL</p>

          <h2>{dashboard.message} 👋</h2>

          <p>
            {dashboard.student.email} · {dashboard.student.role}
          </p>
        </section>

        <section className="dashboard-grid">
          {dashboard.features.map((feature) => {
            if (feature === "Study Materials") {
              return (
                <Link
                  to="/student/study-materials"
                  className="dashboard-card"
                  key={feature}
                >
                  <h3>📚 {feature}</h3>

                  <p>
                    Access notes, PDFs, and learning resources.
                  </p>
                </Link>
              );
            }
            if (feature === "Timetable") {
  return (
    <Link
      to="/student/timetable"
      className="dashboard-card"
      key={feature}
    >
      <h3>📅 Class Timetable</h3>
      <p>View your weekly class schedule, subjects, faculty, and classrooms.</p>
    </Link>
  );
}

            return (
              <div
                className="dashboard-card"
                key={feature}
              >
                <h3>{feature}</h3>

                <p>
                  Explore this VaaniSetu feature.
                </p>
              </div>
            );
          })}
          <Link
  to="/student/assistant"
  className="dashboard-card"
>
  <h3>🤖 AI Assistant</h3>

  <p>
    Chat with VaaniSetu AI for academic help,
    programming guidance, and learning support.
  </p>
</Link>


        </section>
      </main>
    </div>
  );
}

export default StudentDashboard;