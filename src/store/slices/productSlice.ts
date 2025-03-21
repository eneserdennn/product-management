import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductType } from '@/service/product/type';

interface ProductState {
  modalOpen: boolean;
  modalType: 'create' | 'edit';
  currentProduct: ProductType | undefined;
  searchText: string;
}

const initialState: ProductState = {
  modalOpen: false,
  modalType: 'create',
  currentProduct: undefined,
  searchText: '',
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setModalOpen: (state, action: PayloadAction<boolean>) => {
      state.modalOpen = action.payload;
    },
    setModalType: (state, action: PayloadAction<'create' | 'edit'>) => {
      state.modalType = action.payload;
    },
    setCurrentProduct: (state, action: PayloadAction<ProductType | undefined>) => {
      state.currentProduct = action.payload;
    },
    setSearchText: (state, action: PayloadAction<string>) => {
      state.searchText = action.payload;
    },
    resetModal: (state) => {
      state.modalOpen = false;
      state.currentProduct = undefined;
    },
    startEdit: (state, action: PayloadAction<ProductType>) => {
      state.currentProduct = action.payload;
      state.modalType = 'edit';
      state.modalOpen = true;
    },
    startCreate: (state) => {
      state.currentProduct = undefined;
      state.modalType = 'create';
      state.modalOpen = true;
    },
  },
});

export const {
  setModalOpen,
  setModalType,
  setCurrentProduct,
  setSearchText,
  resetModal,
  startEdit,
  startCreate,
} = productSlice.actions;

export default productSlice.reducer;
