/** Horários em minutos desde a meia-noite: 9h30 = 570. */
export type Agendamento = {
  cliente: string;
  inicio: number;
  duracao: number;
};

export type Expediente = {
  abre: number;
  fecha: number;
};

export function paraMinutos(horario: string): number {
  const partes = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(horario);
  if (!partes) {
    throw new Error(`Horário inválido: "${horario}". Use o formato HH:MM.`);
  }
  return Number(partes[1]) * 60 + Number(partes[2]);
}

export function paraHorario(minutos: number): string {
  const horas = String(Math.floor(minutos / 60)).padStart(2, "0");
  return `${horas}:${String(minutos % 60).padStart(2, "0")}`;
}

function cabeNoExpediente(expediente: Expediente, inicio: number, duracao: number): boolean {
  return inicio >= expediente.abre && inicio + duracao <= expediente.fecha;
}

function temConflito(agenda: readonly Agendamento[], inicio: number, duracao: number): boolean {
  return agenda.some((a) => inicio < a.inicio + a.duracao && a.inicio < inicio + duracao);
}

export function agendar(
  agenda: readonly Agendamento[],
  expediente: Expediente,
  novo: Agendamento,
): Agendamento[] {
  if (!Number.isInteger(novo.duracao) || novo.duracao <= 0) {
    throw new Error("A duração precisa ser um número inteiro de minutos, maior que zero.");
  }
  if (!cabeNoExpediente(expediente, novo.inicio, novo.duracao)) {
    throw new Error("O atendimento não cabe no expediente.");
  }
  if (temConflito(agenda, novo.inicio, novo.duracao)) {
    throw new Error("Já existe um cliente nesse horário.");
  }
  return [...agenda, novo].sort((a, b) => a.inicio - b.inicio);
}

export function cancelar(agenda: readonly Agendamento[], inicio: number): Agendamento[] {
  const restante = agenda.filter((a) => a.inicio !== inicio);
  if (restante.length === agenda.length) {
    throw new Error("Não há agendamento nesse horário.");
  }
  return restante;
}

export function remarcar(
  agenda: readonly Agendamento[],
  expediente: Expediente,
  inicioAtual: number,
  novoInicio: number,
): Agendamento[] {
  const atual = agenda.find((a) => a.inicio === inicioAtual);
  if (!atual) {
    throw new Error("Não há agendamento nesse horário.");
  }
  return agendar(cancelar(agenda, inicioAtual), expediente, { ...atual, inicio: novoInicio });
}

export function horariosLivres(
  agenda: readonly Agendamento[],
  expediente: Expediente,
  duracao: number,
  intervalo = 30,
): number[] {
  const livres: number[] = [];
  for (let inicio = expediente.abre; inicio + duracao <= expediente.fecha; inicio += intervalo) {
    if (!temConflito(agenda, inicio, duracao)) livres.push(inicio);
  }
  return livres;
}
