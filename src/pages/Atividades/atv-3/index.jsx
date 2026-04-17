import styles from "./index.module.css";

export default function Atividade03() {
  return (
    <div className={styles.container}>
      <h1>Atividade 3</h1>

      <h2>
        Ação selecionada: <strong>Excluir</strong>
      </h2>

      <div className={styles.buttonGroup}>
        <button className={`${styles.button} ${styles.cadastrar}`}>
          Cadastrar
        </button>

        <button className={`${styles.button} ${styles.editar}`}>
          Editar
        </button>

        <button className={`${styles.button} ${styles.listar}`}>
          Listar
        </button>

        <button className={`${styles.button} ${styles.excluir}`}>
          Excluir
        </button>

        <button className={`${styles.button} ${styles.cancelar}`}>
          Cancelar
        </button>
      </div>
    </div>
  );
}