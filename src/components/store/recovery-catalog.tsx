import { useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Images, MessageCircle, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MediaGallery } from "@/components/store/media-gallery";
import {
  findRecoveryModel,
  RECOVERY_MODELS,
  RECOVERY_PRICES,
  RECOVERY_WHATSAPP,
  type RecoveryModel,
} from "@/lib/recovery-catalog";
import { calcularPedido, TAMANHOS_PADRAO, type Qtd } from "@/lib/pricing";
import { brl } from "@/lib/format";
import { linkWhatsapp, montarConsultaCatalogo } from "@/lib/whatsapp-message";
import { cn } from "@/lib/utils";

function GradeTamanhos({
  modelo,
  qtd,
  onAlterar,
}: {
  modelo: RecoveryModel;
  qtd: Qtd | undefined;
  onAlterar: (tamanhoKey: string, value: number) => void;
}) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {TAMANHOS_PADRAO.map((t) => (
        <label key={t.key} className="text-center text-base font-semibold">
          {t.label}
          <input
            name={`${modelo.codigo}-${t.key}`}
            aria-label={`${modelo.codigo} tamanho ${t.label}`}
            type="number"
            inputMode="numeric"
            autoComplete="off"
            min="0"
            max="1000"
            value={qtd?.[t.key] ?? 0}
            onChange={(e) => {
              const value = Math.max(0, Math.min(1000, Math.floor(Number(e.target.value) || 0)));
              onAlterar(t.key, value);
            }}
            className="mt-2 min-h-11 w-full min-w-0 rounded-lg border bg-background px-2 text-center text-base text-foreground"
          />
        </label>
      ))}
    </div>
  );
}

