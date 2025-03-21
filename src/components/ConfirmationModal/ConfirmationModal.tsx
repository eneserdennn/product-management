import React from 'react';
import { Button, Modal } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import styles from './confirmationModal.module.scss';

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  content: string;
  onConfirm: () => void;
  onCancel: () => void;
  okText: string;
  cancelText: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  title,
  content,
  onConfirm,
  onCancel,
  okText,
  cancelText,
}) => {
  return (
    <Modal
      title={
        <div className={styles.modalTitle}>
          <ExclamationCircleOutlined className={styles.warningIcon} />
          {title}
        </div>
      }
      open={isOpen}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          {cancelText}
        </Button>,
        <Button key="confirm" type="primary" danger onClick={onConfirm}>
          {okText}
        </Button>,
      ]}
    >
      <p>{content}</p>
    </Modal>
  );
};

export default ConfirmationModal;
