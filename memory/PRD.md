# VoyageViagens — PRD

## Original Problem Statement
Criar aplicação para a agência de viagens VoyageViagens semelhante à Viagens Abreu. Agência híbrida multicanal para famílias, casais, jovens, emigrantes, empresas, grupos organizados, com pacotes próprios, atendimento consultivo, apoio a vistos/seguros/roteiros, receitas via comissão+margens+taxas. Frase de apresentação: "A VoyageViagens é uma empresa de viagens moderna e orientada para o cliente, que transforma reservas em experiências completas, com confiança, suporte e identidade própria."

## User Choices (Feb 2026)
- Âmbito: Plataforma com reservas + pagamento online + site institucional com orçamentos
- Conteúdo: Dados mock realistas (12 pacotes reais)
- IA: Chatbot consultor GPT-5.2 via Emergent LLM Key
- Auth: Google Login (Emergent) + JWT email/password coexistindo
- Visual: Azul e branco estilo Booking.com

## Architecture
- Backend: FastAPI + MongoDB (motor, async). Todas as rotas sob `/api`.
- Frontend: React 19 + React Router v7 + Tailwind + Shadcn UI + Sonner toasts. Fonts: Outfit (headings), Manrope (body).
- Integrations:
  - Emergent LLM Key → GPT-5.2 (chatbot)
  - Stripe (test mode, EUR) → pagamento de reservas
  - Emergent Google OAuth (session_id fragment) + JWT local (bcrypt)

## Implemented (Feb 17, 2026)
- ✅ Home institucional (hero com imagem + search bar overlapping, badges de confiança, grelha de categorias, pacotes em destaque, secções de empresas/grupos, testemunhos, CTA orçamento)
- ✅ Catálogo `/pacotes` com filtros por categoria, destino, preço, duração
- ✅ Detalhe de pacote `/pacotes/:id` com galeria, itinerário dia-a-dia, incluído/não incluído, sidebar de reserva
- ✅ Fluxo de reserva `/reservar/:id` + checkout Stripe + páginas sucesso/cancelado com polling de status
- ✅ Formulário de orçamento `/orcamento` com seleção de segmento
- ✅ Páginas Empresas `/empresas`, Grupos `/grupos`, Serviços `/servicos`
- ✅ Autenticação dupla: JWT local (/login, /registo) e Google (Emergent) com AuthCallback por fragment session_id
- ✅ Área de cliente `/minha-conta` com listagem de reservas do utilizador
- ✅ Chatbot flutuante (GPT-5.2) em todas as páginas com system prompt VoyageViagens
- ✅ Header glass sticky + Footer rico (contactos, WhatsApp, redes sociais, RNAVT)
- ✅ Seed de 12 pacotes (Paris, Dubai, Maldivas, Roma, NY, Tailândia, Santorini, Cruzeiro Mediterrâneo, Bali, Brasil, Fátima&Santiago, Madrid corporativo)
- ✅ Data-testids em todos os elementos interactivos

## APIs (/api)
- `/` root, `/auth/register|login|logout|me`, `/auth/google/session`
- `/packages`, `/packages/{id}`
- `/quotes`
- `/bookings`, `/bookings/me`, `/bookings/{id}`
- `/payments/checkout`, `/payments/status/{sid}`, `/webhook/stripe`
- `/chat`

## Testing
- Backend: 23/23 testes passam (pytest via testing agent). Cobertura: root, packages, quotes, auth, bookings, payments, chat, CORS.

## Prioritized Backlog
### P1
- Confirmação por e-mail (Resend) para reservas e pedidos de orçamento
- Admin dashboard para gerir pacotes, pedidos e reservas
- Páginas /blog (inspiração de destinos) + SEO (sitemap/meta)
- Upload de avatar/logotipo e personalização de perfil
- Histórico de chat persistente no perfil do cliente

### P2
- Multi-moeda (EUR/USD/BRL) e multi-idioma (EN/FR)
- Programa de fidelização (pontos, níveis)
- Comparador de pacotes lado-a-lado
- Notificações WhatsApp via Twilio para atualizações de reserva
- Integração real com GDS / Sabre / Amadeus

### P3
- App mobile (React Native / Expo)
- Integração com Google Analytics 4 + Meta Pixel
- Sistema de reviews verificados
