import { test } from "node:test";
import assert from "node:assert/strict";
import { whatsappUrl } from "./whatsapp.ts";

test("strips formatting from the number and encodes the message", () => {
  assert.equal(
    whatsappUrl("+60 12-345 6789", "Hello Lumora Dental, hi"),
    "https://wa.me/60123456789?text=Hello%20Lumora%20Dental%2C%20hi",
  );
});

test("placeholder number falls back to the contact picker", () => {
  assert.equal(whatsappUrl("[WHATSAPP_NUMBER]", "Hi"), "https://wa.me/?text=Hi");
});
