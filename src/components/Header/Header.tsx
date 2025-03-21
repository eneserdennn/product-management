import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './header.module.scss';

const Header = () => {
  const { t } = useTranslation();

  return (
    <header className={styles['main-header']}>
      <div className={styles['logo']}>
        <p>{t('title')}</p>
      </div>
      <nav>
        <ul className={styles['nav-links']}>
          <li>
            <Link to="/">{t('home')}</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
