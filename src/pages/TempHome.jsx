import { useNavigate } from "react-router";
import "./Home.css";

export default function TempHome() {
  const navigate = useNavigate();

  const turnosPage = () => {
    navigate("/Turnos");
  };

  return (
    <>
      <div className='presentation'>
        <img src='/icono.png.jpg' className='icon' alt='ICON' />
        <h1 className='welcome-message animate-bounceIn'>Bienvenida!</h1>
        <button onClick={turnosPage} className='btn-ingresar'>
          Ingresar
        </button>
      </div>
    </>
  );
}
