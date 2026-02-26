import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../css/Home.css";

const Home = () => {
  const [usuario, setUsuario] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const obtenerPerfil = async () => {
      const token = localStorage.getItem("token")
      
      if (!token) {
        navigate("/")
        return
      }

      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/Usuarios/perfil`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        
        setUsuario(response.data.usuario)
      } catch (error) {
        setError("Error al cargar el perfil")
        if (error.response?.status === 401) {
          localStorage.removeItem("token")
          localStorage.removeItem("usuario")
          navigate("/")
        }
      } finally {
        setLoading(false)
      }
    }

    obtenerPerfil()
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("usuario")
    navigate("/")
  }

  if (loading) {
    return <div className="loading">Cargando...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1 className="home-title">Sistema de Gestión</h1>
        <div className="user-info">
          <span className="welcome-message">
            Bienvenido - {usuario?.nombre} {usuario?.apellido}
          </span>
          <button onClick={handleLogout} className="logout-btn">
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div className="user-details">
        <p><strong>Email:</strong> {usuario?.email}</p>
      </div>

      <div className="welcome-section">
        <p>Bienvenido al sistema de gestión de carros</p>
      </div>

      <div className="card-grid">
        <Link to="/Reserva" className="home-card home-card-blue">
          <div className="icon">📅</div>
          <h2>Reservas</h2>
        </Link>

        <Link to="/Cliente" className="home-card home-card-green">
          <div className="icon">👤</div>
          <h2>Clientes</h2>
        </Link>

        <Link to="/Carro" className="home-card home-card-purple">
          <div className="icon">🚗</div>
          <h2>Carros</h2>
        </Link>
      </div>
    </div>
  )
}

export default Home;
