import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Botao from "../components/Botao";
import Alerta from "../components/Alerta";
import Modal from "../components/Modal";
import Tooltip from "../components/Tooltip";
import { enviarCadastro } from "../services/api";

const CATEGORIAS = ["Alimentação", "Automotivo", "Beleza e Saúde", "Serviços", "Tecnologia", "Turismo", "Outro"];
const VAZIO = { nome: "", categoria: "", telefone: "", descricao: "" };

function validar(v) {
  const erros = {};
  if (v.nome.trim().length < 3) erros.nome = "Informe o nome do negócio (mín. 3 letras).";
  if (!v.categoria) erros.categoria = "Escolha uma categoria.";
  if (v.telefone.replace(/\D/g, "").length < 10) erros.telefone = "Informe um telefone com DDD.";
  if (v.descricao.trim().length < 20) erros.descricao = "Descreva em pelo menos 20 caracteres.";
  return erros;
}

export default function Cadastro() {
  const navigate = useNavigate();
  const [valores, setValores] = useState(VAZIO);
  const [erros, setErros] = useState({});
  const [confirmando, setConfirmando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  const mudar = (e) => {
    setValores({ ...valores, [e.target.name]: e.target.value });
    if (erros[e.target.name]) setErros({ ...erros, [e.target.name]: undefined });
  };

  const pedirConfirmacao = (e) => {
    e.preventDefault();
    const novos = validar(valores);
    setErros(novos);
    if (Object.keys(novos).length === 0) setConfirmando(true);
  };

  const enviar = async () => {
    setEnviando(true);
    await enviarCadastro(valores);
    setEnviando(false);
    setConfirmando(false);
    setSucesso(true);
    setTimeout(() => navigate("/empresas", { state: { aviso: `${valores.nome} foi enviado para análise!` } }), 1800);
  };

  return (
    <div className="container secao secao--estreita">
      <h1>Anuncie no guia</h1>
      <p className="subtitulo">Preencha os dados do seu negócio. Nossa equipe analisa e publica em até 1 dia útil.</p>

      {sucesso ? (
        <Alerta tipo="sucesso" titulo="Cadastro enviado!">Estamos te levando para a lista de comércios...</Alerta>
      ) : (
        <form className="form" onSubmit={pedirConfirmacao} noValidate>
          <Campo rotulo="Nome do negócio" erro={erros.nome}>
            <input name="nome" value={valores.nome} onChange={mudar} placeholder="Ex.: Padaria Pão Quente" />
          </Campo>
          <Campo rotulo="Categoria" erro={erros.categoria}>
            <select name="categoria" value={valores.categoria} onChange={mudar}>
              <option value="">Selecione...</option>
              {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Campo>
          <Campo rotulo={<>Telefone <Tooltip texto="Usado só pela equipe do guia para confirmar o cadastro"><span className="ajuda" tabIndex={0}>?</span></Tooltip></>} erro={erros.telefone}>
            <input name="telefone" value={valores.telefone} onChange={mudar} placeholder="(33) 90000-0000" inputMode="tel" />
          </Campo>
          <Campo rotulo="Descrição" erro={erros.descricao}>
            <textarea name="descricao" rows="4" value={valores.descricao} onChange={mudar} placeholder="Conte o que o seu negócio oferece" />
          </Campo>
          <Botao type="submit">Enviar cadastro</Botao>
        </form>
      )}

      <Modal aberto={confirmando} titulo="Enviar cadastro?" textoConfirmar="Sim, enviar" carregando={enviando} aoCancelar={() => !enviando && setConfirmando(false)} aoConfirmar={enviar}>
        Vamos enviar os dados de <b>{valores.nome}</b> para análise.
      </Modal>
    </div>
  );
}

function Campo({ rotulo, erro, children }) {
  return (
    <label className={`campo ${erro ? "campo--erro" : ""}`}>
      <span>{rotulo}</span>
      {children}
      {erro && <em role="alert">{erro}</em>}
    </label>
  );
}
