import styles from './Hero.module.scss';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <img
        src="public/pixelimg.jpg"
        alt="GTS drivers"
        className={styles.hero__img}
      />
      <div className={styles.hero__overlay} />
      <div className={styles.hero__gts}>GTS</div>
      <div className={styles.hero__content}>
        <h1 className={styles.hero__title}>DISTANCE YOURSELF</h1>
        <a href="#" className={styles.hero__cta}>Upptäck</a>
      </div>
    </section>
  );
}