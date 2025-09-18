
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importe todos os seus componentes de página
import Login from "../Login/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
