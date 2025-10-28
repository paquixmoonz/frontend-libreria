import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

export default function Libros() {
  const [libros, setLibros] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [filtro, setFiltro] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resG = await API.get("/generos");
        setGeneros(resG.data);

        let resL;
        if (filtro) {
          resL = await API.get(`/libros?genero=${filtro}`);
        } else {
          resL = await API.get("/libros");
        }
        setLibros(resL.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [filtro]);

  const librosFiltrados = libros.filter((libro) =>
    libro.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{
      background: "linear-gradient(to bottom, #f8f9fa 0%, #e9ecef 100%)",
      minHeight: "100vh"
    }}>
      <div className="container py-5">
        {/* Header mejorado */}
        <div className="row mb-4 align-items-center">
          <div className="col-lg-6 mb-3 mb-lg-0">
            <h1 className="display-6 fw-bold mb-2" style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}>
              Catálogo de Libros
            </h1>
            <p className="text-muted mb-0">
              Explora nuestra colección de {libros.length} títulos disponibles
            </p>
          </div>

          <div className="col-lg-6">
            <div className="input-group shadow-sm" style={{maxWidth: "400px", marginLeft: "auto"}}>
              <span className="input-group-text bg-white border-end-0" style={{borderRadius: "12px 0 0 12px"}}>
                
              </span>
              <input
                className="form-control border-start-0 bg-white"
                placeholder="Buscar por título..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                style={{
                  borderRadius: "0 12px 12px 0",
                  padding: "0.75rem"
                }}
              />
            </div>
          </div>
        </div>

        <div className="mb-4 d-flex flex-wrap gap-2 align-items-center">
          <span className="text-muted small fw-semibold me-2">Filtrar por género:</span>
          
          <button
            className={`btn btn-sm shadow-sm fw-semibold ${
              filtro === null 
                ? "text-white" 
                : "btn-light"
            }`}
            onClick={() => setFiltro(null)}
            style={{
              background: filtro === null 
                ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" 
                : "white",
              border: "none",
              borderRadius: "20px",
              padding: "0.5rem 1.25rem",
              transition: "all 0.3s ease"
            }}
            onMouseOver={(e) => {
              if (filtro !== null) {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
              }
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
            }}
          >
            Todos
          </button>

          {generos.map((g) => (
            <button
              key={g.idGenero}
              className={`btn btn-sm shadow-sm fw-semibold ${
                filtro === g.idGenero 
                  ? "text-white" 
                  : "btn-light"
              }`}
              onClick={() => setFiltro(g.idGenero)}
              style={{
                background: filtro === g.idGenero 
                  ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" 
                  : "white",
                border: "none",
                borderRadius: "20px",
                padding: "0.5rem 1.25rem",
                transition: "all 0.3s ease"
              }}
              onMouseOver={(e) => {
                if (filtro !== g.idGenero) {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
                }
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
              }}
            >
              {g.nombre}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {librosFiltrados.map((libro) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3"
              key={libro.id_libro}
            >
              <div 
                className="card h-100 border-0 shadow-sm position-relative"
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  transition: "all 0.3s ease"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.15)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
                }}
              >
                <div
                  className="position-relative"
                  style={{overflow: "hidden", height: "280px"}}
                >
                  <img
                    src={libro.imagen_url}
                    alt={libro.titulo}
                    className="w-100 h-100"
                    style={{
                      objectFit: "cover",
                      transition: "transform 0.5s ease"
                    }}
                    onMouseOver={(e) => {
                      e.target.style.transform = "scale(1.1)";
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = "scale(1)";
                    }}
                  />
                  
                  <div 
                    className="position-absolute top-0 end-0 m-3 badge text-white fw-bold shadow"
                    style={{
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      fontSize: "0.95rem",
                      padding: "0.5rem 0.75rem",
                      borderRadius: "12px"
                    }}
                  >
                    ${Number(libro.precio).toFixed(2)}
                  </div>
                </div>

                <div className="card-body d-flex flex-column p-3">
                  <h5 className="card-title fw-bold mb-2" style={{
                    fontSize: "1rem",
                    lineHeight: "1.3",
                    minHeight: "2.6rem",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: "2",
                    WebkitBoxOrient: "vertical"
                  }}>
                    {libro.titulo}
                  </h5>
                  
                  <div className="text-muted mb-3 d-flex align-items-center gap-1" style={{fontSize: "0.85rem"}}>
                    <span className="text-truncate">{libro.autor}</span>
                  </div>

                  <Link
                    to={`/libros/${libro.id_libro}`}
                    className="btn w-100 mt-auto text-white fw-semibold shadow-sm"
                    style={{
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      border: "none",
                      borderRadius: "10px",
                      padding: "0.6rem",
                      fontSize: "0.9rem",
                      transition: "all 0.3s ease"
                    }}
                    onMouseOver={(e) => {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.4)";
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
                    }}
                  >
                    Ver detalles →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {librosFiltrados.length === 0 && (
          <div className="text-center py-5">
            <div style={{fontSize: "4rem"}} className="mb-3">📚</div>
            <h3 className="text-muted">No se encontraron libros</h3>
            <p className="text-secondary">Intenta con otra búsqueda o filtro</p>
          </div>
        )}

        <div className="text-center text-muted mt-5 pt-4 border-top" style={{fontSize: "0.85rem"}}>
          © 2025 Librería Online · Frontend <strong>React</strong> + <strong>Bootstrap</strong> · Backend <strong>Spring Boot</strong> + <strong>JWT</strong>
        </div>
      </div>
    </div>
  );
}