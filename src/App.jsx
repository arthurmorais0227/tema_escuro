import TemaDinamico from "./components/TemaDinamico.jsx";
import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.appWrapper}>
      {/* Topbar neutra */}
      <header className={styles.topBar}>
        <h1>Configurações de Interface</h1>
      </header>

      {/* Conteúdo dinâmico injetado */}
      <main className={styles.conteudoPrincipal}>
        <TemaDinamico />
      </main>

      {/* Rodapé institucional */}
      <footer className={styles.rodape}>
        <p>Prática de React: Hooks e Estilização Condicional</p>
      </footer>
    </div>
  );
}