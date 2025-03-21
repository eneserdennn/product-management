import { ProductType } from '@/service/product/type';
import * as Yup from 'yup';
import i18n from '@/languages/i18n';

export const productDefaultInitialValues: Omit<ProductType, 'id'> = {
  name: '',
  image: '',
  price: 0,
  stockStatus: true,
  stockCount: 0,
  weight: 0,
  createdAt: new Date().toISOString(),
};

export const productSchema = Yup.object().shape({
  name: Yup.string().required(i18n.t('nameRequired')),
  image: Yup.string().required(i18n.t('imageRequired')),
  price: Yup.number().required(i18n.t('priceRequired')).positive(i18n.t('pricePositive')),
  stockCount: Yup.number().required(i18n.t('stockCountRequired')).integer(i18n.t('stockCountInteger')).min(0, i18n.t('stockCountMin')),
  weight: Yup.number().required(i18n.t('weightRequired')).positive(i18n.t('weightPositive')),
  stockStatus: Yup.boolean(),
});
