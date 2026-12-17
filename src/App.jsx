import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Empresas from "./pages/Empresas";
import EmpresaDetalhe from "./pages/EmpresaDetalhe";
import Onibus from "./pages/Onibus";
import Cadastro from "./pages/Cadastro";
import NaoEncontrada from "./pages/NaoEncontrada";
import ScrollTopo from "./components/ScrollTopo";

export default function App() {
  return (
    <>
      <ScrollTopo />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/empresas" element={<Empresas />} />
          <Route path="/empresas/:id" element={<EmpresaDetalhe />} />
          <Route path="/onibus" element={<Onibus />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
