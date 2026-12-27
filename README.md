# Agenda de barbearia

[![CI](https://github.com/DanielAlves230/agenda-barbearia/actions/workflows/ci.yml/badge.svg)](https://github.com/DanielAlves230/agenda-barbearia/actions/workflows/ci.yml)

Regras de uma agenda de barbearia em TypeScript: agendar, remarcar, cancelar e listar horários livres, sem deixar dois clientes no mesmo horário nem passar do fechamento.

Projeto da Semana 8 (Verificadores) da Especialização em IA da Programadores do Amanhã.

## Usar

Precisa do Node 22.18 ou mais novo.

```bash
npm ci
npm start
```

`npm start` mostra uma agenda de exemplo e os horários livres.

## Verificadores

| Comando | O que faz |
|---|---|
| `npm run lint` | ESLint, sem aceitar avisos |
| `npm run typecheck` | Confere os tipos com `tsc --noEmit` |
| `npm run build` | Compila `src/` para `dist/` |
| `npm test` | Roda os testes de `tests/` |
| `npm run verify` | Roda os quatro em sequência |

O [CI](.github/workflows/ci.yml) roda os quatro, mais o `npm audit`, em todo push na `main` e em todo pull request. A `main` só aceita mudanças por pull request com os cinco verdes.

## Estrutura

- `src/agenda.ts`: as regras
- `src/index.ts`: o exemplo do `npm start`
- `docs/cenarios.feature`: os cenários BDD
- `tests/cenarios.test.ts`: um teste por cenário
- `tests/agenda.test.ts`: os demais casos

## Revisão com agente

O agente [`revisor`](.agents/agents/revisor.md) lê uma PR e aponta o que o CI não vê, seguindo a skill [`revisao-agenda`](.agents/skills/revisao-agenda/SKILL.md). Ele não tem as ferramentas de editar arquivos.

```bash
npm run agents:sync
```

Depois, no Claude Code: `@agent-revisor revise a PR #<número>; leia o diff com gh pr diff <número>`.
