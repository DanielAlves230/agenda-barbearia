---
name: revisao-agenda
description: Critérios e formato para revisar mudanças na agenda de barbearia - regras de horário nas bordas, funções puras em src/agenda.ts, teste que confere o cenário e termos do glossário. Use ao revisar uma PR ou um diff deste repositório.
---

# Revisão da agenda

## O que olhar

### 1. Regra de horário nas bordas

Refaça a conta com números, não confie no nome da função.

- Atendimentos encostados (um termina às 10:30, outro começa às 10:30) são aceitos.
- O último atendimento pode terminar exatamente no fechamento, nunca depois.
- Uma operação que muda um agendamento não pode entrar em conflito com ele mesmo nem perder o original quando é recusada.
- Toda função que coloca algo na agenda passa pelas mesmas checagens: duração, expediente e conflito.

### 2. Fronteira entre os arquivos

- Regra nova fica em `src/agenda.ts`, e não em `src/index.ts`.
- Função de `src/agenda.ts` não altera a agenda recebida, não imprime e não lê o relógio.
- Horário circula como número. `HH:MM` só na entrada e na saída.

### 3. Teste que confere o cenário

- Todo `Cenário:` novo tem um teste com o mesmo nome, e o teste verifica o que o `Então` promete.
- Pergunte: que erro no código deixaria este teste verde? Se houver um erro plausível, aponte qual.
- Teste de recusa confere a mensagem, não só que houve erro.

### 4. Glossário

- Nome novo usa os termos do `AGENTS.md`. Sinônimo para algo que já tem nome é achado.
- Termo do glossário nunca é erro de digitação.

## Como classificar

- **Bloqueia:** resultado errado para o cliente ou para a barbearia, ou regra do `AGENTS.md` quebrada.
- **Sugestão:** funciona, mas fica mais seguro ou mais claro de outro jeito.
- **Dúvida:** depende de uma decisão que não está escrita no projeto. Faça a pergunta.

Só relate o que você consegue mostrar no código. Não relate gosto pessoal nem o que o lint, os tipos ou os testes já pegam. Poucos achados certos valem mais do que muitos fracos, e nenhum achado é uma resposta válida.

## Formato da saída

Em português, do mais grave ao menos grave:

```markdown
## Revisão da PR #<número>

**Achados:** <n> (<n> bloqueia, <n> sugestão, <n> dúvida)

### 1. [Bloqueia] <problema em uma linha>
- **Onde:** `<arquivo>:<linha>`
- **Problema:** <o que acontece, com um exemplo de horários>
- **Por que importa:** <quem sente e como>

**O que conferi:** <arquivos lidos e bordas testadas, em uma ou duas linhas>
```

A linha é a do arquivo na versão da PR, não a posição no diff. Sem achados, escreva `**Achados:** 0` e mantenha o que você conferiu.
