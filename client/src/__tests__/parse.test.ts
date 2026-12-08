import { describe, it, expect } from 'vitest';
import { parseLoadValues, parseTruckValues } from '../config/parse';

describe('parse form values', () => {
    it('parses load form values into a typed payload', () => {
        const parsed = parseLoadValues({
            status: 'pending',
            origin: 'Gilroy, CA',
            destination: 'Dallas, TX',
            rate: '4200',
            weightLbs: '38000',
            shipperId: 'shipper-1',
            driverId: '',
            truckId: '',
            pickupDate: '2026-01-01',
            products: '[{"productId":"product-1","quantity":800}]',
        });
        expect(parsed.rate).toBe(4200);
        expect(parsed.weightLbs).toBe(38000);
        expect(parsed.driverId).toBeNull();
        expect(parsed.truckId).toBeNull();
        expect(parsed.deliveryDate).toBeNull();
        expect(parsed.products).toEqual([{ productId: 'product-1', quantity: 800 }]);
    });

    it('parses numeric truck fields', () => {
        const parsed = parseTruckValues({ year: '2019', mileage: '312000', tareWeight: '35000' });
        expect(parsed.year).toBe(2019);
        expect(parsed.mileage).toBe(312000);
        expect(parsed.tareWeight).toBe('35000'); // tareWeight is typed as string
    });
});
