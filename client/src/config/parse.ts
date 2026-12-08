// convert form values (all strings) into typed payloads for the services

import type { Driver } from "../../../shared/types/drivers";
import type { Load } from "../../../shared/types/loads";
import type { Product } from "../../../shared/types/products";
import type { Shipper } from "../../../shared/types/shippers";
import type { Truck } from "../../../shared/types/trucks";

export function parseDriverValues(values: Record<string, string>): Omit<Driver, 'id'> {
    return {
        fullName: values.fullName ?? '',
        status: values.status ?? '',
    };
}

export function parseLoadValues(values: Record<string, string>): Omit<Load, 'id'> {
    return {
        createdAt: values.createdAt ?? '',
        cargoDescription: values.cargoDescription ?? '',
        status: values.status ?? '',
        pickupDate: values.pickupDate || null,
        deliveryDate: values.deliveryDate || null,
        origin: values.origin ?? '',
        destination: values.destination ?? '',
        // products entered as JSON, e.g. [{"productId":"product-1","quantity":800}]
        products: JSON.parse(values.products || '[]'),
        driverId: values.driverId || null,
        rate: Number(values.rate ?? 0),
        shipperId: values.shipperId ?? '',
        truckId: values.truckId || null,
        weightLbs: Number(values.weightLbs ?? 0),
    };
}

export function parseProductValues(values: Record<string, string>): Omit<Product, 'id'> {
    return {
        productName: values.productName ?? '',
        type: values.type ?? '',
    };
}

export function parseShipperValues(values: Record<string, string>): Omit<Shipper, 'id'> {
    return {
        shipperName: values.shipperName ?? '',
    };
}

export function parseTruckValues(values: Record<string, string>): Omit<Truck, 'id'> {
    return {
        grossVehicleWeight: Number(values.grossVehicleWeight ?? 0),
        heightFt: Number(values.heightFt ?? 0),
        lengthFt: Number(values.lengthFt ?? 0),
        licensePlate: values.licensePlate ?? '',
        make: values.make ?? '',
        maxPayloadLbs: Number(values.maxPayloadLbs ?? 0),
        mileage: Number(values.mileage ?? 0),
        model: values.model ?? '',
        owner: values.owner ?? '',
        status: values.status ?? '',
        tareWeight: values.tareWeight ?? '',
        type: values.type ?? '',
        vin: values.vin ?? '',
        widthFt: Number(values.widthFt ?? 0),
        year: Number(values.year ?? 0),
    };
}
