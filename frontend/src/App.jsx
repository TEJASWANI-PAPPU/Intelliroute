import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import Navigation from "./pages/navigation";
import Dashboard from "./pages/dashboard";
import History from "./pages/history";
import Favorites from "./pages/favorite";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/navigation" element={<Navigation />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/history" element={<History />} />
        <Route path="/favorites" element={<Favorites />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;