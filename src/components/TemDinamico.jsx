import { useState } from "react";
import styles from "./TemaDinamico.module.css";

export default function TemaDinamico() {
  // Estado booleano: false = Light Mode, true = Dark Mode
  const [modoEscuro, setModoEscuro] = useState(false);

  // Função que inverte o booleano a cada clique
  const alternarTema = () => {
    setModoEscuro(!modoEscuro);
  };

  return (
    /* 1. Ternário para escolher a classe CSS variante */
    <div className={`${styles.containerBase} ${modoEscuro ? styles.containerDark : styles.containerLight}`}>
      
      <div className={styles.card}>
        {/* 2. Ternário para decidir a saudação e o ícone */}
        <h1>{modoEscuro ? "Boa Noite! 🌙" : "Bom Dia! ☀️"}</h1>
        <p>Clique no botão abaixo para alterar o tema da aplicação.</p>

        {/* 3. Ternário que altera o texto dinâmico do botão */}
        <button onClick={alternarTema} className={styles.botao}>
          Mudar para o Modo {modoEscuro ? "Claro" : "Escuro"}
        </button>
      </div>

    </div>
  );
}