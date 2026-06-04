import styles from './Navbar.module.scss';

const navLinks = ["Bollar", "Klubbor", "Tillbehör", "Team Titleist", "På Touren", "Custom Fitting", "Learning Lab"];

export default function Navbar() {
  return (
    <>
      <div className={styles.topbar}>
        <span>Aktivera tillgänglighet &gt;</span>
      </div>
      <nav className={styles.navbar}>
        <div className={styles.navbar__inner}>
          <div className={styles.navbar__logo}>
            <span className={styles.navbar__logoText}>Titleist</span>
          </div>
          <ul className={styles.navbar__links}>
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#" className={styles.navbar__link}>{link}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}