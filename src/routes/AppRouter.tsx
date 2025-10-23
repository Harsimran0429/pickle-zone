import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "../pages/SignUp";
import Dashboard from "../pages/Dashboard";

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default AppRouter;
