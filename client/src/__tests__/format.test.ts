import { describe, expect, it } from 'vitest';
import { formatCellValue } from '../config/format';

describe('formatCellValue', () => {
    it('lists a load\'s products as id × quantity', () => {
        expect(formatCellValue('products', [
            { productId: 'product-1', quantity: 800 },
            { productId: 'product-3', quantity: 25 },
        ])).toBe('product-1 × 800, product-3 × 25');
    });

    it('shows no products as an empty cell', () => {
        expect(formatCellValue('products', [])).toBe('');
    });

    it('falls back to JSON for other objects, never [object Object]', () => {
        expect(formatCellValue('products', [{ unexpected: true }])).toBe('[{"unexpected":true}]');
        expect(formatCellValue('status', { a: 1 })).toBe('{"a":1}');
    });

    it('leaves plain values as they were', () => {
        expect(formatCellValue('rate', 4200)).toBe('4200');
        expect(formatCellValue('status', 'pending')).toBe('pending');
        expect(formatCellValue('driverId', null)).toBe('null');
    });
});
