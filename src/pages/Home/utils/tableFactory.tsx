import { Image } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { ProductType } from '@/service/product/type';
import { TFunction } from 'i18next';
import ActionsCell from '../components/ActionsCell';

export const createProductColumns = (
  handleEdit: (record: ProductType) => void,
  handleDelete: (record: ProductType) => void,
  t: TFunction
): ColumnsType<ProductType> => {
  const baseColumns: ColumnsType<ProductType> = [
    {
      title: t('name'),
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: t('image'),
      dataIndex: 'image',
      key: 'image',
      render: (image) => <Image src={image} width={50} height={50} />,
    },
    {
      title: t('price'),
      dataIndex: 'price',
      key: 'price',
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: t('stockStatus'),
      dataIndex: 'stockStatus',
      key: 'stockStatus',
      sorter: (a, b) => (a.stockStatus === b.stockStatus ? 0 : a.stockStatus ? -1 : 1),
      render: (stockStatus) => (stockStatus ? t('inStock') : t('outOfStock')),
    },
    {
      title: t('stockCount'),
      dataIndex: 'stockCount',
      key: 'stockCount',
      sorter: (a, b) => a.stockCount - b.stockCount,
    },
    {
      title: t('weight'),
      dataIndex: 'weight',
      key: 'weight',
      sorter: (a, b) => a.weight - b.weight,
    },
    {
      title: t('createdAt'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      sorter: (a, b) => (a.createdAt && b.createdAt ? a.createdAt.localeCompare(b.createdAt) : 0),
      defaultSortOrder: 'descend',
      hidden: true,
    },
  ];

  return [
    ...baseColumns,
    {
      title: t('actions'),
      key: 'actions',
      width: 100,
      align: 'center',
      render: (_, record) => (
        <ActionsCell
          record={record}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          t={t}
        />
      ),
    },
  ];
};
