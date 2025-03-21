export const ENDPOINTS = {
  PRODUCTS: '/products',
  PRODUCT_CREATE: '/products',
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,
  PRODUCT_UPDATE: (id: string) => `/products/${id}`,
  PRODUCT_DELETE: (id: string) => `/products/${id}`,
};
