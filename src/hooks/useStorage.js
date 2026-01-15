import { useEffect, useState } from "react";

export default function useStorage() {
  const [turnos, setTurnos] = useState(() => {
    const savedTurnos = localStorage.getItem("turnos");
    return savedTurnos ? JSON.parse(savedTurnos) : [];
  });

  useEffect(() => {
    localStorage.setItem("turnos", JSON.stringify(turnos));
  }, [turnos]);

  return { turnos, setTurnos };
}
