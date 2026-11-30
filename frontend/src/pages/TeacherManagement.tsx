
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

interface Teacher {
  id: number;
  name: string;
  email: string;
  role: string;
  is_active: boolean;
}

function TeacherManagement() {
  const navigate = useNavigate();

  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get<Teacher[]>(
        "/users/admin/users",
        { params: { role: "teacher" } }
      );

      setTeachers(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load teachers. Please check your admin login.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const filteredTeachers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return teachers.filter(
      (teacher) =>
        teacher.name.toLowerCase().includes(term) ||
        teacher.email.toLowerCase().includes(term)
    );
  }, [teachers, search]);

  const toggleStatus = async (teacher: Teacher) => {
    const newStatus = !teacher.is_active;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        newStatus ? "activate" : "deactivate"
      } ${teacher.name}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(teacher.id);
      setError("");

      const response = await api.patch<Teacher>(
        `/users/admin/users/${teacher.id}/status`,
        { is_active: newStatus }
      );

      setTeachers((previous) =>
        previous.map((item) =>
          item.id === teacher.id ? response.data : item
        )
      );
    } catch (err) {
      console.error(err);
      setError("Unable to update teacher status. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  const activeCount = teachers.filter(
    (teacher) => teacher.is_active
  ).length;

  const inactiveCount = teachers.length - activeCount;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f4f7fb",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{
        background: "#14243a",
        color: "white",
        padding: "20px 5%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div>
          <h2 style={{ margin: 0 }}>VaaniSetu</h2>
          <p style={{ margin: "6px 0 0", color: "#b8c8d9" }}>
            Teacher Management
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/dashboard")}
          style={{
            padding: "10px 16px",
            borderRadius: "7px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Back to Admin Dashboard
        </button>
      </header>

      <main style={{ padding: "35px 5%" }}>
        <h1 style={{ color: "#14243a" }}>Teacher Management</h1>

        <p style={{ color: "#64748b" }}>
          View and manage registered teacher accounts.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "18px",
          margin: "25px 0"
        }}>
          {[
            ["Total Teachers", teachers.length],
            ["Active Teachers", activeCount],
            ["Inactive Teachers", inactiveCount]
          ].map(([title, value]) => (
            <div key={String(title)} style={{
              background: "white",
              padding: "22px",
              borderRadius: "12px",
              boxShadow: "0 3px 12px rgba(0,0,0,0.05)"
            }}>
              <p style={{ color: "#64748b" }}>{title}</p>
              <h1 style={{ color: "#14243a", margin: 0 }}>
                {value}
              </h1>
            </div>
          ))}
        </div>

        <div style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "20px"
        }}>
          <input
            type="text"
            placeholder="Search by teacher name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              minWidth: "220px",
              padding: "13px",
              border: "1px solid #dbe2ea",
              borderRadius: "8px"
            }}
          />

          <button
            onClick={fetchTeachers}
            disabled={loading}
            style={{
              padding: "12px 20px",
              border: "none",
              borderRadius: "8px",
              background: "#14243a",
              color: "white",
              cursor: "pointer"
            }}
          >
            Refresh
          </button>
        </div>

        {error && (
          <p style={{ color: "#dc2626" }}>{error}</p>
        )}

        {loading ? (
          <p>Loading teachers...</p>
        ) : (
          <div style={{
            overflowX: "auto",
            background: "white",
            borderRadius: "12px",
            boxShadow: "0 3px 12px rgba(0,0,0,0.05)"
          }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left"
            }}>
              <thead style={{ background: "#eaf0f7" }}>
                <tr>
                  {["ID", "Teacher Name", "Email", "Status", "Action"].map(
                    (heading) => (
                      <th key={heading} style={{
                        padding: "16px",
                        color: "#14243a"
                      }}>
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {filteredTeachers.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{
                      padding: "25px",
                      textAlign: "center",
                      color: "#64748b"
                    }}>
                      No teachers found.
                    </td>
                  </tr>
                ) : (
                  filteredTeachers.map((teacher) => (
                    <tr key={teacher.id}>
                      <td style={{ padding: "16px" }}>
                        {teacher.id}
                      </td>

                      <td style={{ padding: "16px" }}>
                        {teacher.name}
                      </td>

                      <td style={{ padding: "16px" }}>
                        {teacher.email}
                      </td>

                      <td style={{ padding: "16px" }}>
                        <span style={{
                          color: teacher.is_active ? "#15803d" : "#dc2626",
                          fontWeight: "bold"
                        }}>
                          {teacher.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td style={{ padding: "16px" }}>
                        <button
                          onClick={() => toggleStatus(teacher)}
                          disabled={updatingId === teacher.id}
                          style={{
                            padding: "9px 13px",
                            border: "none",
                            borderRadius: "6px",
                            background: teacher.is_active
                              ? "#fee2e2"
                              : "#dcfce7",
                            color: teacher.is_active
                              ? "#b91c1c"
                              : "#15803d",
                            cursor: "pointer"
                          }}
                        >
                          {updatingId === teacher.id
                            ? "Updating..."
                            : teacher.is_active
                              ? "Deactivate"
                              : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default TeacherManagement;

