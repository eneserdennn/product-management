import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import styles from './notFound.module.scss';
import { Button } from 'antd';

const NotFound = () => {
  const { t } = useTranslation();
  return (
    <div className={styles['notFoundContainer']}>
      <h1 className={styles['notFoundTitle']}>{t('NotFound.title')}</h1>
      <p className={styles['notFoundDescription']}>{t('NotFound.description')}</p>
      <Link to="/">
        <Button type="primary">{t('NotFound.backToHome')}</Button>
      </Link>
    </div>
  );
};

export default NotFound;
