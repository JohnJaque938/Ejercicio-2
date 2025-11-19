// FormContacto.js 
import React, { useState, useRef } from "react";
import SimpleReactValidator from "simple-react-validator";

// Guarda los datos del formulario
const FormContacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    correo: "",
  });
  // Guardar los contactos enviados
  const [submittedData, setSubmittedData] = useState([]);
  // Configuración de las validaciones en el formulario
  const validator = useRef(
    new SimpleReactValidator({
      autoForceUpdate: { forceUpdate: () => {} },
      messages: {
        required: "Este campo es obligatorio.",
        min: "Debe tener al menos 3 caracteres.",
        email: "Debe ser un correo electrónico válido.",
      },
    })
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validator.current.allValid()) {
      // Se agrega un nuevo formulario a la lista
      setSubmittedData([...submittedData, formData]);

      // Se limpia el formulario
      setFormData({ nombre: "", apellido: "", correo: "" });
    } else {
      validator.current.showMessages();
    }
  };

  const eliminarDatos = (index) => {
    // Eliminar solo uno de los contactos
    const nuevaLista = submittedData.filter((_, i) => i !== index);
    setSubmittedData(nuevaLista);
  };
  // Formulario de los contactos
  return (
    <div>
      <h1>Formulario de Contactos</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label><strong>Nombre:</strong></label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
          />
          {validator.current.message("nombre", formData.nombre, "required|min:3")}
        </div>
        <br></br>
        <div>
          <label><strong>Apellido:</strong></label>
          <input
            type="text"
            name="apellido"
            value={formData.apellido}
            onChange={handleChange}
          />
          {validator.current.message("apellido", formData.apellido, "required|min:3")}
        </div>
        <br></br>
        <div>
          <label><strong>Correo:</strong></label>
          <input
            type="email"
            name="correo"
            value={formData.correo}
            onChange={handleChange}
          />
          {validator.current.message("correo", formData.correo, "required|email")}
        </div>
        <br></br>
        <button type="submit">Enviar</button>
      </form>

      {submittedData.length > 0 && (
        <div>
          <h2>Datos Enviados:</h2>
          {submittedData.map((data, index) => (
            <div key={index}>
              <p><strong>Nombre:</strong> {data.nombre}</p>
              <p><strong>Apellido:</strong> {data.apellido}</p>
              <p><strong>Correo:</strong> {data.correo}</p>
              <button onClick={() => eliminarDatos(index)}>Eliminar</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FormContacto;