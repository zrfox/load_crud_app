// turn a field value into the text shown in a table cell

import type { EntityKey } from "../../../shared/types/entitykey";
import type { Load } from "../../../shared/types/loads";

type LoadProduct = Load['products'][number];

function isLoadProduct(value: unknown): value is LoadProduct {
    return typeof value === 'object' && value !== null && 'productId' in value && 'quantity' in value;
}

export function formatCellValue(key: EntityKey, value: unknown): string {
    // a load's products: "product-1 × 800, product-2 × 200"
    if (key === 'products' && Array.isArray(value) && value.every(isLoadProduct)) {
        return value.map(p => `${p.productId} × ${p.quantity}`).join(', ');
    }
    // any other object or array: JSON, never "[object Object]"
    if (typeof value === 'object' && value !== null) return JSON.stringify(value);
    return String(value);
}
