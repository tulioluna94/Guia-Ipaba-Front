// Botão reutilizável com variações de estilo e estado de carregamento.
export default function Botao({ variante = "primario", carregando = false, children, className = "", ...resto }) {
  return (
    <button
      className={`botao botao--${variante} ${className}`}
      disabled={carregando || resto.disabled}
      {...resto}
    >
      {carregando && <span className="loader__giro loader__giro--mini" aria-hidden="true" />}
      {children}
    </button>
  );
}
