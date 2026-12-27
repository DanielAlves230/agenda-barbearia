# AGENTS.md

Agenda de barbearia em TypeScript: agendar, remarcar, cancelar e listar horários livres.

## Comandos

```bash
npm ci               # instala as dependências
npm start            # mostra uma agenda de exemplo
npm run verify       # lint, typecheck, build e testes, como no CI
npm run agents:sync  # copia .agents/ para .claude/, onde o Claude Code procura
```

## Regras

1. **As regras ficam em `src/agenda.ts`.** `src/index.ts` só monta o exemplo e imprime.
2. **As funções de `src/agenda.ts` são puras.** Recebem a agenda e devolvem uma nova. Não alteram a agenda recebida, não imprimem e não leem o relógio.
3. **Horário é número dentro do código:** minutos desde a meia-noite. O texto `HH:MM` só aparece na entrada (`paraMinutos`) e na saída (`paraHorario`).
4. **Um cenário, um teste.** Cada `Cenário:` de `docs/cenarios.feature` tem um teste com o mesmo nome em `tests/cenarios.test.ts`.
5. **Recusa é erro com motivo.** A função lança `Error` com uma mensagem que o cliente entenda, e o teste confere a mensagem.

## Glossário

| Termo | Significado |
|---|---|
| Agenda | Lista de agendamentos de um dia, em ordem de início |
| Agendamento | Cliente, início e duração |
| Expediente | Horário em que a barbearia abre e fecha |
| Horário livre | Início em que o serviço inteiro cabe, sem conflito |
| Conflito | Dois agendamentos que ocupam o mesmo minuto. Encostar não é conflito |
| Cancelar | Tirar um agendamento da agenda |
| Remarcar | Mudar o início de um agendamento, mantendo cliente e duração |

Evite sinônimos no código: não use reserva, booking, slot ou reagendar.

## Fluxo

A `main` só aceita pull request com o CI verde. Commits em português, no formato Conventional Commits. O agente `revisor` comenta a PR depois do CI, e quem decide o que aceitar é a pessoa.
