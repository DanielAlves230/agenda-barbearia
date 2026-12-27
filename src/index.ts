import { agendar, horariosLivres, paraHorario, paraMinutos, remarcar, type Agendamento } from "./agenda.ts";

const expediente = { abre: paraMinutos("09:00"), fecha: paraMinutos("18:00") };

let agenda: Agendamento[] = [];
agenda = agendar(agenda, expediente, { cliente: "Bruno", inicio: paraMinutos("09:00"), duracao: 30 });
agenda = agendar(agenda, expediente, { cliente: "Caio", inicio: paraMinutos("14:00"), duracao: 60 });
agenda = remarcar(agenda, expediente, paraMinutos("14:00"), paraMinutos("15:30"));

console.log("Agenda de exemplo:");
for (const { cliente, inicio, duracao } of agenda) {
  console.log(`  ${paraHorario(inicio)} às ${paraHorario(inicio + duracao)}  ${cliente}`);
}

console.log("\nHorários livres para um corte de 30 minutos:");
console.log(`  ${horariosLivres(agenda, expediente, 30).map(paraHorario).join("  ")}`);
