import { useCallback, useEffect, useState } from "react";

/**
 * Hook próprio para carregar dados "do servidor" (JSON simulado).
 * Devolve { dados, carregando, erro, recarregar }.
 */
export default function useCarregar(funcao, dependencias = []) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregar = useCallback(() => {
    let cancelado = false;
    setCarregando(true);
    setErro(null);
    funcao()
      .then((resultado) => !cancelado && setDados(resultado))
      .catch((e) => !cancelado && setErro(e.message))
      .finally(() => !cancelado && setCarregando(false));
    return () => {
      cancelado = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencias);

  useEffect(() => {
    const cancelar = carregar();
    return cancelar;
  }, [carregar]);

  return { dados, carregando, erro, recarregar: carregar };
}
