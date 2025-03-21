import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.scss';
import { Provider } from 'react-redux';
import { store } from '@/store/store';
import '@/languages/i18n';
import { ConfigProvider } from 'antd';
import trTR from 'antd/lib/locale/tr_TR';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ConfigProvider locale={trTR}>
        <App />
      </ConfigProvider>
    </Provider>
  </StrictMode>
);
