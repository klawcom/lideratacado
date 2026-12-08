import { describe, expect, it } from "vitest";
import { findRecoveryModel, RECOVERY_MODELS, RECOVERY_PRICES } from "./recovery-catalog";
import { RECOVERY_MEDIA_BASE_URL } from "./recovery-media";
import { calcularPedido } from "./pricing";
import { montarConsultaCatalogo } from "./whatsapp-message";

describe("catálogo provisório", () => {
  it("recupera somente os 21 códigos PIMA sem marcas de terceiros ou códigos antigos", () => {
    expect(RECOVERY_MODELS.map((m) => m.codigo)).toEqual(
      Array.from({ length: 21 }, (_, i) => `PIMA-${String(i + 1).padStart(2, "0")}`),
    );
    const serialized = JSON.stringify(RECOVERY_MODELS);
    expect(serialized).not.toMatch(/CP-0[1-4]/i);
    expect(serialized).not.toMatch(/\b(ARMN|LCST|BRBR|HGBSS|RLPH)\b/i);
  });

  it("carrega mídias reais hospedadas no R2 para todos os 21 modelos", () => {
    let totalFotos = 0;
    let totalVideos = 0;

    for (const model of RECOVERY_MODELS) {
      expect(model.imagemCapa).toBe(`${RECOVERY_MEDIA_BASE_URL}/products/${model.codigo}/01.webp`);
      expect(model.fotos).toBeGreaterThan(0);
      expect(model.videos).toBeGreaterThan(0);
      expect(model.midias).toHaveLength(model.fotos + model.videos);
      expect(model.midias[0]?.principal).toBe(true);
      expect(model.midias[0]?.url).toBe(model.imagemCapa);
      totalFotos += model.fotos;
      totalVideos += model.videos;
    }

    expect(totalFotos).toBe(1790);
    expect(totalVideos).toBe(189);
  });

  it("localiza modelo pelo código de forma segura", () => {
    expect(findRecoveryModel("pima-05")?.codigo).toBe("PIMA-05");
    expect(findRecoveryModel("PIMA-21")?.codigo).toBe("PIMA-21");
    expect(findRecoveryModel("CP-01")).toBeUndefined();
    expect(findRecoveryModel("")).toBeUndefined();
  });

  it.each([[10, 46], [20, 45], [30, 43], [50, 42]])("aplica a faixa de %i peças ao pedido inteiro", (q, preco) => {
    const r = calcularPedido([
      { produtoId: "PIMA-01", faixas: RECOVERY_PRICES, qtd: { p: q - 1 } },
      { produtoId: "PIMA-02", faixas: RECOVERY_PRICES, qtd: { m: 1 } },
    ]);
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
