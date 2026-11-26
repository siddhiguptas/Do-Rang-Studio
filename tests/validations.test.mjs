import test from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";

const productAvailabilitySchema = z.enum([
  "ready_to_ship",
  "made_to_order",
  "one_of_a_kind",
  "commission_only",
  "sold_out",
]);

const productSchema = z.object({
  name: z.string().min(3).max(120),
  description: z.string().min(10),
  price: z.coerce.number().min(0),
  department: z.enum(["crochet", "pipecleaner", "art", "other"]),
  availability: productAvailabilitySchema.default("made_to_order"),
});

const commissionFormSchema = z.object({
  customer_name: z.string().min(2),
  customer_phone: z.string().min(10),
  department: z.enum(["crochet", "pipecleaner", "art", "other"]),
  description: z.string().min(10),
});

const enquirySchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  message: z.string().min(10),
});

test("productSchema passes valid products and catches invalid prices", () => {
  const valid = productSchema.safeParse({
    name: "Sunflowers in Vase",
    description: "Handcrafted with premium milk cotton yarn in our studio.",
    price: 1250,
    department: "crochet",
    availability: "made_to_order",
  });
  assert.equal(valid.success, true);

  const invalidPrice = productSchema.safeParse({
    name: "Sunflowers in Vase",
    description: "Handcrafted with premium milk cotton yarn.",
    price: -100,
    department: "crochet",
  });
  assert.equal(invalidPrice.success, false);

  const invalidName = productSchema.safeParse({
    name: "A",
    description: "Too short name.",
    price: 500,
    department: "crochet",
  });
  assert.equal(invalidName.success, false);
});

test("commissionFormSchema validates customer inputs and rejects short phone numbers", () => {
  const valid = commissionFormSchema.safeParse({
    customer_name: "Radhika Sen",
    customer_phone: "9876543210",
    department: "art",
    description: "Detailed A3 portrait of my mother from vintage photograph.",
  });
  assert.equal(valid.success, true);

  const shortPhone = commissionFormSchema.safeParse({
    customer_name: "Radhika Sen",
    customer_phone: "12345",
    department: "art",
    description: "Detailed portrait request.",
  });
  assert.equal(shortPhone.success, false);

  const shortDesc = commissionFormSchema.safeParse({
    customer_name: "Radhika Sen",
    customer_phone: "9876543210",
    department: "art",
    description: "Hi",
  });
  assert.equal(shortDesc.success, false);
});

test("enquirySchema validates general contact requests", () => {
  const valid = enquirySchema.safeParse({
    name: "Deepak Verma",
    phone: "9812345678",
    message: "Do you ship your bouquets safely to Bangalore?",
  });
  assert.equal(valid.success, true);

  const emptyMsg = enquirySchema.safeParse({
    name: "Deepak Verma",
    phone: "9812345678",
    message: "",
  });
  assert.equal(emptyMsg.success, false);
});
