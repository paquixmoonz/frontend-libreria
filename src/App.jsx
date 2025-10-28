import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Libros from "./pages/Libros";
import DetalleLibro from "./pages/DetalleLibro";
import Navbar from "./components/Navbar";

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      {token && <Navbar />}
       
      <Routes>
        <Route path="/" element={!token ? <Login /> : <Navigate to="/libros" />} />
        <Route path="/libros" element={token ? <Libros /> : <Navigate to="/" />} />
        <Route path="/libros/:id" element={token ? <DetalleLibro /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
