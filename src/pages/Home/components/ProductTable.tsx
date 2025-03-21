import { createProductColumns } from '../utils/tableFactory';
import { Button, Table } from 'antd';
import ProductModal from './ProductModal';
import { useProductActions } from '../hooks/useProductModal';
import styles from '../styles/productTable.module.scss';
import { useTranslation } from 'react-i18next';
import { SearchInput } from '@/components';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { setSearchText as setSearchTextAction } from '@/store/slices/productSlice';

const ProductTable = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const {
    modalOpen,
    modalType,
    currentProduct,
    searchText,
  } = useAppSelector((state) => state.product);

  const {
    data,
    isLoadingProducts,
    isErrorProducts,
    contextHolder,
    isCreating,
    isUpdating,
    handleEdit,
    handleDelete,
    handleCreate,
    handleModalCancel,
    handleModalFinish,
  } = useProductActions();

  const filteredData = data?.filter((product) =>
    product.name?.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = createProductColumns(handleEdit, handleDelete, t);

  const handleSearchTextChange = (value: string) => {
    dispatch(setSearchTextAction(value));
  };

  if (isErrorProducts) {
    return <div>{t('errorLoadingProducts')}</div>;
  }

  return (
    <>
      {contextHolder}
      <div className={styles.tableHeader}>
        <h2>{t('products')}</h2>
        <Button type="primary" onClick={handleCreate}>{t('addProduct')}</Button>
      </div>
      <SearchInput setSearchText={handleSearchTextChange} />
      <Table
        dataSource={filteredData}
        columns={columns}
        loading={isLoadingProducts}
        rowKey="id"
        bordered
        scroll={{ x: 'max-content' }}
        pagination={{ responsive: true, position: ['bottomCenter'] }}
      />
      <ProductModal
        open={modalOpen}
        onCancel={handleModalCancel}
        onFinish={(values) => handleModalFinish(values, currentProduct?.id)}
        loading={modalType === 'create' ? isCreating : isUpdating}
        title={modalType === 'create' ? t('createProduct') : t('updateProduct')}
        initialValues={currentProduct}
      />
    </>
  );
};

export default ProductTable;
