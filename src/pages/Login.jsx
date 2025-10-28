import { useState } from "react";
import API from "../api/api";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", res.data.usuario);
      window.location.href = "/libros";
    } catch {
      setError("Usuario o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "linear-gradient(135deg, #1e3a8a, #2563eb)" }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary mb-1">Librería Online</h2>
          <p className="text-muted small">
            Acceso al sistema de gestión de libros
          </p>
        </div>

        {error && (
          <div className="alert alert-danger py-2 text-center">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-medium">Usuario</label>
            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="Ingrese su usuario"
              required
              value={form.username}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium">Contraseña</label>
            <div className="position-relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control"
                placeholder="Ingrese su contraseña"
                required
                value={form.password}
                onChange={handleChange}
                style={{ paddingRight: "2.5rem" }}
              />
              <button
                type="button"
                className="btn position-absolute end-0 top-0 h-100 border-0 bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  zIndex: 10,
                  fontSize: "1.1rem",
                  transition: "transform 0.2s ease"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
                title={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 fw-semibold py-2"
            disabled={loading}
          >
            {loading ? "Verificando..." : "Iniciar sesión"}
          </button>
        </form>

        <div className="text-center text-muted mt-4" style={{ fontSize: 13 }}>
          © 2025 Librería Online
        </div>
      </div>
    </div>
  );
}