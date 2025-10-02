import styles from '../styles/Success.module.css';

export default function Success({ name }) {
  return (
    <section className={styles.card} role="status" aria-live="polite">
      <h1 className={styles.title}>Welcome, {name}!</h1>
      <p className={styles.body}>Your account has been created successfully.</p>
    </section>
  );
}


