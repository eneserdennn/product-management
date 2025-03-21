import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import { useTranslation } from 'react-i18next';

const Root = () => {
  const { t } = useTranslation();
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <Header />
      <main>
        <Outlet />
      </main>
      <footer style={{ marginTop: '50px', textAlign: 'center' }}>
        <p>© 2025 - {t('title')}</p>
      </footer>
    </div>
  );
};

export default Root;
