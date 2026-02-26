import { useForm } from "react-hook-form";
import { useEffect} from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../../css/ClienteAC.css"
const ActCliente = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { register, handleSubmit, setValue, formState: { errors } } = useForm()

  useEffect(() => {
    const obtenerCliente = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/Clientes/obtenerCl/${id}`)
        const cliente = response.data.clientes

        setValue("cedula", cliente.cedula)
        setValue("nombre", cliente.nombre)
        setValue("apellido", cliente.apellido)
        setValue("ciudad", cliente.ciudad)
        setValue("email", cliente.email)
        setValue("direccion", cliente.direccion)
        setValue("telefono", cliente.telefono)
        setValue("fecha_nacimiento", cliente.fecha_nacimiento)
        
      } catch (error) {
        console.error("Error al cargar cliente:", error)
      }
    }

    obtenerCliente()
  }, [id, setValue])

  const onSubmit = async (data) => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/Clientes/actualizarCl/${id}`, data)
      alert("Cliente actualizado correctamente")
      navigate("/ListCliente")
    } catch (error) {
      console.error("Error al actualizar:", error)
    }
  }

  return (
    <div className="container-crear-flex">
      <form onSubmit={handleSubmit(onSubmit)} className="form-cliente">
        <h2>Editar Cliente</h2>
        <div className="form-grid">
          <div>
            <label>Cédula</label>
            <input
                type="text"
                placeholder="Cedula"
                {...register("cedula", { required: true })}
            />
            {errors.cedula && <p>Cedula obligatoria</p>}
          </div>
            
            <div>
              <label>Nombre</label>
              <input
                  type="text"
                  placeholder="Nombre"
                  {...register("nombre", { required: true })}
              />
              {errors.nombre && <p>Nombre obligatorio</p>}
            </div>

          <div>
            <label>Apellido</label>
            <input
                type="text"
                placeholder="Apellido"
                {...register("apellido", { required: true })}
            />
            {errors.apellido && <p>Apellido obligatorio</p>}
          </div>
            
          <div>
            <label>Ciudad</label>
            <input
                type="text"
                placeholder="Ciudad"
                {...register("ciudad", { required: true })}
            />
            {errors.ciudad && <p>Ciudad obligatoria</p>}
          </div>
          
          <div>
            <label>Email</label>
            <input
                type="email"
                placeholder="Email"
                {...register("email", { required: true })}
            />
            {errors.email && <p>Email obligatorio</p>}
          </div>
          
          <div>
            <label>Dirección</label>
            <input
                type="text"
                placeholder="Direccion"
                {...register("direccion", { required: true })}
            />
            {errors.direccion && <p>Direccion obligatorio</p>}
          </div>

          <div>
            <label>Teléfono</label>
            <input
                type="text"
                placeholder="telefono"
                {...register("telefono", { required: true })}
            />
            {errors.telefono && <p>Telefono obligatorio</p>}
          </div>

          <div>
            <label>Fecha de nacimiento</label>
            <input
                type="date"
                placeholder="Fecha de nacimiento"
                {...register("fecha_nacimiento", { required: true })}
            />
            {errors.fecha_nacimiento && <p>Fecha de nacimiento obligatoria</p>}
          </div>
        </div>

        <button type="submit">Actualizar</button>
        <Link to="/Cliente" className="reg">
          Regresar
        </Link>
      </form>

      
    </div>
  )
}

export default ActCliente
