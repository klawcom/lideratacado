import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RECOVERY_MODELS, RECOVERY_PRICES, RECOVERY_WHATSAPP } from "@/lib/recovery-catalog";
import { calcularPedido, TAMANHOS_PADRAO, type Qtd } from "@/lib/pricing";
import { brl } from "@/lib/format";
import { linkWhatsapp, montarConsultaCatalogo } from "@/lib/whatsapp-message";

export function RecoveryCatalog() {
  const [selecoes, setSelecoes] = useState<Record<string, Qtd>>({});
  const resumo = calcularPedido(RECOVERY_MODELS.map((m) => ({ produtoId: m.codigo, nome: m.nome, faixas: RECOVERY_PRICES, qtd: selecoes[m.codigo] ?? {} })));
  const selecionados = resumo.itens.filter((it) => it.pecas > 0);
  const consulta = linkWhatsapp(RECOVERY_WHATSAPP, montarConsultaCatalogo(selecionados, resumo.totalPecas, resumo.total));
  return (
    <div className="container-page py-8 pb-44">
      <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Líder Atacado · Catálogo provisório</p>
      <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">Cotton Pima no atacado</h1>
      <p className="mt-4 max-w-2xl text-base text-muted-foreground">Escolha modelos e tamanhos. O preço considera o total de peças da sua seleção, a partir de 10 peças.</p>
      <div className="mt-6 rounded-2xl border bg-card p-5 text-base">
        <p className="font-semibold">Fotos e vídeos em recuperação</p>
        <p className="mt-2 text-muted-foreground">Consulte as imagens e o estoque atual pelo WhatsApp antes de confirmar. Os códigos e preços abaixo foram recuperados das informações da loja; os nomes completos ainda estão em recuperação.</p>
        <p className="mt-2 text-muted-foreground">Nesta versão, não há pagamento online, pedidos salvos ou edição pelo painel. Frete e pagamento são combinados no atendimento.</p>
        <Button asChild variant="ink" className="mt-4 min-h-11"><a href={linkWhatsapp(RECOVERY_WHATSAPP, "Olá, gostaria de ver as fotos e consultar o catálogo da Líder Atacado.")} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a></Button>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {RECOVERY_PRICES.map((f) => <div key={f.quantidade_minima} className="rounded-xl border bg-card p-4"><p className="text-base text-muted-foreground">{f.quantidade_minima}+ peças</p><p className="mt-1 text-xl font-bold">{brl(f.preco_peca)}<span className="block text-base font-normal text-muted-foreground">por peça</span></p></div>)}
      </div>
      <p className="mt-6 text-base text-muted-foreground">Cores sortidas, conforme disponibilidade do estoque. Não é possível escolher cores.</p>
      <h2 className="mt-8 text-2xl font-bold">21 modelos Cotton Pima</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {RECOVERY_MODELS.map((m) => <article key={m.codigo} className="rounded-2xl border bg-card p-5">
          <h3 className="text-xl font-bold">{m.codigo}</h3>
          <p className="mt-1 text-base text-muted-foreground">Cotton Pima · fotos pelo WhatsApp</p>
          <div className="mt-4 grid grid-cols-4 gap-2">{TAMANHOS_PADRAO.map((t) => <label key={t.key} className="text-center text-base font-semibold">{t.label}<input aria-label={`${m.codigo} tamanho ${t.label}`} type="number" inputMode="numeric" min="0" max="1000" value={selecoes[m.codigo]?.[t.key] ?? 0} onChange={(e) => { const value = Math.max(0, Math.min(1000, Math.floor(Number(e.target.value) || 0))); setSelecoes((prev) => ({ ...prev, [m.codigo]: { ...prev[m.codigo], [t.key]: value } })); }} className="mt-2 min-h-11 w-full min-w-0 rounded-lg border bg-background px-2 text-center text-base text-foreground" /></label>)}</div>
        </article>)}
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="container-page flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-base font-bold" aria-live="polite">{resumo.totalPecas} peças · {brl(resumo.total)}</p><p className="text-base text-muted-foreground">{resumo.faltamMinimo > 0 ? `Faltam ${resumo.faltamMinimo} peças para o mínimo.` : "Frete e estoque a confirmar. Seleção não salva."}</p></div>
          {resumo.podeFinalizar ? <Button asChild variant="ink" className="min-h-11"><a href={consulta} target="_blank" rel="noopener noreferrer">Consultar seleção no WhatsApp</a></Button> : <Button disabled variant="ink" className="min-h-11">Selecione pelo menos 10 peças</Button>}
        </div>
      </div>
    </div>
  );
}