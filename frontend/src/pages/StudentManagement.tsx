
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

interface Student {
  id: number;
  name: string;
  email: string;
  role: string;
  is_active: boolean;
}

function StudentManagement() {
  const navigate = useNavigate();

  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get<Student[]>(
        "/users/admin/users",
        { params: { role: "student" } }
      );

      setStudents(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load students. Please check your admin login.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();

    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term)
    );
  }, [students, search]);

  const toggleStatus = async (student: Student) => {
    const newStatus = !student.is_active;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        newStatus ? "activate" : "deactivate"
      } ${student.name}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(student.id);
      setError("");

      const response = await api.patch<Student>(
        `/users/admin/users/${student.id}/status`,
        { is_active: newStatus }
      );

      setStudents((previous) =>
        previous.map((item) =>
          item.id === student.id ? response.data : item
        )
      );
    } catch (err) {
      console.error(err);
      setError("Unable to update student status. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  const activeCount = students.filter(
    (student) => student.is_active
  ).length;

  const inactiveCount = students.length - activeCount;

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
            Student Management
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
        <h1 style={{ color: "#14243a" }}>Student Management</h1>

        <p style={{ color: "#64748b" }}>
          View and manage registered student accounts.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "18px",
          margin: "25px 0"
        }}>
          {[
            ["Total Students", students.length],
            ["Active Students", activeCount],
            ["Inactive Students", inactiveCount]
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
            placeholder="Search by student name or email..."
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
            onClick={fetchStudents}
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
          <p>Loading students...</p>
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
                  {["ID", "Student Name", "Email", "Status", "Action"].map(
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
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{
                      padding: "25px",
                      textAlign: "center",
                      color: "#64748b"
                    }}>
                      No students found.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td style={{ padding: "16px" }}>
                        {student.id}
                      </td>

                      <td style={{ padding: "16px" }}>
                        {student.name}
                      </td>

                      <td style={{ padding: "16px" }}>
                        {student.email}
                      </td>

                      <td style={{ padding: "16px" }}>
                        <span style={{
                          color: student.is_active ? "#15803d" : "#dc2626",
                          fontWeight: "bold"
                        }}>
                          {student.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td style={{ padding: "16px" }}>
                        <button
                          onClick={() => toggleStatus(student)}
                          disabled={updatingId === student.id}
                          style={{
                            padding: "9px 13px",
                            border: "none",
                            borderRadius: "6px",
                            background: student.is_active
                              ? "#fee2e2"
                              : "#dcfce7",
                            color: student.is_active
                              ? "#b91c1c"
                              : "#15803d",
                            cursor: "pointer"
                          }}
                        >
                          {updatingId === student.id
                            ? "Updating..."
                            : student.is_active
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

export default StudentManagement;

