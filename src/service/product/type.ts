export interface ProductType {
    id: string;
    name: string;
    image: string;
    price: number;
    stockStatus: boolean;
    stockCount: number;
    weight: number;
    createdAt?: string;
}
