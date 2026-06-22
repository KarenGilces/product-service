import { Product } from "../../product/entities/product.entity";
export declare class Category {
    id: string;
    name: string;
    description?: string;
    isActive: boolean;
    products: Product[];
}
