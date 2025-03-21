import { Input } from 'antd';
import { useTranslation } from 'react-i18next';
import styles from './searchInput.module.scss';

interface SearchInputProps {
  setSearchText: (text: string) => void;
}

const SearchInput = ({ setSearchText }: SearchInputProps) => {
  const { t } = useTranslation();
  return (
    <div className={styles['search-container']}>
      <Input.Search
        placeholder={t('searchByProductName')}
        allowClear
        onChange={(e) => setSearchText(e.target.value)}
      />
    </div>
  );
};

export default SearchInput;
