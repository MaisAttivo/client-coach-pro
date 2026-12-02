import { describe, expect, it } from "vitest";
import { resumo } from "./casa-despesas";

const d = (valor: number, pago_por: string, para_quem = "ambos", tipo = "despesa") => ({ valor, pago_por, para_quem, tipo });

describe("casa despesas", () => {
  it("compra a dois paga por mim: ela deve metade", () => expect(resumo([d(100, "eu")]).saldo).toBe(50));
  it("compra a dois paga por ela: eu devo metade", () => expect(resumo([d(80, "ela")]).saldo).toBe(-40));
  it("dinheiro conjunto não gera dívida", () => expect(resumo([d(500, "conjunto")]).saldo).toBe(0));
  it("paguei algo só dela: deve tudo", () => expect(resumo([d(30, "eu", "ela")]).saldo).toBe(30));
  it("acerto dela para mim abate a dívida", () => expect(resumo([d(100, "eu"), d(50, "ela", "ambos", "acerto")]).saldo).toBe(0));
});
