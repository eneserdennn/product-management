import { ProductType } from '@/service/product/type';
import {
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetProductsQuery,
  useUpdateProductMutation,
} from '@/service/product/api';
import { notification } from 'antd';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/store/store';
import {
  resetModal,
  startCreate,
  startEdit,
} from '@/store/slices/productSlice';

export const useProductActions = () => {
  const { t } = useTranslation();
  const { data, isLoading: isLoadingProducts, isError: isErrorProducts } = useGetProductsQuery();
  const [notificationApi, contextHolder] = notification.useNotification();
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const dispatch = useAppDispatch();

  const handleEdit = (record: ProductType) => {
    dispatch(startEdit(record));
  };

  const handleCreate = () => {
    dispatch(startCreate());
  };

  const handleDelete = (record: ProductType) => {
    deleteProduct(record.id)
      .unwrap()
      .then(() => {
        notificationApi.success({
          message: t('productDeletedSuccess'),
        });
      })
      .catch(() => {
        notificationApi.error({
          message: t('failedToDeleteProduct'),
        });
      });
  };

  const handleModalCancel = () => {
    dispatch(resetModal());
  };

  const handleModalFinish = (values: Omit<ProductType, 'id'> | ProductType, currentProductId?: string) => {
    if (!currentProductId) {
      // Create mode
      const newProduct = {
        ...values as Omit<ProductType, 'id'>,
        createdAt: new Date().toISOString(),
      };

      createProduct(newProduct)
        .unwrap()
        .then(() => {
          notificationApi.success({
            message: t('productCreatedSuccess'),
          });
          dispatch(resetModal());
        })
        .catch(() => {
          notificationApi.error({
            message: t('failedToCreateProduct'),
          });
        });
    } else {
      // Edit mode
      updateProduct({ ...values, id: currentProductId } as ProductType)
        .unwrap()
        .then(() => {
          notificationApi.success({
            message: t('productUpdatedSuccess'),
          });
          dispatch(resetModal());
        })
        .catch(() => {
          notificationApi.error({
            message: t('failedToUpdateProduct'),
          });
        });
    }
  };

  return {
    contextHolder,
    handleEdit,
    handleCreate,
    handleDelete,
    handleModalCancel,
    handleModalFinish,
    data,
    isLoadingProducts,
    isErrorProducts,
    isCreating,
    isUpdating,
  };
};
