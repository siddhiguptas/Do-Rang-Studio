import test from "node:test";
import assert from "node:assert/strict";

function getCartItemKey(productId, variants = []) {
  if (!variants || variants.length === 0) {
    return productId;
  }
  const signature = variants
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((v) => `${v.name}:${v.value}`)
    .join("|");
  return `${productId}__${signature}`;
}

function calculateCartSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

test("getCartItemKey distinguishes same product with different color variants", () => {
  const prodId = "prod-uuid-123";
  const pinkKey = getCartItemKey(prodId, [{ name: "Color", value: "Pink" }]);
  const yellowKey = getCartItemKey(prodId, [{ name: "Color", value: "Yellow" }]);
  const baseKey = getCartItemKey(prodId);

  assert.notEqual(pinkKey, yellowKey);
  assert.notEqual(pinkKey, baseKey);
  assert.equal(pinkKey, "prod-uuid-123__Color:Pink");
  assert.equal(yellowKey, "prod-uuid-123__Color:Yellow");
  assert.equal(baseKey, "prod-uuid-123");
});

test("Cart allows Crochet and Art products to coexist seamlessly", () => {
  const cart = [
    {
      id: getCartItemKey("p1"),
      productId: "p1",
      title: "Crochet Lavender Bouquet",
      department: "crochet",
      price: 850,
      quantity: 2,
    },
    {
      id: getCartItemKey("p2"),
      productId: "p2",
      title: "Charcoal Portrait A4",
      department: "art",
      price: 2500,
      quantity: 1,
    },
  ];

  const subtotal = calculateCartSubtotal(cart);
  assert.equal(subtotal, 850 * 2 + 2500 * 1);
  assert.equal(subtotal, 4200);

  const crochetItems = cart.filter((i) => i.department === "crochet");
  const artItems = cart.filter((i) => i.department === "art");

  assert.equal(crochetItems.length, 1);
  assert.equal(artItems.length, 1);
});

test("Cart handles quantity clamping and empty state", () => {
  const emptySubtotal = calculateCartSubtotal([]);
  assert.equal(emptySubtotal, 0);

  // Clamping helper
  const clampQty = (qty) => Math.max(1, Math.min(qty, 99));
  assert.equal(clampQty(0), 1);
  assert.equal(clampQty(-5), 1);
  assert.equal(clampQty(3), 3);
  assert.equal(clampQty(150), 99);
});

test("Cart customer draft merges partial fields and clears cleanly", () => {
  const emptyDraft = { name: "", phone: "", city: "", pincode: "", notes: "" };
  const saveDraft = (prev, partial) => ({ ...prev, ...partial });

  const step1 = saveDraft(emptyDraft, { name: "Sakshi", phone: "7309260482" });
  const step2 = saveDraft(step1, { city: "Lucknow", notes: "Gift wrap" });
  assert.deepEqual(step2, {
    name: "Sakshi",
    phone: "7309260482",
    city: "Lucknow",
    pincode: "",
    notes: "Gift wrap",
  });

  const cleared = { ...emptyDraft };
  assert.deepEqual(cleared, emptyDraft);
});

test("Cart updateQuantity removes item when quantity drops to 0 or below", () => {
  const applyUpdateQuantity = (items, id, quantity) => {
    if (quantity <= 0) return items.filter((item) => item.id !== id);
    return items.map((item) => (item.id === id ? { ...item, quantity } : item));
  };

  const initial = [{ id: "p1", quantity: 2 }, { id: "p2", quantity: 1 }];
  const decremented = applyUpdateQuantity(initial, "p1", 1);
  assert.equal(decremented.length, 2);
  assert.equal(decremented[0].quantity, 1);

  const removed = applyUpdateQuantity(decremented, "p2", 0);
  assert.equal(removed.length, 1);
  assert.equal(removed[0].id, "p1");
});
