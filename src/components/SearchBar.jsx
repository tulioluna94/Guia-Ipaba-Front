import { useEffect, useState } from "react";
import Botao from "./Botao";

// Campo de busca com input e botão. Usado na Home, em Empresas e em Ônibus.
export default function SearchBar({ valorInicial = "", placeholder, aoBuscar, rotulo = "Buscar" }) {
  const [texto, setTexto] = useState(valorInicial);

  useEffect(() => {
    setTexto(valorInicial);
  }, [valorInicial]);

  const enviar = (e) => {
    e.preventDefault();
    aoBuscar(texto.trim());
  };

  return (
    <form className="busca" onSubmit={enviar} role="search">
      <input
        type="search"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <Botao type="submit">{rotulo}</Botao>
    </form>
  );
}
