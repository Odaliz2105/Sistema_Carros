import { useForm } from "react-hook-form";
import { useEffect} from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../../css/CarroAC.css"

const ActCarros = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { register, handleSubmit, setValue, formState: { errors } } = useForm()

  useEffect(() => {
    const obtenerVehiculos = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/Vehiculos/obtenerVe/${id}`)
        const vehiculo = response.data.vehiculo

        setValue("placa", vehiculo.placa)
        setValue("tipo_vehiculo", vehiculo.tipo_vehiculo)
        setValue("marca", vehiculo.marca)
        setValue("modelo", vehiculo.modelo)
        setValue("anio_fabricacion", vehiculo.anio_fabricacion)
        setValue("color", vehiculo.color)
        setValue("kilometraje", vehiculo.kilometraje)
        setValue("descripcion", vehiculo.descripcion)
        
      } catch (error) {
        console.error("Error al cargar vehiculo:", error)
      }
    }

    obtenerVehiculos()
  }, [id, setValue])

  const onSubmit = async (data) => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/Vehiculos/actualizarVe/${id}`, data)
      alert("Vehiculo actualizado correctamente")
      navigate("/ListCarro")
    } catch (error) {
      console.error("Error al actualizar:", error)
    }
  }

  return (
    <div className="container-crear-flex">
      <form onSubmit={handleSubmit(onSubmit)} className="form-carros">
        <h2>Editar Vehiculo</h2>
        <div className="form-grid">
          <div>
            <label>Placa</label>
            <input
                type="text"
                placeholder="Placa"
                {...register("placa", { required: true })}
            />
            {errors.placa && <p>Placa obligatoria</p>}
          </div>
            
            <div>
              <label>Tipo de vehiculo</label>
              <input
                  type="text"
                  placeholder="Tipo de vehiculo"
                  {...register("tipo_vehiculo", { required: true })}
              />
              {errors.tipo_vehiculo && <p>Tipo de vehiculo obligatorio</p>}
            </div>

          <div>
            <label>Marca</label>
            <input
                type="text"
                placeholder="Marca"
                {...register("marca", { required: true })}
            />
            {errors.marca && <p>Marca obligatorio</p>}
          </div>
            
          <div>
            <label>Modelo</label>
            <input
                type="text"
                placeholder="Modelo"
                {...register("modelo", { required: true })}
            />
            {errors.modelo && <p>Modelo obligatoria</p>}
          </div>
          
          <div>
            <label>Año de fabricación</label>
            <input
                type="number"
                placeholder="Año de fabricación"
                {...register("anio_fabricacion", { required: true })}
            />
            {errors.anio_fabricacion && <p>Año de fabricación obligatorio</p>}
          </div>
          
          <div>
            <label>Color</label>
            <input
                type="text"
                placeholder="Color"
                {...register("color", { required: true })}
            />
            {errors.color && <p>Color obligatorio</p>}
          </div>

          <div>
            <label>Kilometraje</label>
            <input
                type="text"
                placeholder="Kilometraje"
                {...register("kilometraje", { required: true })}
            />
            {errors.kilometraje && <p>Kilometraje obligatorio</p>}
          </div>

          <div>
            <label>Descripción</label>
            <input
                type="text"
                placeholder="Descripción"
                {...register("descripcion", { required: true })}
            />
            {errors.descripcion && <p>Descripción obligatoria</p>}
          </div>
        </div>

        <button type="submit">Actualizar</button>
        
        <Link to="/Carro" className="reg">
          Regresar
        </Link>
      </form>

      
    </div>
  )
}

export default ActCarros
