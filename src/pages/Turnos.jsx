import { useState } from "react";
import useStorage from "../hooks/useStorage.js";
import "./Turnos.css";
import { ListTurnos } from "../Components/ListTurnos.jsx";
import Form from "../Components/Form.jsx";

export default function Turnos() {
  const [showForm, setShowForm] = useState(false);
  const { turnos, setTurnos } = useStorage();

  const toggleForm = () => {
    setShowForm(!showForm);
  };

  const deleteTurno = (index) => {
    const actualizarTurnos = turnos.filter((_, i) => i !== index);
    setTurnos(actualizarTurnos);
  };

  return (
    <>
      <div className='presentacion-nav'>
        <h1 className='nuevo-turno'> Aquí se mostrarán todos tus turnos 🌸 </h1>
      </div>
      <button onClick={() => toggleForm()} className='btn-nuevoTurno'>
        Agregar nuevo turno
      </button>
      {showForm && (
        <Form setTurnos={setTurnos} turnos={turnos} showForm={setShowForm} />
      )}
      <ListTurnos turnos={turnos} deleteTurno={deleteTurno} />
    </>
  );
}
