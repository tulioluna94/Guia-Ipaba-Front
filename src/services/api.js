// Simula um servidor: em vez de uma requisição HTTP, lê os arquivos JSON locais
// com um pequeno atraso, para podermos mostrar indicadores de carregamento.
import empresas from "../data/empresas.json";
import onibus from "../data/onibus.json";

const ATRASO_MS = 700;

function simular(dados, { falhar = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (falhar) reject(new Error("Não foi possível carregar os dados."));
      else resolve(structuredClone(dados));
    }, ATRASO_MS);
  });
}

export function listarEmpresas(opcoes) {
  return simular(empresas, opcoes);
}

export async function buscarEmpresa(id, opcoes) {
  const lista = await simular(empresas, opcoes);
  return lista.find((e) => e.id === Number(id)) ?? null;
}

export function listarOnibus(opcoes) {
  return simular(onibus, opcoes);
}

export function enviarCadastro(dados) {
  // Simula o envio de um formulário (POST)
  return new Promise((resolve) => setTimeout(() => resolve({ ok: true, ...dados }), 1000));
}
