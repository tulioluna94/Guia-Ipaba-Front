import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Tooltip from "./Tooltip";

const LINKS = [
  { para: "/", rotulo: "Início", fim: true },
  { para: "/empresas", rotulo: "Comércios" },
  { para: "/onibus", rotulo: "Ônibus" },
  { para: "/cadastro", rotulo: "Anuncie" },
];

// Cabeçalho com logo e navegação (presente em todas as páginas).
export default function Header() {
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="header">
      <div className="container header__linha">
        <Link to="/" className="header__logo" onClick={() => setAberto(false)}>
          <span className="header__marca" aria-hidden="true">i</span>
          <span><strong>Ipaba</strong><small>Guia Comercial</small></span>
        </Link>

        <Tooltip texto={aberto ? "Fechar menu" : "Abrir menu"}>
          <button className="header__menu" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-label="Menu de navegação">
            {aberto ? "✕" : "☰"}
          </button>
        </Tooltip>

        <nav className={`header__nav ${aberto ? "header__nav--aberto" : ""}`} aria-label="Principal" key={pathname}>
          {LINKS.map((l) => (
            <NavLink key={l.para} to={l.para} end={l.fim} onClick={() => setAberto(false)}>
              {l.rotulo}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
