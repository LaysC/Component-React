import React, { useState } from "react"; 
import "./ReceitaItem.css";

const ReceitaItem = ({ titulo, tempo, dificuldade, calorias, imagem, categoria, ingredientes }) => {
  const [aberto, setAberto] = useState(false);

  return (
    <> 
      <div className="receita-card">
        <div className="receita-header">
          <img src={imagem} alt={titulo} className="receita-img" />
          <span className="receita-tag">{categoria}</span>
        </div>
        
        <div className="receita-body">
          <h3 className="receita-titulo">{titulo}</h3>
          
          <div className="receita-info">
            <div className="info-item">
              <span className="icon">⏱️</span>
              <span>{tempo}</span>
            </div>
            <div className="info-item">
              <span className="icon">📊</span>
              <span>{dificuldade}</span>
            </div>
            <div className="info-item">
              <span className="icon">🔥</span>
              <span>{calorias}</span>
            </div>
          </div>
          
          <button className="receita-btn" onClick={() => setAberto(true)}>
            Ver Ingredientes
          </button>
        </div>
      </div>

      {aberto && (
        <div className="modal-overlay" onClick={() => setAberto(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setAberto(false)}>✖</button>
            
            <h2 className="modal-titulo">Ingredientes</h2>
            <p style={{ marginBottom: '15px', color: '#64748b' }}>
              Para preparar: <strong>{titulo}</strong>
            </p>
            
            <ul className="ingredientes-lista">
              {ingredientes?.map((item, index) => (
                <li key={index}>✅ {item}</li>
              ))}
            </ul>
            
            <button className="receita-btn" onClick={() => setAberto(false)}>
              Entendi, fechar!
            </button>
          </div>
        </div>
      )}
    </> 
  );
};

export default ReceitaItem;