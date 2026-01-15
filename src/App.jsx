import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import TempHome from "./pages/TempHome";
import Turnos from "./pages/Turnos";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<TempHome />} />
          <Route path='/Turnos' element={<Turnos />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
