// Alerta de feedback: sucesso, erro ou aviso.
const ICONES = { sucesso: "✅", erro: "⚠️", aviso: "💡" };

export default function Alerta({ tipo = "aviso", titulo, children, aoFechar, acao }) {
  return (
    <div className={`alerta alerta--${tipo}`} role={tipo === "erro" ? "alert" : "status"}>
      <span className="alerta__icone" aria-hidden="true">{ICONES[tipo]}</span>
      <div className="alerta__texto">
        {titulo && <strong>{titulo}</strong>}
        <div>{children}</div>
        {acao}
      </div>
      {aoFechar && (
        <button className="alerta__fechar" onClick={aoFechar} aria-label="Fechar aviso">×</button>
      )}
    </div>
  );
}
