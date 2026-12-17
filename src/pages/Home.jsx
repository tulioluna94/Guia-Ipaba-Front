import { Link, useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import EmpresaCard from "../components/EmpresaCard";
import Loader from "../components/Loader";
import Alerta from "../components/Alerta";
import useCarregar from "../hooks/useCarregar";
import { listarEmpresas } from "../services/api";

const CATEGORIAS = [
  { nome: "Alimentação", icone: "🍞" },
  { nome: "Automotivo", icone: "🚗" },
  { nome: "Beleza e Saúde", icone: "💆" },
  { nome: "Serviços", icone: "🛠️" },
  { nome: "Tecnologia", icone: "💻" },
  { nome: "Turismo", icone: "✈️" },
];

export default function Home() {
  const navigate = useNavigate();
  const { dados, carregando, erro, recarregar } = useCarregar(() => listarEmpresas(), []);
  const destaques = (dados ?? []).filter((e) => e.destaque);

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero__selo">🚌 Agora com horário de ônibus municipal e intermunicipal</span>
          <h1>Tudo de <em>Ipaba</em> em um só lugar</h1>
          <p>Comércios, profissionais e horários de ônibus da cidade, sem precisar perguntar no grupo.</p>
          <SearchBar
            placeholder="O que você procura? Ex.: padaria, mecânica..."
            aoBuscar={(busca) => navigate(busca ? `/empresas?busca=${encodeURIComponent(busca)}` : "/empresas")}
          />
        </div>
      </section>

      <section className="container secao">
        <h2>Navegue por categoria</h2>
        <div className="categorias">
          {CATEGORIAS.map((c) => (
            <Link key={c.nome} to={`/empresas?categoria=${encodeURIComponent(c.nome)}`} className="categoria">
              <span aria-hidden="true">{c.icone}</span>
              {c.nome}
            </Link>
          ))}
        </div>
      </section>

      <section className="container secao">
        <div className="secao__titulo">
          <h2>Em destaque</h2>
          <Link to="/empresas">Ver todos →</Link>
        </div>
        {carregando && <Loader texto="Buscando os destaques..." />}
        {erro && (
          <Alerta tipo="erro" titulo="Erro ao carregar" acao={<button className="link" onClick={recarregar}>Tentar de novo</button>}>
            {erro}
          </Alerta>
        )}
        {!carregando && !erro && (
          <div className="grade">
            {destaques.map((e) => <EmpresaCard key={e.id} empresa={e} />)}
          </div>
        )}
      </section>

      <section className="container secao">
        <div className="chamada">
          <div>
            <h2>Tem um negócio em Ipaba?</h2>
            <p>Apareça para quem mora na cidade. O cadastro leva menos de 2 minutos.</p>
          </div>
          <Link className="botao botao--destaque" to="/cadastro">Quero anunciar</Link>
        </div>
      </section>
    </>
  );
}
