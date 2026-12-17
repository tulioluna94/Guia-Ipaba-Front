import { Link, useLocation } from "react-router-dom";
import EstadoVazio from "../components/EstadoVazio";

// Rota de erro 404: qualquer URL que não exista.
export default function NaoEncontrada() {
  const { pathname } = useLocation();
  return (
    <div className="container secao">
      <EstadoVazio icone="🧭" titulo="404 · Página não encontrada" acao={<Link className="botao botao--primario" to="/">Voltar ao início</Link>}>
        O endereço <code>{pathname}</code> não existe no Guia de Ipaba.
      </EstadoVazio>
    </div>
  );
}
