# Integração InfinitePay

## Migração para serviço gratuito

- [x] Verificar dependências da loja e disponibilidade da origem — Lovable Cloud continua pausado.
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
