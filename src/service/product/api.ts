import { baseApi } from '@/service/baseApi';
import { ProductType } from './type';
import { ENDPOINTS } from '@/constants/endpoints';
import { TAGS } from '@/constants/tags';

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductType[], void>({
      query: () => ENDPOINTS.PRODUCTS,
      providesTags: [TAGS.PRODUCTS],
    }),
    getProductById: builder.query<ProductType, string>({
      query: (id) => ENDPOINTS.PRODUCT_DETAIL(id),
      providesTags: [TAGS.PRODUCTS],
    }),
    createProduct: builder.mutation<ProductType, Omit<ProductType, 'id'>>({
      query: (product) => ({
        url: ENDPOINTS.PRODUCT_CREATE,
        method: 'POST',
        body: product,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: [TAGS.PRODUCTS],
    }),
    updateProduct: builder.mutation<ProductType, ProductType>({
      query: (product) => ({
        url: ENDPOINTS.PRODUCT_UPDATE(product.id.toString()),
        method: 'PUT',
        body: product,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: [TAGS.PRODUCTS],
    }),
    deleteProduct: builder.mutation<void, string | number>({
      query: (id) => ({
        url: ENDPOINTS.PRODUCT_DELETE(id.toString()),
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: [TAGS.PRODUCTS],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;
