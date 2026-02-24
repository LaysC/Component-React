import React from "react";
import ReceitaItem from "./components/ReceitaItem";
import { receitas } from "./data/receitas";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Meu Livro de Receitas 🍳</h1>
        <p>Descubra sabores incríveis para o seu dia a dia</p>
      </header>

      <main className="receitas-grid">
        {receitas.map((receita) => (
          <ReceitaItem key={receita.id} {...receita} />
        ))}
      </main>
    </div>
  );
}

export default App;