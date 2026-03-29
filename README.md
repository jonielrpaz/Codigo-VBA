# Aplicação Web de Curto-Circuito em Baixa Tensão

Aplicação full stack para estudos de curto-circuito BT com método das impedâncias cumulativas, persistência de projetos, trechos, importação Excel e relatório HTML.

## Stack
- Frontend: React + TypeScript + Vite + Tailwind + React Hook Form + Zod + Recharts + Zustand
- Backend: Node.js + TypeScript + Express modular + Prisma + JWT
- Banco: PostgreSQL (principal) / SQLite (local opcional)

## Funcionalidades implementadas
- Autenticação JWT (registro/login)
- CRUD de projetos (com configuração de cálculo inicial)
- CRUD de trechos por projeto
- Cálculo por impedâncias cumulativas (Ik3, Ik1, kappa, Ip, I²t e verificações)
- Visualização de resultados com tabela e gráfico
- Relatório técnico HTML
- Importação Excel com preview (SheetJS/xlsx)

## Como rodar
```bash
cp .env.example .env
npm install
docker compose up -d db
cd apps/backend
export DB_PROVIDER=postgresql
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
cd /workspace/Codigo-VBA
npm run dev
```

Acesse:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001/api/health

## Fluxo de uso (MVP)
1. Acesse `/login` e registre um usuário.
2. Crie um projeto em `/projects`.
3. Adicione trechos padrão no projeto.
4. Veja cálculos e conformidade em `/results`.
5. Gere o relatório em `/report`.
6. Teste importação em `/import`.

## Testes
- Backend cálculo:
```bash
npm run -w @sc/backend test
```
