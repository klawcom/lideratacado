import type { Config, MidiaRow } from "./catalog.functions";
import { buildRecoveryMidias, RECOVERY_MEDIA_BASE_URL, RECOVERY_MEDIA_COUNTS } from "./recovery-media";

// Temporary, explicit switch: never silently replace live data on a network failure.
export const RECOVERY_MODE = true;
export const RECOVERY_WHATSAPP = "5566996444461";
export const RECOVERY_PRICES = [
  { quantidade_minima: 10, preco_peca: 46 },
  { quantidade_minima: 20, preco_peca: 45 },
  { quantidade_minima: 30, preco_peca: 43 },
  { quantidade_minima: 50, preco_peca: 42 },
];

export type RecoveryModel = {
  codigo: string;
  nome: string;
  imagemCapa: string;
  fotos: number;
  videos: number;
  midias: MidiaRow[];
};

export const RECOVERY_MODELS: RecoveryModel[] = Array.from({ length: 21 }, (_, i) => {
  const codigo = `PIMA-${String(i + 1).padStart(2, "0")}`;
  const counts = RECOVERY_MEDIA_COUNTS[codigo] ?? { fotos: 0, videos: 0 };
  return {
    codigo,
    nome: `Cotton Pima — ${codigo}`,
    imagemCapa: `${RECOVERY_MEDIA_BASE_URL}/products/${codigo}/01.webp`,
    fotos: counts.fotos,
    videos: counts.videos,
    midias: buildRecoveryMidias(codigo),
  };
});

export function findRecoveryModel(codigo?: string | null): RecoveryModel | undefined {
  if (!codigo) return undefined;
  const normalized = codigo.trim().toUpperCase();
  return RECOVERY_MODELS.find((m) => m.codigo === normalized);
}

export function recoverySiteData() {
  const config: Config = {
    id: 1, whatsapp: RECOVERY_WHATSAPP, pedido_minimo: 10,
    home_titulo: "Cotton Pima no atacado",
    home_subtitulo: "Monte sua seleção e consulte nossa equipe pelo WhatsApp.",
    cor_destaque: "#C9A227", email_contato: "", logo_url: null, menu_links: {},
    texto_sobre: "A Líder Atacado vende camisetas básicas e camisas polo lisas no atacado para lojistas e revendedores.",
    texto_como_comprar: "Selecione os modelos e tamanhos. Frete, disponibilidade e pagamento são confirmados pelo WhatsApp.",
    texto_faq: "Pedido mínimo de 10 peças no total. Cores sortidas, conforme disponibilidade do estoque. Não é possível escolher cores.",
    texto_privacidade: "Nesta versão, a seleção não é gravada pela loja. Os dados enviados pelo WhatsApp são usados para o atendimento.",
    texto_trocas: "Consulte nossa equipe pelo WhatsApp.", updated_at: "",
  };
  return {
    config, categorias: [], origin: "https://lideratacado.app",
    banners: { wide: null, mobile: null, items: [] },
    home_display: { exibir_banners: false, exibir_vitrine: false, selo_black_friday: false, selo_url: null, selo_produtos_ids: null },
  };
}
