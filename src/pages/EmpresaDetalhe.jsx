import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import Alerta from "../components/Alerta";
import Tooltip from "../components/Tooltip";
import Botao from "../components/Botao";
import EstadoVazio from "../components/EstadoVazio";
import Modal from "../components/Modal";
import useCarregar from "../hooks/useCarregar";
import { buscarEmpresa } from "../services/api";

export default function EmpresaDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dados: empresa, carregando, erro, recarregar } = useCarregar(() => buscarEmpresa(id), [id]);
  const [copiado, setCopiado] = useState(false);
  const [modal, setModal] = useState(false);

  const copiarLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiado(true);
    } catch {
      setCopiado(false);
      window.prompt("Copie o link:", window.location.href);
    }
  };

  if (carregando) return <div className="container secao"><Loader texto="Abrindo perfil..." /></div>;

  if (erro)
    return (
      <div className="container secao">
        <Alerta tipo="erro" titulo="Erro ao carregar" acao={<button className="link" onClick={recarregar}>Tentar novamente</button>}>{erro}</Alerta>
      </div>
    );

  if (!empresa)
    return (
      <div className="container secao">
        <EstadoVazio icone="🏚️" titulo="Empresa não encontrada" acao={<Botao onClick={() => navigate("/empresas")}>Voltar para a lista</Botao>}>
          Não existe nenhuma empresa com o código <b>{id}</b>.
        </EstadoVazio>
      </div>
    );

  return (
    <div className="container secao">
      <nav className="trilha" aria-label="Você está em">
        <Link to="/">Início</Link> / <Link to="/empresas">Comércios</Link> / <span>{empresa.nome}</span>
      </nav>

      <article className="perfil">
        <div className="perfil__capa" style={{ background: empresa.cor }}>
          <span className="card__categoria card__categoria--claro">{empresa.categoria}</span>
          <h1>{empresa.nome}</h1>
        </div>

        <div className="perfil__corpo">
          <p className="perfil__desc">{empresa.descricao}</p>
          <dl className="perfil__info">
            <div><dt>📍 Endereço</dt><dd>{empresa.endereco}</dd></div>
            <div><dt>🕒 Horário</dt><dd>{empresa.horario}</dd></div>
          </dl>

          {copiado && <Alerta tipo="sucesso" aoFechar={() => setCopiado(false)}>Link copiado! Agora é só compartilhar.</Alerta>}

          <div className="perfil__acoes">
            <Tooltip texto="Abre o Google Maps em uma nova aba">
              <a className="botao botao--primario" href={empresa.mapa} target="_blank" rel="noreferrer">Como chegar</a>
            </Tooltip>
            <Tooltip texto="Copia o endereço desta página">
              <Botao variante="secundario" onClick={copiarLink}>Compartilhar</Botao>
            </Tooltip>
            <Tooltip texto="Algo errado nas informações?">
              <Botao variante="fantasma" onClick={() => setModal(true)}>Reportar erro</Botao>
            </Tooltip>
          </div>
        </div>
      </article>

      <Modal
        aberto={modal}
        titulo="Reportar informação incorreta?"
        textoConfirmar="Enviar aviso"
        aoCancelar={() => setModal(false)}
        aoConfirmar={() => { setModal(false); navigate("/empresas", { state: { aviso: `Obrigado! Vamos revisar os dados de ${empresa.nome}.` } }); }}
      >
        Avisaremos a equipe do guia para revisar os dados de <b>{empresa.nome}</b>.
      </Modal>
    </div>
  );
}
