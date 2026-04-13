import styles from './Loader.module.css';

export function Loader() {
  return (
    <div className={styles.loader}>
      <div className={styles.spinner} />
      <span>Загрузка...</span>
    </div>
  );
}
