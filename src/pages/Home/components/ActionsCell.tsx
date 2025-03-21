import React, { useState } from 'react';
import { Button, Dropdown } from 'antd';
import { DeleteOutlined, EditOutlined, MoreOutlined } from '@ant-design/icons';
import { ProductType } from '@/service/product/type';
import type { MenuProps } from 'antd';
import { TFunction } from 'i18next';
import { ConfirmationModal } from '@/components';

interface ActionsCellProps {
  record: ProductType;
  handleEdit: (record: ProductType) => void;
  handleDelete: (record: ProductType) => void;
  t: TFunction;
}

const ActionsCell: React.FC<ActionsCellProps> = ({ record, handleEdit, handleDelete, t }) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  const showDeleteConfirmation = () => {
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    handleDelete(record);
    setIsDeleteModalOpen(false);
  };

  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
  };

  const items: MenuProps['items'] = [
    {
      key: 'edit',
      icon: <EditOutlined />,
      label: t('updateProduct'),
      onClick: () => handleEdit(record),
    },
    {
      key: 'delete',
      icon: <DeleteOutlined />,
      danger: true,
      label: t('deleteProduct'),
      onClick: showDeleteConfirmation,
    },
  ];

  return (
    <>
      <Dropdown menu={{ items }} placement="bottomRight" trigger={['click']}>
        <Button type="text" icon={<MoreOutlined />} style={{ fontSize: '20px' }} />
      </Dropdown>
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        title={t('deleteConfirmation')}
        content={t('deleteConfirmationContent')}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        okText={t('yes')}
        cancelText={t('no')}
      />
    </>
  );
};

export default ActionsCell;
