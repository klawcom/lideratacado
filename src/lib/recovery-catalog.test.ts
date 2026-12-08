import { describe, expect, it } from "vitest";
import { RECOVERY_MODELS, RECOVERY_PRICES } from "./recovery-catalog";
import { calcularPedido } from "./pricing";
import { montarConsultaCatalogo } from "./whatsapp-message";

describe("catálogo provisório", () => {
  it("recupera somente os 21 códigos PIMA", () => {
    expect(RECOVERY_MODELS.map((m) => m.codigo)).toEqual(Array.from({ length: 21 }, (_, i) => `PIMA-${String(i + 1).padStart(2, "0")}`));
  });
  it.each([[10, 46], [20, 45], [30, 43], [50, 42]])("aplica a faixa de %i peças ao pedido inteiro", (q, preco) => {
    const r = calcularPedido([{ produtoId: "PIMA-01", faixas: RECOVERY_PRICES, qtd: { p: q - 1 } }, { produtoId: "PIMA-02", faixas: RECOVERY_PRICES, qtd: { m: 1 } }]);
    expect(r.itens.map((i) => i.preco)).toEqual([preco, preco]);
    expect(r.total).toBe(q * preco);
  });
  it("não permite finalizar abaixo de 10 peças", () => {
    expect(calcularPedido([{ produtoId: "PIMA-01", faixas: RECOVERY_PRICES, qtd: { p: 9 } }]).podeFinalizar).toBe(false);
  });
  it("envia consulta sem afirmar registro de pedido ou pagamento", () => {
    const msg = montarConsultaCatalogo([{ nome: "PIMA-01", qtd: { p: 10 }, pecas: 10, preco: 46, valor: 460 }], 10, 460);
    expect(msg).toContain("P 10");
    expect(msg).toContain("460,00 (sem frete)");
    expect(msg).toContain("ainda não é um pedido confirmado");
    expect(msg).not.toContain("NOVO PEDIDO #");
  });
});