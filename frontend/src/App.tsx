import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import StudyMaterials from "./pages/StudyMaterials";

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
      </Routes>
    </BrowserRouter>
  );
}

export default App;