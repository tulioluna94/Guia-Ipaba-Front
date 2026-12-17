import { useEffect } from "react";
import Botao from "./Botao";

// Modal de confirmação para ações importantes.
export default function Modal({ aberto, titulo, children, aoConfirmar, aoCancelar, textoConfirmar = "Confirmar", carregando = false }) {
  useEffect(() => {
    if (!aberto) return undefined;
    const fecharComEsc = (e) => e.key === "Escape" && aoCancelar();
    window.addEventListener("keydown", fecharComEsc);
    return () => window.removeEventListener("keydown", fecharComEsc);
  }, [aberto, aoCancelar]);

  if (!aberto) return null;

  return (
    <div className="modal__fundo" onClick={aoCancelar}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" onClick={(e) => e.stopPropagation()}>
        <h2 id="modal-titulo">{titulo}</h2>
        <div className="modal__corpo">{children}</div>
        <div className="modal__acoes">
          <Botao variante="secundario" onClick={aoCancelar}>Cancelar</Botao>
          <Botao onClick={aoConfirmar} carregando={carregando}>{textoConfirmar}</Botao>
        </div>
      </div>
    </div>
  );
}
