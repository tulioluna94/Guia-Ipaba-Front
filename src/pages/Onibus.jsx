import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import Alerta from "../components/Alerta";
import EstadoVazio from "../components/EstadoVazio";
import Tooltip from "../components/Tooltip";
import useCarregar from "../hooks/useCarregar";
import { listarOnibus } from "../services/api";

const ABAS = [
  { id: "municipal", rotulo: "Municipal", dica: "Linhas dentro de Ipaba" },
  { id: "intermunicipal", rotulo: "Intermunicipal", dica: "Linhas para outras cidades" },
];

function agoraEmMinutos() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

function proximaSaida(saidas) {
  const agora = agoraEmMinutos();
  return saidas.find((s) => {
    const [h, m] = s.split(":").map(Number);
    return h * 60 + m >= agora;
  });
}

export default function Onibus() {
  const [params, setParams] = useSearchParams();
  const tipo = params.get("tipo") === "intermunicipal" ? "intermunicipal" : "municipal";
  const destino = params.get("destino") ?? "";
  const { dados, carregando, erro, recarregar } = useCarregar(() => listarOnibus(), []);

  const mudar = (mudancas) => {
    const proximo = new URLSearchParams(params);
    Object.entries(mudancas).forEach(([k, v]) => (v ? proximo.set(k, v) : proximo.delete(k)));
    setParams(proximo);
  };

  const linhas = (dados ?? []).filter(
    (l) => l.tipo === tipo && (!destino || `${l.linha} ${l.destino}`.toLowerCase().includes(destino.toLowerCase()))
  );

  return (
    <div className="container secao">
      <h1>Horários de ônibus</h1>
      <p className="subtitulo">Consulte as saídas municipais e intermunicipais de Ipaba.</p>

      <div className="abas" role="tablist">
        {ABAS.map((a) => (
          <Tooltip key={a.id} texto={a.dica}>
            <button role="tab" aria-selected={tipo === a.id} className={`aba ${tipo === a.id ? "aba--ativa" : ""}`} onClick={() => mudar({ tipo: a.id })}>
              {a.rotulo}
            </button>
          </Tooltip>
        ))}
      </div>

      <SearchBar valorInicial={destino} placeholder="Para onde você quer ir?" rotulo="Filtrar" aoBuscar={(d) => mudar({ destino: d })} />

      <Alerta tipo="aviso">Os horários podem mudar em feriados. Confirme com a empresa de ônibus antes de sair.</Alerta>

      {carregando && <Loader texto="Carregando horários..." />}
      {erro && <Alerta tipo="erro" titulo="Erro ao carregar" acao={<button className="link" onClick={recarregar}>Tentar novamente</button>}>{erro}</Alerta>}

      {!carregando && !erro && (linhas.length === 0 ? (
        <EstadoVazio icone="🚌" titulo="Nenhuma linha encontrada">Não achamos linhas {tipo === "municipal" ? "municipais" : "intermunicipais"} para “{destino}”.</EstadoVazio>
      ) : (
        <div className="linhas">
          {linhas.map((l) => {
            const prox = proximaSaida(l.saidas);
            return (
              <article className="linha" key={l.id}>
                <header>
                  <h3>{l.linha}</h3>
                  <span className="linha__dias">{l.dias}</span>
                </header>
                <ul className="horarios">
                  {l.saidas.map((s) => <li key={s} className={s === prox ? "horarios__proximo" : ""}>{s}</li>)}
                </ul>
                <small>{prox ? `Próxima saída hoje: ${prox}` : "Sem mais saídas hoje"}</small>
              </article>
            );
          })}
        </div>
      ))}
    </div>
  );
}
