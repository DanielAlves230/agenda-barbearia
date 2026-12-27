// Um teste por cenário de docs/cenarios.feature, com o mesmo nome.
import assert from "node:assert/strict";
import { test } from "node:test";
import { agendar, cancelar, horariosLivres, paraMinutos } from "../src/agenda.ts";

const expediente = { abre: paraMinutos("09:00"), fecha: paraMinutos("18:00") };
const dez = paraMinutos("10:00");
const bruno = { cliente: "Bruno", inicio: dez, duracao: 30 };

test("dois clientes não ocupam o mesmo horário", () => {
  const agenda = agendar([], expediente, bruno);

  assert.throws(
    () => agendar(agenda, expediente, { cliente: "Caio", inicio: paraMinutos("10:15"), duracao: 30 }),
    /Já existe um cliente/,
  );
});

test("atendimento que passa do fechamento é recusado", () => {
  assert.throws(
    () => agendar([], expediente, { cliente: "Caio", inicio: paraMinutos("17:30"), duracao: 60 }),
    /não cabe no expediente/,
  );
});

test("cancelar um atendimento libera o horário", () => {
  const agenda = agendar([], expediente, bruno);
  assert.equal(horariosLivres(agenda, expediente, 30).includes(dez), false);

  const depois = cancelar(agenda, dez);

  assert.equal(horariosLivres(depois, expediente, 30).includes(dez), true);
});
