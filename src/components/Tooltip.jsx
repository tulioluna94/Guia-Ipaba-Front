// Mostra uma explicação rápida ao passar o mouse ou focar com o teclado.
export default function Tooltip({ texto, children }) {
  return (
    <span className="tooltip">
      {children}
      <span className="tooltip__balao" role="tooltip">
        {texto}
      </span>
    </span>
  );
}
