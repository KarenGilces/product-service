import { Category } from "../../category/entities/category.entity";
export declare class Product {
    id: string;
    name: string;
    description?: string;
    isActive: boolean;
    price: number;
    stock: number;
    imageUrl?: string;
    category: Category;
}
