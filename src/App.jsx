import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/user/components/Dashboard";
import Registration from "./pages/user/components/Registration";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<Registration />} />
      </Routes>
    </BrowserRouter>
  );
}
