# language: pt
Funcionalidade: Agenda da barbearia

  Cenário: dois clientes não ocupam o mesmo horário
    Dado que Bruno está agendado das 10:00 às 10:30
    Quando Caio tenta agendar às 10:15
    Então o agendamento é recusado porque já existe um cliente nesse horário

  Cenário: atendimento que passa do fechamento é recusado
    Dado que a barbearia fecha às 18:00
    Quando Caio tenta agendar um atendimento de 60 minutos às 17:30
    Então o agendamento é recusado porque não cabe no expediente

  Cenário: cancelar um atendimento libera o horário
    Dado que Bruno está agendado às 10:00
    Quando o atendimento das 10:00 é cancelado
    Então 10:00 volta a aparecer nos horários livres
