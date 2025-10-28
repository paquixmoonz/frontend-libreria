export default function Navbar() {
  const usuario = localStorage.getItem("user") || "Usuario";
  
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm" style={{
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    }}>
      <div className="container-fluid px-4">
        <a className="navbar-brand fw-bold d-flex align-items-center gap-2" href="/libros">
          <span 
            className="d-flex align-items-center justify-content-center rounded-circle bg-white text-primary" 
            style={{width: "40px", height: "40px", fontSize: "1.3rem"}}
          >
            📚
          </span>
          <span className="d-none d-sm-inline">Librería Online</span>
        </a>

        <div className="d-flex align-items-center gap-3">
          <div className="d-none d-md-flex align-items-center gap-2 text-white">
            <div 
              className="d-flex align-items-center justify-content-center rounded-circle bg-white bg-opacity-25" 
              style={{width: "32px", height: "32px", fontSize: "0.9rem"}}
            >
                👤
            </div>
            <span className="small fw-semibold">{usuario}</span>
          </div>

          <button
            className="btn btn-light btn-sm fw-semibold d-flex align-items-center gap-2 shadow-sm"
            onClick={logout}
            style={{
              borderRadius: "20px",
              transition: "all 0.3s ease"
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
            }}
          >
            <span></span>
            <span className="d-none d-sm-inline">Cerrar sesión</span>
            <span className="d-inline d-sm-none">Salir</span>
          </button>
        </div>
      </div>
    </nav>
  );
}