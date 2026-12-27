import assert from "node:assert/strict";
import { test } from "node:test";
import { agendar, cancelar, horariosLivres, paraHorario, paraMinutos, remarcar } from "../src/agenda.ts";

const expediente = { abre: paraMinutos("09:00"), fecha: paraMinutos("11:00") };

test("converte horário em minutos e de volta", () => {
  assert.equal(paraMinutos("09:30"), 570);
  assert.equal(paraHorario(570), "09:30");
});

test("recusa horário fora do formato HH:MM", () => {
  for (const invalido of ["9:30", "24:00", "10:60", ""]) {
    assert.throws(() => paraMinutos(invalido), /Horário inválido/);
  }
});

test("aceita atendimentos encostados e mantém a agenda em ordem", () => {
  let agenda = agendar([], expediente, { cliente: "Caio", inicio: 600, duracao: 60 });
  agenda = agendar(agenda, expediente, { cliente: "Bruno", inicio: 570, duracao: 30 });

  assert.deepEqual(agenda.map((a) => a.cliente), ["Bruno", "Caio"]);
});

test("recusa atendimento antes de abrir e duração inválida", () => {
  assert.throws(() => agendar([], expediente, { cliente: "Caio", inicio: 510, duracao: 30 }), /não cabe/);
  assert.throws(() => agendar([], expediente, { cliente: "Caio", inicio: 540, duracao: 0 }), /duração/);
});

test("lista só os horários em que o serviço inteiro cabe", () => {
  const agenda = agendar([], expediente, { cliente: "Bruno", inicio: 570, duracao: 30 });

  assert.deepEqual(horariosLivres(agenda, expediente, 30).map(paraHorario), ["09:00", "10:00", "10:30"]);
  assert.deepEqual(horariosLivres(agenda, expediente, 60).map(paraHorario), ["10:00"]);
});

test("avisa ao cancelar um horário vazio", () => {
  assert.throws(() => cancelar([], 600), /Não há agendamento/);
});

test("avisa ao remarcar um horário vazio", () => {
  assert.throws(() => remarcar([], expediente, 600, 630), /Não há agendamento/);
});

test("recusa remarcar para um horário que passa do fechamento", () => {
  const agenda = agendar([], expediente, { cliente: "Bruno", inicio: 570, duracao: 30 });

  assert.throws(() => remarcar(agenda, expediente, 570, 645), /não cabe no expediente/);
});
