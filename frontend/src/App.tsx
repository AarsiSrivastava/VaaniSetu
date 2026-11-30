
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import StudyMaterials from "./pages/StudyMaterials";
import AIAssistant from "./pages/AIAssistant";
import Timetable from "./pages/Timetable";
import AdminDashboard from "./pages/AdminDashboard";
import StudentManagement from "./pages/StudentManagement";
import TeacherManagement from "./pages/TeacherManagement";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/student/dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/student/study-materials"
          element={<StudyMaterials />}
        />

        <Route
          path="/student/assistant"
          element={<AIAssistant />}
        />
        <Route
  path="/student/timetable"
  element={<Timetable />}
/>
        <Route
  path="/admin/dashboard"
  element={<AdminDashboard />}
/>
<Route
  path="/admin/students"
  element={<StudentManagement />}
/>
<Route
  path="/admin/teachers"
  element={<TeacherManagement />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
