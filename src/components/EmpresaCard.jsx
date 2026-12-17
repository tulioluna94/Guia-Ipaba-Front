import { Link } from "react-router-dom";
import Tooltip from "./Tooltip";

function iniciais(nome) {
  return nome.split(" ").filter((p) => p.length > 2).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

// Card de empresa: usado na Home (destaques) e na lista de Empresas.
export default function EmpresaCard({ empresa, favorito, aoFavoritar }) {
  return (
    <article className="card">
      <div className="card__topo" style={{ background: empresa.cor }}>
        <span className="card__logo" aria-hidden="true">{iniciais(empresa.nome)}</span>
        {empresa.destaque && <span className="card__selo">⭐ Destaque</span>}
      </div>
      <div className="card__corpo">
        <span className="card__categoria">{empresa.categoria}</span>
        <h3>{empresa.nome}</h3>
        <p>{empresa.descricao}</p>
        <small>🕒 {empresa.horario}</small>
      </div>
      <div className="card__rodape">
        <Link className="botao botao--primario" to={`/empresas/${empresa.id}`}>Ver detalhes</Link>
        {aoFavoritar && (
          <Tooltip texto={favorito ? "Remover dos favoritos" : "Salvar nos favoritos"}>
            <button
              className={`favorito ${favorito ? "favorito--ativo" : ""}`}
              onClick={() => aoFavoritar(empresa)}
              aria-pressed={favorito}
              aria-label={favorito ? "Remover dos favoritos" : "Salvar nos favoritos"}
            >
              {favorito ? "♥" : "♡"}
            </button>
          </Tooltip>
        )}
      </div>
    </article>
  );
}
