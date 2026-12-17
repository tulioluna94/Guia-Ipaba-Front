export default function Loader({ texto = "Carregando..." }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__giro" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}
