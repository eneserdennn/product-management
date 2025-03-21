import { Button, Form, Input, InputNumber, Modal, Switch } from 'antd';
import { ProductType } from '@/service/product/type';
import { Formik, Form as FormikForm } from 'formik';
import { productDefaultInitialValues, productSchema } from '@/validation';
import styles from '../styles/productModal.module.scss';
import { useTranslation } from 'react-i18next';

interface ProductModalProps {
  open: boolean;
  onCancel: () => void;
  onFinish: (values: Omit<ProductType, 'id'> | ProductType) => void;
  loading?: boolean;
  title: string;
  initialValues?: ProductType;
}

const ProductModal = ({
  open,
  onCancel,
  onFinish,
  loading = false,
  title,
  initialValues,
}: ProductModalProps) => {
  const { t } = useTranslation();

  const handleSubmit = (values: Omit<ProductType, 'id'>) => {
    onFinish(values);
  };

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      title={title}
      footer={null}
    >
      <Formik
        initialValues={initialValues || productDefaultInitialValues}
        validationSchema={productSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isValid, dirty }) => (
          <FormikForm onSubmit={handleSubmit}>
            <Form.Item
              label={t('name')}
              validateStatus={errors.name && touched.name ? 'error' : ''}
              help={touched.name && errors.name}
            >
              <Input
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </Form.Item>

            <Form.Item
              label={t('image')}
              validateStatus={errors.image && touched.image ? 'error' : ''}
              help={touched.image && errors.image}
            >
              <Input
                name="image"
                value={values.image}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </Form.Item>

            <Form.Item
              label={t('price')}
              validateStatus={errors.price && touched.price ? 'error' : ''}
              help={touched.price && errors.price}
            >
              <InputNumber
                name="price"
                value={values.price}
                onChange={(value) => handleChange({ target: { name: 'price', value } })}
                onBlur={handleBlur}
                min={0}
                className={styles.fullWidth}
              />
            </Form.Item>

            <Form.Item label={t('inStock')}>
              <Switch
                checked={values.stockStatus}
                onChange={(checked) => handleChange({ target: { name: 'stockStatus', value: checked } })}
              />
            </Form.Item>

            <Form.Item
              label={t('stockCount')}
              validateStatus={errors.stockCount && touched.stockCount ? 'error' : ''}
              help={touched.stockCount && errors.stockCount}
            >
              <InputNumber
                name="stockCount"
                value={values.stockCount}
                onChange={(value) => handleChange({ target: { name: 'stockCount', value } })}
                onBlur={handleBlur}
                min={0}
                className={styles.fullWidth}
              />
            </Form.Item>

            <Form.Item
              label={t('weight')}
              validateStatus={errors.weight && touched.weight ? 'error' : ''}
              help={touched.weight && errors.weight}
            >
              <InputNumber
                name="weight"
                value={values.weight}
                onChange={(value) => handleChange({ target: { name: 'weight', value } })}
                onBlur={handleBlur}
                min={0}
                className={styles.fullWidth}
              />
            </Form.Item>

            <div className={styles.modalFooter}>
              <Button onClick={onCancel}>
                {t('cancel')}
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                disabled={!isValid || !dirty}
              >
                {t('save')}
              </Button>
            </div>
          </FormikForm>
        )}
      </Formik>
    </Modal>
  );
};

export default ProductModal;
