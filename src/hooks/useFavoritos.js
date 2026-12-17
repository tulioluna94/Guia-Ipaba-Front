import { useEffect, useState } from "react";

const CHAVE = "guia-ipaba:favoritos";

function ler() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? [];
  } catch {
    return [];
  }
}

export default function useFavoritos() {
  const [favoritos, setFavoritos] = useState(ler);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(favoritos));
    } catch {
      /* sem armazenamento: segue só em memória */
    }
  }, [favoritos]);

  const alternar = (id) =>
    setFavoritos((atual) => (atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]));

  return { favoritos, alternar, ehFavorito: (id) => favoritos.includes(id) };
}
