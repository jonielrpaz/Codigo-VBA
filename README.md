# Aplicação Web de Curto-Circuito em Baixa Tensão

Base full stack para análise de curto-circuito BT com foco em engenharia elétrica, pronta para evolução incremental conforme milestones.

## Stack

- **Frontend:** React, TypeScript, Vite, Tailwind, React Router, React Hook Form, Zod, Recharts, Zustand
- **Backend:** Node.js, TypeScript, Express modular, Prisma ORM, JWT
- **Banco:** PostgreSQL (principal) e SQLite (local opcional)
- **Infra:** Docker + docker-compose
- **Testes:** Vitest (backend e frontend)

## Estrutura

```txt
apps/
  backend/
    prisma/
      schema.prisma
      seed.ts
    src/
      modules/
        auth/
        projects/
        technical-base/
        calculations/
        imports/
  frontend/
    src/
      components/layout/
      features/
      routes/
```

## Como rodar localmente

1. Copie variáveis:

```bash
cp .env.example .env
```

2. Instale dependências:

```bash
npm install
```

3. Suba PostgreSQL:

```bash
docker compose up -d db
```

4. Configure Prisma:

```bash
cd apps/backend
export DB_PROVIDER=postgresql
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

5. Rode aplicação:

```bash
cd /workspace/Codigo-VBA
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3001/api/health`

## Entidades do domínio modeladas

- User
- Project
- ProjectVersion
- Segment
- CalculationSettings
- ConductorMaterial
- InsulationType
- ImpedanceReference
- ProtectiveDevice
- FuseDevice
- NormativeCriteria
- UtilityCriteria
- Report

## Status atual

- ✅ Fundação do projeto (Milestone 1)
- ✅ Modelagem inicial de domínio + seed (Milestone 2 - base)
- ✅ Base do motor de cálculo desacoplado com teste (Milestone 4 - base)
- ✅ Módulo inicial de importação Excel (Milestone 7 - base)
- ⏳ Próximos passos: CRUD completo, telas avançadas, relatório PDF completo, integração total frontend/backend.
