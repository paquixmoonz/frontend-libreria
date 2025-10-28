import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";

export default function DetalleLibro() {
  const { id } = useParams();
  const [libro, setLibro] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    const fetchLibro = async () => {
      try {
        const res = await API.get(`/libros/${id}`);
        setLibro(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLibro();
  }, [id]);

  const handleAgregar = () => {
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  if (!libro) {
    return (
      <div 
        className="d-flex justify-content-center align-items-center" 
        style={{
          minHeight: "60vh",
          background: "linear-gradient(to bottom, #f8f9fa 0%, #e9ecef 100%)"
        }}
      >
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status" style={{width: "3rem", height: "3rem"}}>
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="text-muted fw-semibold">Cargando libro...</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      style={{
        background: "linear-gradient(to bottom, #f8f9fa 0%, #e9ecef 100%)",
        minHeight: "100vh"
      }}
    >
      <div className="container py-5">
        {/* Botón volver mejorado */}
        <Link 
          to="/libros" 
          className="btn btn-light shadow-sm mb-4 fw-semibold d-inline-flex align-items-center gap-2"
          style={{
            borderRadius: "12px",
            padding: "0.6rem 1.25rem",
            border: "none",
            transition: "all 0.3s ease"
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateX(-4px)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateX(0)";
            e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
          }}
        >
          <span>←</span> Volver al catálogo
        </Link>

        <div className="row g-4">
          {/* Columna de imagen - ARREGLADA */}
          <div className="col-12 col-md-5 col-lg-4">
            <div 
              className="card border-0 shadow position-relative"
              style={{
                borderRadius: "20px",
                overflow: "visible"
              }}
            >
              {/* Efecto glow detrás de la imagen */}
              <div 
                className="position-absolute"
                style={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  filter: "blur(30px)",
                  opacity: "0.3",
                  top: "20px",
                  left: "10px",
                  right: "10px",
                  bottom: "20px",
                  zIndex: "0",
                  borderRadius: "20px"
                }}
              />
              
              {/* Contenedor de la imagen */}
              <div 
                className="position-relative"
                style={{
                  zIndex: "1",
                  borderRadius: "20px",
                  overflow: "hidden"
                }}
              >
                <img
                  src={libro.imagen_url}
                  alt={libro.titulo}
                  className="img-fluid"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    objectFit: "cover",
                    aspectRatio: "3/4"
                  }}
                  onError={(e) => {
                    // Fallback si la imagen no carga
                    e.target.style.display = "none";
                    e.target.parentElement.innerHTML = `
                      <div style="
                        aspect-ratio: 3/4;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 5rem;
                      ">
                        Librería Online
                      </div>
                    `;
                  }}
                />
              </div>
            </div>
          </div>

          <div className="col-12 col-md-7 col-lg-8">
            <div className="card border-0 shadow h-100" style={{borderRadius: "20px"}}>
              <div className="card-body p-4 d-flex flex-column">
                {libro.genero && (
                  <div className="mb-3">
                    <span 
                      className="badge text-white fw-semibold shadow-sm"
                      style={{
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        fontSize: "0.85rem",
                        padding: "0.5rem 1rem",
                        borderRadius: "12px"
                      }}
                    >
                      {libro.genero.nombre}
                    </span>
                  </div>
                )}

                <h1 className="display-6 fw-bold mb-2" style={{color: "#2d3748"}}>
                  {libro.titulo}
                </h1>

                <div className="d-flex align-items-center gap-2 mb-4">
                  <span style={{fontSize: "1.2rem"}}></span>
                  <p className="text-muted mb-0" style={{fontSize: "1.1rem"}}>
                    {libro.autor}
                  </p>
                </div>

                <div className="mb-4">
                  <h5 className="fw-bold mb-3" style={{color: "#4a5568"}}>
                    Descripción
                  </h5>
                  <p className="text-secondary" style={{fontSize: "0.95rem", lineHeight: "1.6"}}>
                    {libro.descripcion}
                  </p>
                </div>

                {/* Sección de precio y stock */}
                <div 
                  className="p-4 mb-4"
                  style={{
                    background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
                    borderRadius: "16px",
                    border: "2px solid rgba(102, 126, 234, 0.2)"
                  }}
                >
                  <div className="row align-items-center">
                    <div className="col-6">
                      <p className="text-muted small mb-1 fw-semibold">Precio</p>
                      <h2 className="fw-bold mb-0" style={{
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        fontSize: "2.5rem"
                      }}>
                        ${Number(libro.precio).toFixed(2)}
                      </h2>
                    </div>
                    <div className="col-6 text-end">
                      <p className="text-muted small mb-1 fw-semibold">Stock disponible</p>
                      <h3 className="fw-bold text-success mb-0">
                        {libro.stock || "Disponible"}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Selector de cantidad y botón */}
                <div className="mt-auto">
                  <div className="row g-3">
                    <div className="col-auto">
                      <div 
                        className="d-flex align-items-center bg-light shadow-sm"
                        style={{borderRadius: "12px"}}
                      >
                        <button 
                          onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                          className="btn btn-light border-0 fw-bold"
                          style={{fontSize: "1.2rem", padding: "0.5rem 1rem"}}
                        >
                          −
                        </button>
                        <span className="px-4 fw-bold" style={{fontSize: "1.1rem", minWidth: "3rem", textAlign: "center"}}>
                          {cantidad}
                        </span>
                        <button 
                          onClick={() => setCantidad(cantidad + 1)}
                          className="btn btn-light border-0 fw-bold"
                          style={{fontSize: "1.2rem", padding: "0.5rem 1rem"}}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="col">
                      <button
                        onClick={handleAgregar}
                        className="btn w-100 text-white fw-bold shadow-sm"
                        style={{
                          background: agregado 
                            ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                            : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          border: "none",
                          borderRadius: "12px",
                          padding: "0.85rem",
                          fontSize: "1.05rem",
                          transition: "all 0.3s ease"
                        }}
                        onMouseOver={(e) => {
                          if (!agregado) {
                            e.target.style.transform = "translateY(-2px)";
                            e.target.style.boxShadow = "0 8px 20px rgba(102, 126, 234, 0.4)";
                          }
                        }}
                        onMouseOut={(e) => {
                          e.target.style.transform = "translateY(0)";
                          e.target.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
                        }}
                      >
                        {agregado ? "✓ Agregado al carrito" : "Agregar al carrito"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-muted mt-5 pt-4" style={{fontSize: "0.85rem"}}>
          Librería Online · Vista de detalle
        </div>
      </div>
    </div>
  );
}