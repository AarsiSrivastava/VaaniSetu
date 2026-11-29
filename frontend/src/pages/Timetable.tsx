
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

interface TimetableEntry {
  id: number;
  subject_name: string;
  subject_code: string;
  faculty_name: string;
  classroom: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  semester: number;
  section: string;
}

const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function Timetable() {
  const navigate = useNavigate();

  const [semester, setSemester] = useState("");
  const [section, setSection] = useState("A");
  const [entries, setEntries] = useState<TimetableEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const fetchTimetable = async () => {
    if (!semester || !section.trim()) {
      setError("Please select your semester and section.");
      return;
    }

    setLoading(true);
    setError("");
    setSearched(false);

    try {
      const response = await api.get<TimetableEntry[]>("/timetable/", {
        params: {
          semester: Number(semester),
          section: section.trim(),
        },
      });

      setEntries(response.data);
      setSearched(true);
    } catch (err) {
      console.error("Timetable error:", err);
      setError("Unable to load timetable. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  return (
    <div className="timetable-page">
      <header className="timetable-header">
        <div>
          <Link to="/student/dashboard" className="timetable-back">
            ← Back to Dashboard
          </Link>
          <p className="dashboard-label">VAANISETU</p>
          <h1>Class Timetable</h1>
          <p>View your weekly class schedule.</p>
        </div>

        <button className="dashboard-logout" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="timetable-content">
        <section className="timetable-filter">
          <h2>Find Your Timetable</h2>
          <p>Select your semester and section to view your classes.</p>

          <div className="timetable-filter-fields">
            <div>
              <label htmlFor="semester">Semester</label>
              <select
                id="semester"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
              >
                <option value="">Select semester</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((value) => (
                  <option key={value} value={value}>
                    Semester {value}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="section">Section</label>
              <select
                id="section"
                value={section}
                onChange={(e) => setSection(e.target.value)}
              >
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>

            <button onClick={fetchTimetable} disabled={loading}>
              {loading ? "Loading..." : "View Timetable"}
            </button>
          </div>

          {error && <p className="timetable-error">{error}</p>}
        </section>

        {searched && (
          <section className="timetable-results">
            <div className="timetable-results-heading">
              <h2>Weekly Schedule</h2>
              <span>
                Semester {semester} · Section {section}
              </span>
            </div>

            {entries.length === 0 ? (
              <div className="timetable-empty">
                <h3>No classes scheduled yet</h3>
                <p>
                  There are no timetable entries for this semester and section.
                </p>
              </div>
            ) : (
              weekDays.map((day) => {
                const dayEntries = entries
                  .filter((entry) => entry.day_of_week === day)
                  .sort((a, b) =>
                    a.start_time.localeCompare(b.start_time)
                  );

                if (dayEntries.length === 0) return null;

                return (
                  <div className="timetable-day" key={day}>
                    <h3>{day}</h3>

                    <div className="timetable-class-list">
                      {dayEntries.map((entry) => (
                        <article className="timetable-class" key={entry.id}>
                          <div className="timetable-time">
                            <strong>{entry.start_time.slice(0, 5)}</strong>
                            <span>to {entry.end_time.slice(0, 5)}</span>
                          </div>

                          <div className="timetable-class-info">
                            <h4>{entry.subject_name}</h4>
                            <p>{entry.subject_code}</p>
                            <span>Faculty: {entry.faculty_name}</span>
                          </div>

                          <div className="timetable-room">
                            <span>Classroom</span>
                            <strong>{entry.classroom}</strong>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default Timetable;

