export interface CategoryStat {
    id: number;
    nombre: string;
    productCount: number;
}

export interface Stats {
    totalProducts: number;
    totalCategories: number;
    totalUsers: number;
    totalValue: number;
    productsByCategory: CategoryStat[];
}
