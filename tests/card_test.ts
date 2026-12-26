import { assertEquals, assertThrows } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { validateCard, createCard } from "../src/card.ts";

Deno.test("card.createCard gera um card com uuid e datas", () => {
  const c = createCard("Qual a capital da França?", "Paris");
  assertEquals(c.front, "Qual a capital da França?");
  assertEquals(c.back, "Paris");
  assertEquals(typeof c.id, "string");
  assertEquals(typeof c.createdAt, "string");
});

Deno.test("card.validateCard rejeita front vazio", () => {
  assertThrows(() => validateCard("", "resposta"), Error, "obrigatório");
});

Deno.test("card.validateCard rejeita back vazio", () => {
  assertThrows(() => validateCard("pergunta", ""), Error, "obrigatório");
});

Deno.test("card.validateCard aceita cards válidos", () => {
  validateCard("Pergunta", "Resposta");
});
