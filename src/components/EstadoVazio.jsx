// Mensagem condicional contextual (nenhum item encontrado, não existe, etc.).
export default function EstadoVazio({ icone = "🔎", titulo, children, acao }) {
  return (
    <div className="vazio">
      <div className="vazio__icone" aria-hidden="true">{icone}</div>
      <h2>{titulo}</h2>
      <p>{children}</p>
      {acao}
    </div>
  );
}
