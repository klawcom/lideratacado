# Integração InfinitePay

## Migração para serviço gratuito

Evidências coletadas em 08/12/2026:
- Banco pausado; última atividade registrada do backend em 27/11/2026.
- Cota Cloud do período (17/11 a 17/12): 70 créditos concedidos, 55,50 usados, 0,00 disponível para Cloud.
- Menor instância (pico): 0,0774 crédito/hora — cerca de 1,86/dia e 55,7/30 dias contínuos. Tráfego: 0,45 crédito/GB (4,91 GB em ~2 dias).
- Documentos: Lovable mantém backups diários do banco por cerca de 14 dias; projeto pausado não pode ser acessado nem exportado — é preciso acordá-lo primeiro. Backup pausado continua consumindo créditos de armazenamento.
- Mídias (~2,2 GB) não cabem em 1 GB de armazenamento gratuito; 10 GB do Cloudflare R2 comportam e não cobram tráfego.
- O repositório guarda `configuracoes` (WhatsApp 5566996444461, mínimo 10 peças, textos institucional/FAQ/trocas/privacidade, cor #C9A227) e as duas categorias de demonstração. Os 21 PIMA reais, as ~1.978 mídias, os preços 46/45/43/42, os pedidos e os cadastros existem só no banco pausado.

- [x] Verificar dependências da loja e disponibilidade da origem — Lovable Cloud continua pausado.
- [x] Caminho escolhido: catálogo fixo primeiro; recuperação do banco e painel depois.
- [x] Preparar instruções para o Antigravity — entregue em Files, incluindo mídias, destino, recuperação e validação.
- [x] Abrir versão provisória com os códigos PIMA e preços conhecidos, sem consultas ao banco — 22 testes e navegador em 390/1280 px passaram.
- [ ] Publicar versão provisória e verificar o domínio oficial.
- [ ] Recuperar fotos originais — aguarda ZIP da pasta _importacao do proprietário.
- [ ] Obter exportação do banco e cópia das mídias — exportação oficial exige a origem ativa; aguarda backup do proprietário ou recuperação do acesso.
- [ ] Definir e conectar contas de destino com cotas gratuitas compatíveis — aguarda acesso do proprietário; não prometer gratuidade fora das cotas.
- [ ] Transferir dados, mídias, login e integrações sem alterar preços, qualidade dos arquivos ou confirmação de pagamentos.
- [ ] Testar catálogo, painel, pedidos e pagamentos antes de mudar o domínio; não remover a origem antes da validação.

## Recuperação da loja — erro 1016

- [x] Identificar a causa: Lovable Cloud pausado, com falha nas consultas do catálogo.
- [ ] Reativar Lovable Cloud e verificar a página inicial — autorizado pelo proprietário; a reativação foi recusada por falta de créditos Cloud no workspace.
- [x] Corrigir e testar os erros de compilação encontrados nos registros da versão atual: build OK e 10 testes passaram.

- [x] Diagnosticar e corrigir a falha de geração do link do pedido existente, preservando a confirmação segura.
- [x] Aplicar as cores InfinitePay aos controles de pagamento e verificar celular/computador.

- [x] Auditar checkout, pedidos, clientes, políticas de acesso e integrações existentes.
- [x] Criar estrutura de cobranças e eventos, sem alterar pedidos existentes.
- [x] Implementar criação idempotente de pedidos e links de pagamento.
- [x] Implementar webhook e confirmação obrigatória via `payment_check`.
- [x] Adicionar opção Pix/cartão ao checkout e página de retorno.
- [x] Exibir status e transações no painel administrativo.
- [x] Testar regras, build e fluxo completo sem simular pagamento real.
- [x] Publicar a infraestrutura e solicitar as credenciais pelo formulário seguro.
- [x] Validar a chave e a comunicação real com a InfinitePay após o cadastro.
- [ ] Testar uma cobrança e um pagamento reais de ponta a ponta — a InfinitePay não oferece sandbox; depende de autorização do proprietário para transação real.
