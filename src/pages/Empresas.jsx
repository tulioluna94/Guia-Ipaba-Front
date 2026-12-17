import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import EmpresaCard from "../components/EmpresaCard";
import Loader from "../components/Loader";
import Alerta from "../components/Alerta";
import EstadoVazio from "../components/EstadoVazio";
import Botao from "../components/Botao";
import useCarregar from "../hooks/useCarregar";
import useFavoritos from "../hooks/useFavoritos";
import { listarEmpresas } from "../services/api";

function normalizar(t) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export default function Empresas() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const busca = params.get("busca") ?? "";
  const categoria = params.get("categoria") ?? "";
  const soFavoritos = params.get("favoritos") === "1";

  const [simularFalha, setSimularFalha] = useState(false);
  const [aviso, setAviso] = useState(
    location.state?.aviso ? { tipo: "sucesso", texto: location.state.aviso } : null
  );
  const { favoritos, alternar, ehFavorito } = useFavoritos();

  const { dados, carregando, erro, recarregar } = useCarregar(
    () => listarEmpresas({ falhar: simularFalha }),
    [simularFalha]
  );

  const atualizar = (mudancas) => {
    const proximo = new URLSearchParams(params);
    Object.entries(mudancas).forEach(([k, v]) => (v ? proximo.set(k, v) : proximo.delete(k)));
    setParams(proximo);
  };

  const categorias = [...new Set((dados ?? []).map((e) => e.categoria))].sort();

  const filtradas = (dados ?? []).filter((e) => {
    const texto = normalizar(`${e.nome} ${e.descricao} ${e.categoria}`);
    return (
      (!busca || texto.includes(normalizar(busca))) &&
      (!categoria || e.categoria === categoria) &&
      (!soFavoritos || favoritos.includes(e.id))
    );
  });

  const favoritar = (empresa) => {
    const jaEra = ehFavorito(empresa.id);
    alternar(empresa.id);
    setAviso({ tipo: "sucesso", texto: jaEra ? `${empresa.nome} saiu dos favoritos.` : `${empresa.nome} foi salva nos favoritos!` });
  };

  const temFiltro = busca || categoria || soFavoritos;

  return (
    <div className="container secao">
      <nav className="trilha" aria-label="Você está em">
        <Link to="/">Início</Link> / <span>Comércios</span>
        <small> ({location.pathname}{location.search})</small>
      </nav>
      <h1>Comércios e serviços</h1>

      <SearchBar valorInicial={busca} placeholder="Buscar por nome ou tipo de serviço" aoBuscar={(b) => atualizar({ busca: b })} />

      <div className="filtros">
        <label>
          Categoria
          <select value={categoria} onChange={(e) => atualizar({ categoria: e.target.value })}>
            <option value="">Todas</option>
            {categorias.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="filtros__check">
          <input type="checkbox" checked={soFavoritos} onChange={(e) => atualizar({ favoritos: e.target.checked ? "1" : "" })} />
          Só favoritos ({favoritos.length})
        </label>
        <label className="filtros__check filtros__demo">
          <input type="checkbox" checked={simularFalha} onChange={(e) => setSimularFalha(e.target.checked)} />
          Simular falha (demonstração)
        </label>
        {temFiltro && <Botao variante="secundario" onClick={() => setParams({})}>Limpar filtros</Botao>}
      </div>

      {aviso && <Alerta tipo={aviso.tipo} aoFechar={() => setAviso(null)}>{aviso.texto}</Alerta>}

      {carregando && <Loader texto="Carregando comércios..." />}

      {erro && (
        <Alerta tipo="erro" titulo="Erro ao carregar os dados" acao={<button className="link" onClick={() => { setSimularFalha(false); recarregar(); }}>Tentar novamente</button>}>
          {erro}
        </Alerta>
      )}

      {!carregando && !erro && (
        <>
          <p className="contagem" aria-live="polite">
            {filtradas.length} {filtradas.length === 1 ? "resultado" : "resultados"}
          </p>
          {filtradas.length === 0 ? (
            <EstadoVazio titulo="Nenhum item encontrado" acao={<Botao onClick={() => setParams({})}>Ver todos os comércios</Botao>}>
              Tente outro termo ou limpe os filtros.
            </EstadoVazio>
          ) : (
            <div className="grade">
              {filtradas.map((e) => (
                <EmpresaCard key={e.id} empresa={e} favorito={ehFavorito(e.id)} aoFavoritar={favoritar} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
