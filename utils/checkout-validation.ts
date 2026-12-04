
import { z } from "zod";

export const EGG_SKU = "0000000163096";

export const checkoutBody = z.object({
    items: z.array(
        z.object({
            sku: z.string().min(1).max(32),
            qty: z.number().positive().max(999),
        })
    ).min(1).max(200),
});

export function validateItemQuantity(
    sku: string,
    qty: number
): string | null {
    if (sku === EGG_SKU) {
        if (Math.round(qty * 1000) !== qty * 1000) {
            return "Berat telur maksimal 3 angka desimal";
        }
    } else if (!Number.isInteger(qty)) {
        return "Jumlah produk PCS harus bilangan bulat";
    }

    return null;
}
