
import { test } from "node:test";
import assert from "node:assert/strict";

import {
    EGG_SKU,
    checkoutBody,
    validateItemQuantity
} from "../utils/checkout-validation";

test("Telur menerima maksimal 3 angka desimal", () => {
    assert.equal(validateItemQuantity(EGG_SKU, 1.234), null);
});

test("Telur menolak lebih dari 3 angka desimal", () => {
    assert.equal(
        validateItemQuantity(EGG_SKU, 1.2345),
        "Berat telur maksimal 3 angka desimal"
    );
});

test("Produk PCS menerima bilangan bulat", () => {
    assert.equal(validateItemQuantity("SKU001", 5), null);
});

test("Produk PCS menolak bilangan desimal", () => {
    assert.equal(
        validateItemQuantity("SKU001", 2.5),
        "Jumlah produk PCS harus bilangan bulat"
    );
});

test("Checkout menolak quantity nol", () => {
    assert.equal(
        checkoutBody.safeParse({
            items: [{ sku: "SKU001", qty: 0 }]
        }).success,
        false
    );
});

test("Checkout menerima data valid", () => {
    assert.equal(
        checkoutBody.safeParse({
            items: [{ sku: "SKU001", qty: 5 }]
        }).success,
        true
    );
});
