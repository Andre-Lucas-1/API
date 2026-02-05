import { useState } from "react";
import type { Cep } from "./types/Cep";
import api from "./services/api";
import "./App.css";

export function App() {
  const [cep, setCep] = useState<string>("");
  const [endereco, setEndereco] = useState<Cep | null>(null);
  const [erro, setErro] = useState<string>("");

  function handleCepChange(value: string) {
    const apenasNumeros = value.replace(/\D/g, "").slice(0, 8);

    const formatado = apenasNumeros.replace(
      /^(\d{5})(\d)/,
      "$1-$2"
    );

    setCep(formatado);
  }

  async function buscarCep() { 
    try{ 
      setErro("") 
      const response = await api.get(`/${cep}/json`) 
      setEndereco(response.data) 
    } 
  catch{ 
    setErro("Cep inválido. Digite novamente") 
    setEndereco(null) 
  } 
}

  return (
    <div className="container">
      <h1>Consulta de CEP</h1>

      <div className="search">
        <input
          value={cep}
          onChange={(e) => handleCepChange(e.target.value)}
          placeholder="Digite o CEP"
        />
        <button onClick={buscarCep} disabled={cep.length < 9}>
          Consultar
        </button>
      </div>

      {erro && <p className="error">{erro}</p>}

      {endereco && (
        <div className="card">
          <p><strong>Rua:</strong> {endereco.logradouro}</p>
          <p><strong>Bairro:</strong> {endereco.bairro}</p>
          <p><strong>Cidade:</strong> {endereco.localidade}</p>
          <p><strong>UF:</strong> {endereco.uf}</p>
        </div>
      )}
    </div>
  );
}