export function RecoveryCatalog({
  modeloCodigo,
  onSelecionarModelo,
}: {
  modeloCodigo?: string | undefined;
  onSelecionarModelo?: (codigo?: string) => void;
}) {
  const [selecoes, setSelecoes] = useState<Record<string, Qtd>>({});
  const [modeloLocal, setModeloLocal] = useState<string | undefined>(undefined);

  const codigoAtivo = onSelecionarModelo ? modeloCodigo : modeloLocal;
  const modeloAtivo = findRecoveryModel(codigoAtivo);

  const resumo = calcularPedido(
    RECOVERY_MODELS.map((m) => ({
      produtoId: m.codigo,
      nome: m.nome,
      faixas: RECOVERY_PRICES,
      qtd: selecoes[m.codigo] ?? {},
    })),
  );
  const selecionados = resumo.itens.filter((it) => it.pecas > 0);
  const consulta = linkWhatsapp(RECOVERY_WHATSAPP, montarConsultaCatalogo(selecionados, resumo.totalPecas, resumo.total));

  function alterarQuantidade(codigo: string, tamanhoKey: string, value: number) {
    setSelecoes((prev) => ({
      ...prev,
      [codigo]: { ...prev[codigo], [tamanhoKey]: value },
    }));
  }

  function abrirModelo(codigo?: string) {
    if (onSelecionarModelo) {
      onSelecionarModelo(codigo);
    } else {
      setModeloLocal(codigo);
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const pecasPorModelo = Object.fromEntries(
    resumo.itens.map((it) => [it.produtoId, it.pecas]),
  ) as Record<string, number>;

  const idxAtivo = modeloAtivo ? RECOVERY_MODELS.findIndex((m) => m.codigo === modeloAtivo.codigo) : -1;
  const modeloAnterior = idxAtivo > 0 ? RECOVERY_MODELS[idxAtivo - 1] : undefined;
  const modeloProximo = idxAtivo >= 0 && idxAtivo < RECOVERY_MODELS.length - 1 ? RECOVERY_MODELS[idxAtivo + 1] : undefined;

  return (
    <div className="container-page py-6 sm:py-8 pb-44">
      {modeloAtivo ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => abrirModelo(undefined)}
              className="min-h-11 text-base font-semibold"
            >
              <ArrowLeft className="mr-1.5 size-4" />
              Todos os 21 modelos
            </Button>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={!modeloAnterior}
                onClick={() => modeloAnterior && abrirModelo(modeloAnterior.codigo)}
                className="min-h-11 text-base font-semibold"
              >
                <ChevronLeft className="mr-1 size-4" />
                {modeloAnterior ? modeloAnterior.codigo : "Anterior"}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={!modeloProximo}
                onClick={() => modeloProximo && abrirModelo(modeloProximo.codigo)}
                className="min-h-11 text-base font-semibold"
              >
                {modeloProximo ? modeloProximo.codigo : "Próximo"}
                <ChevronRight className="ml-1 size-4" />
              </Button>
            </div>
          </div>

          <nav aria-label="Trocar de modelo" className="min-w-0 max-w-full overflow-x-auto pb-1">
            <div className="flex w-max gap-2">
              {RECOVERY_MODELS.map((m) => {
                const ativo = m.codigo === modeloAtivo.codigo;
                const qtdModelo = pecasPorModelo[m.codigo] ?? 0;
                return (
                  <button
                    key={m.codigo}
                    type="button"
                    onClick={() => abrirModelo(m.codigo)}
                    aria-current={ativo ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border px-3.5 text-base font-semibold transition",
                      ativo
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:bg-muted",
                    )}
                  >
                    <span>{m.codigo}</span>
                    {qtdModelo > 0 && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-sm font-bold",
                          ativo ? "bg-primary-foreground/20 text-primary-foreground" : "bg-primary/15 text-primary",
                        )}
                      >
                        {qtdModelo}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-7">
              <MediaGallery
                key={modeloAtivo.codigo}
                midias={modeloAtivo.midias}
                nome={modeloAtivo.nome}
              />
            </div>

            <div className="min-w-0 space-y-5 rounded-2xl border bg-card p-5 sm:p-6 lg:col-span-5">
              <div>
                <p className="text-base font-bold uppercase tracking-wider text-muted-foreground">
                  Líder Atacado · Catálogo provisório
                </p>
                <h1 className="mt-2 text-3xl font-extrabold">{modeloAtivo.codigo}</h1>
                <p className="mt-1 text-base text-muted-foreground">
                  Cotton Pima · {modeloAtivo.fotos} fotos e {modeloAtivo.videos} vídeos reais
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {RECOVERY_PRICES.map((f) => {
                  const faixaAtiva = resumo.totalPecas >= 10 && resumo.faixa === f.quantidade_minima;
                  return (
                    <div
                      key={f.quantidade_minima}
                      className={cn(
                        "rounded-xl border p-3.5",
                        faixaAtiva ? "border-primary bg-primary/10" : "bg-background",
                      )}
                    >
                      <p className="text-base text-muted-foreground">{f.quantidade_minima}+ peças</p>
                      <p className="mt-1 text-xl font-bold">{brl(f.preco_peca)}</p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-3 rounded-xl border bg-background p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-base font-bold">Escolha os tamanhos ({modeloAtivo.codigo})</p>
                  <p className="text-base text-muted-foreground">
                    {pecasPorModelo[modeloAtivo.codigo] ?? 0} peças neste modelo
                  </p>
                </div>
                <GradeTamanhos
                  modelo={modeloAtivo}
                  qtd={selecoes[modeloAtivo.codigo]}
                  onAlterar={(k, v) => alterarQuantidade(modeloAtivo.codigo, k, v)}
                />
                <p className="text-base text-muted-foreground">
                  Você pode somar peças de vários modelos PIMA para atingir a partir de 10 peças.
                </p>
              </div>

              <div className="space-y-2 text-base text-muted-foreground">
                <p>Cores sortidas, conforme disponibilidade do estoque. Não é possível escolher cores.</p>
                <p>Frete, disponibilidade em estoque e pagamento são confirmados no WhatsApp.</p>
              </div>

              <Button asChild variant="outline" className="min-h-11 w-full text-base font-semibold">
                <a
                  href={linkWhatsapp(
                    RECOVERY_WHATSAPP,
                    `Olá, gostaria de consultar a disponibilidade e fotos do modelo ${modeloAtivo.codigo} da Líder Atacado.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-1.5 size-4" />
                  Tirar dúvida sobre {modeloAtivo.codigo}
                </a>
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <p className="text-base font-bold uppercase tracking-widest text-muted-foreground">
            Líder Atacado · Catálogo provisório
          </p>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">Cotton Pima no atacado</h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Escolha modelos e tamanhos. O preço considera o total de peças da sua seleção, a partir de 10 peças.
          </p>
          <div className="mt-6 rounded-2xl border bg-card p-5 text-base">
            <p className="font-semibold">Fotos e vídeos disponíveis para consulta</p>
            <p className="mt-2 text-muted-foreground">
              Toque em qualquer modelo abaixo para ver todas as fotos e vídeos reais das peças. Nesta versão provisória, o estoque atual, frete e pagamento são confirmados no atendimento pelo WhatsApp.
            </p>
            <Button asChild variant="ink" className="mt-4 min-h-11 text-base">
              <a
                href={linkWhatsapp(
                  RECOVERY_WHATSAPP,
                  "Olá, gostaria de consultar a disponibilidade do catálogo Cotton Pima da Líder Atacado.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
              </a>
            </Button>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {RECOVERY_PRICES.map((f) => (
              <div key={f.quantidade_minima} className="rounded-xl border bg-card p-4">
                <p className="text-base text-muted-foreground">{f.quantidade_minima}+ peças</p>
                <p className="mt-1 text-xl font-bold">
                  {brl(f.preco_peca)}
                  <span className="block text-base font-normal text-muted-foreground">por peça</span>
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-base text-muted-foreground">
            Cores sortidas, conforme disponibilidade do estoque. Não é possível escolher cores.
          </p>
          <h2 className="mt-8 text-2xl font-bold">21 modelos Cotton Pima</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RECOVERY_MODELS.map((m, idx) => {
              const qtdModelo = pecasPorModelo[m.codigo] ?? 0;
              return (
                <article key={m.codigo} className="flex flex-col overflow-hidden rounded-2xl border bg-card">
                  <button
                    type="button"
                    onClick={() => abrirModelo(m.codigo)}
                    aria-label={`Ver fotos e vídeos de ${m.codigo}`}
                    className="group relative aspect-[4/5] w-full overflow-hidden bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <img
                      src={m.imagemCapa}
                      alt={`${m.nome} — foto principal`}
                      width={800}
                      height={1000}
                      loading={idx < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-background/90 px-3 py-1 text-base font-semibold text-foreground shadow-sm backdrop-blur-xs">
                      <Images className="size-4" />
                      {m.fotos}
                      <Video className="ml-1 size-4" />
                      {m.videos}
                    </span>
                    {qtdModelo > 0 && (
                      <span className="absolute top-3 right-3 rounded-full bg-primary px-3 py-1 text-base font-bold text-primary-foreground shadow-sm">
                        {qtdModelo} {qtdModelo === 1 ? "peça" : "peças"}
                      </span>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold">{m.codigo}</h3>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => abrirModelo(m.codigo)}
                          className="min-h-11 text-base font-semibold"
                        >
                          Ver fotos e vídeo
                        </Button>
                      </div>
                      <p className="mt-1 text-base text-muted-foreground">
                        Cotton Pima · {m.fotos} fotos · {m.videos} vídeos
                      </p>
                    </div>

                    <div className="mt-4">
                      <GradeTamanhos
                        modelo={m}
                        qtd={selecoes[m.codigo]}
                        onAlterar={(k, v) => alterarQuantidade(m.codigo, k, v)}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="container-page flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-bold" aria-live="polite">
              {resumo.totalPecas} peças · {brl(resumo.total)}
            </p>
            <p className="text-base text-muted-foreground">
              {resumo.faltamMinimo > 0
                ? `Faltam ${resumo.faltamMinimo} peças para o mínimo.`
                : "Frete e estoque a confirmar. Seleção não salva."}
            </p>
          </div>
          {resumo.podeFinalizar ? (
            <Button asChild variant="ink" className="min-h-11 text-base">
              <a href={consulta} target="_blank" rel="noopener noreferrer">
                Consultar seleção no WhatsApp
              </a>
            </Button>
          ) : (
            <Button disabled variant="ink" className="min-h-11 text-base">
              Selecione pelo menos 10 peças
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
