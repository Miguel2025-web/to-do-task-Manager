import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Tasks from "./pages/Tasks";
import TaskDetails from "./pages/taskDetails";

function App() {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <Navigate to="/tasks" /> : <Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/tasks" element={isAuthenticated ? <Tasks /> : <Navigate to="/login" />} />
      <Route path="/tasks/:id" element={isAuthenticated ? <TaskDetails /> : <Navigate to="/login" />} />
    </Routes>
  );
}

export default App;