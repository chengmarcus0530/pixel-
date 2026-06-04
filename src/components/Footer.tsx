import styles from './Footer.module.scss';

const columns = [
  { title: "Shop", links: ["Bollar", "Klubbor", "Tillbehör", "Skor"] },
  { title: "Företag", links: ["Om oss", "Karriär", "Kontakt"] },
  { title: "Support", links: ["FAQ", "Frakt", "Returer",] },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <div className={styles.footer__brand}>
          <p className={styles.footer__logo}>Titleist</p>
          <p className={styles.footer__tagline}>
            Dedikerade till att hjälpa golfare på alla nivåer att prestera sitt bästa.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title} className={styles.footer__col}>
            <p className={styles.footer__colTitle}>{col.title}</p>
            <ul className={styles.footer__colLinks}>
              {col.links.map((l) => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={styles.footer__bottom}>
        © {new Date().getFullYear()} Titleist, Acushnet Company. All rights reserved.
      </div>
    </footer>
  );
}