import React, { useState, useEffect } from 'react';
import { vehiculosAPI } from '../services/api';
import Sidebar from '../components/Sidebar';
import Modal from '../components/Modal';
import { useAuth } from '../hooks/useAuth';
import './Vehiculos.css';

const emptyForm = {
  marca: '', modelo: '', placa: '', anio_fabricacion: '',
  color: '', kilometraje: '', descripcion: '', tipo_vehiculo: ''
};

const Vehiculos = () => {
  const { user } = useAuth();
  const [vehiculos, setVehiculos]     = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [showModal, setShowModal]     = useState(false);
  const [editingVehiculo, setEditing] = useState(null);
  const [formData, setFormData]       = useState(emptyForm);
  const [search, setSearch]           = useState('');

  useEffect(() => { fetchVehiculos(); }, []);

  const fetchVehiculos = async () => {
    try {
      setLoading(true);
      const response = await vehiculosAPI.listar();
      setVehiculos(response.data.vehiculo || response.data || []);
    } catch {
      setError('Error al cargar vehículos');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingVehiculo) {
        await vehiculosAPI.actualizar(editingVehiculo._id, formData);
      } else {
        await vehiculosAPI.crear(formData);
      }
      fetchVehiculos();
      resetForm();
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar vehículo');
    }
  };

  const handleEdit = (v) => {
    setEditing(v);
    setFormData({
      marca: v.marca, modelo: v.modelo, placa: v.placa,
      anio_fabricacion: v.anio_fabricacion, color: v.color, 
      kilometraje: v.kilometraje, descripcion: v.descripcion, 
      tipo_vehiculo: v.tipo_vehiculo
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este vehículo?')) return;
    try {
      await vehiculosAPI.eliminar(id);
      fetchVehiculos();
    } catch (err) {
      setError('Error al eliminar vehículo');
    }
  };

  const resetForm = () => { setFormData(emptyForm); setEditing(null); };
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const filtered = vehiculos.filter(v =>
    [v.marca, v.modelo, v.placa, v.color, v.tipo_vehiculo]
      .join(' ').toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <div className="loading-container">
      <div className="loading-spinner" />
      <p>Cargando vehículos...</p>
    </div>
  );

  return (
    <div className="vehiculos-layout">
      <Sidebar />

      <div className="vehiculos-main">

        {/* ── Header ── */}
        <div className="vehiculos-header">
          <div className="vehiculos-header-left">
            <h1>Gestión de Vehículos</h1>
            <p>Bienvenido — {user?.nombre} {user?.apellido}</p>
          </div>
          <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
            + Nuevo Vehículo
          </button>
        </div>

        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        {/* ── Table ── */}
        <div className="vehiculos-table-container">
          <div className="table-toolbar">
            <input
              className="table-search"
              placeholder="Buscar por marca, modelo, placa..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span className="table-count">{filtered.length} vehículo{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          <table className="vehiculos-table">
            <thead>
              <tr>
                <th>Placa</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Año</th>
                <th>Color</th>
                <th>Kilometraje</th>
                <th>Tipo de Vehículo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => {
                return (
                  <tr key={v._id}>
                    <td><span className="td-placa">{v.placa}</span></td>
                    <td className="td-bold">{v.marca}</td>
                    <td>{v.modelo}</td>
                    <td>{v.anio_fabricacion}</td>
                    <td>
                      <span className="td-color">
                        <span className="color-dot" style={{ background: v.color?.toLowerCase() }} />
                        {v.color}
                      </span>
                    </td>
                    <td className="td-price">{v.kilometraje}</td>
                    <td><span className="badge badge-gray">{v.tipo_vehiculo}</span></td>
                    <td className="actions">
                      <button className="btn btn-edit" onClick={() => handleEdit(v)}>✏️ Editar</button>
                      <button className="btn btn-delete" onClick={() => handleDelete(v._id)}>🗑️ Eliminar</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="no-data">
              <span className="no-data-icon">🚙</span>
              <p>{search ? 'Sin resultados para tu búsqueda' : 'No hay vehículos registrados'}</p>
            </div>
          )}
        </div>

        {/* ── Modal ── */}
        <Modal
          show={showModal}
          onClose={() => { setShowModal(false); resetForm(); }}
          title={editingVehiculo ? 'Editar Vehículo' : 'Nuevo Vehículo'}
        >
          <form onSubmit={handleSubmit} className="vehiculo-form">
            <div className="form-grid">
              <div className="form-group">
                <label>Marca</label>
                <input name="marca" value={formData.marca} onChange={handleChange} required placeholder="Toyota" />
              </div>
              <div className="form-group">
                <label>Modelo</label>
                <input name="modelo" value={formData.modelo
