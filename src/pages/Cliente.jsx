import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../css/Cliente.css"

const Cliente = () => {
    const [usuario, setUsuario] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    useEffect(()=>{
        const obtenerPerfil = async () => {
            const token = localStorage.getItem("token")

            if(!token) {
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
            }  finally {
                setLoading(false)
            }
        }
        obtenerPerfil()
    }, [navigate])

    if (loading) {
        return <div className="loading">Cargando...</div>
    }

    if (error) {
        return <div className="error">{error}</div>
    }

    return (
        <div className="cliente-container">
            <button onClick={() => navigate("/Home")} className="logout-btn">
                Home
            </button>

            <div className="cliente-header">
                <label>👤 Sistema de Clientes</label>
            </div>

            <div className="cliente-content">
                <div className="welcome-card">
                    <h4>¡Hola, {usuario?.nombre}!</h4>
                    <p>Bienvenido al sistema  de gestion de clientes</p>
                </div>
            </div>

            <div className="card-grid">
                <Link to="/CrearCliente" className="cliente-card card-pink">
                    <div className="icon">➕</div>
                    <h2>Crear</h2>
                </Link>

                <Link to="/ListCliente" className="cliente-card card-purple">
                    <div className="icon">📋</div>
                    <h2>Listar</h2>
                </Link>
            </div>
        </div>
    )
}

export default Cliente