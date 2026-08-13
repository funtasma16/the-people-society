export interface PolicySubsection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface PolicySection {
  title: string;
  subsections: PolicySubsection[];
}

export const policies = {
  eyebrow: "Términos & Condiciones",
  title: "Términos y Condiciones de Reservas",
  acceptance:
    "Al realizar una reserva o solicitar acceso, el cliente declara haber leído, comprendido y aceptado íntegramente los presentes Términos y Condiciones.",
  sections: [
    {
      title: "1. Reservas y Pagos",
      subsections: [
        {
          title: "1.1 Confirmación de Reserva",
          paragraphs: [
            "Las reservas se consideran confirmadas únicamente tras la recepción del pago inicial correspondiente al 50% del valor total de la mesa o servicio reservado.",
            "El 50% restante deberá ser liquidado a más tardar 48 horas antes del inicio del evento. En caso de no recibir el pago dentro del plazo establecido, The People Society se reserva el derecho de cancelar la reserva sin garantía de disponibilidad.",
          ],
        },
        {
          title: "1.2 Política de No Transferibilidad",
          paragraphs: [
            "Las reservas son personales y no podrán ser transferidas a terceros sin la autorización previa y por escrito de The People Society.",
            "La organización podrá solicitar un documento de identidad al titular de la reserva al momento del ingreso.",
          ],
        },
      ],
    },
    {
      title: "2. Política de Cancelación",
      subsections: [
        {
          title: "2.1 Cancelaciones por Parte del Cliente",
          paragraphs: [
            "Toda cancelación de una reserva estará sujeta a una penalidad equivalente al 50% del valor total de la reserva, independientemente de la fecha en que sea solicitada.",
            "El monto restante, cuando corresponda, será reembolsado utilizando el mismo método de pago empleado originalmente o mediante el procedimiento indicado por The People Society.",
          ],
        },
        {
          title: "2.2 Cancelaciones por Parte de The People Society",
          paragraphs: [
            "En caso de que un evento sea cancelado por causas atribuibles a The People Society o por situaciones de fuerza mayor que impidan su realización, el cliente podrá optar por:",
          ],
          bullets: [
            "Reprogramar su reserva para una nueva fecha, sujeto a disponibilidad.",
            "Recibir un reembolso completo del monto pagado.",
          ],
        },
      ],
    },
    {
      title: "3. Modificaciones de Reservas",
      subsections: [
        {
          title: "3.1 Solicitudes de Cambios",
          paragraphs: [
            "Las solicitudes para modificar el número de invitados, ubicación de la mesa o servicios adicionales deberán realizarse con un mínimo de 72 horas de anticipación y estarán sujetas a disponibilidad.",
          ],
        },
        {
          title: "3.2 Reducción del Valor de la Reserva",
          paragraphs: [
            "Las modificaciones que impliquen una disminución del valor originalmente reservado estarán sujetas a aprobación por parte de The People Society y podrán generar cargos administrativos.",
          ],
        },
      ],
    },
    {
      title: "4. Políticas de Ingreso",
      subsections: [
        {
          title: "4.1 Derecho de Admisión",
          paragraphs: [
            "The People Society se reserva el derecho de admisión y permanencia.",
            "El ingreso podrá ser denegado a cualquier persona que incumpla las normas del evento, presente una conducta inapropiada o no respete el código de vestimenta establecido.",
          ],
        },
        {
          title: "4.2 Acceso al Evento",
          paragraphs: [
            "El ingreso será válido únicamente para las personas incluidas en la lista de invitados aprobada o mediante la presentación del acceso correspondiente emitido por The People Society.",
          ],
        },
      ],
    },
    {
      title: "5. Responsabilidad",
      subsections: [
        {
          title: "5.1 Daños a las Instalaciones",
          paragraphs: [
            "El titular de la reserva será responsable de cualquier daño ocasionado por él o por sus invitados a la infraestructura, mobiliario, equipos o cualquier otro bien utilizado durante el evento.",
            "Los costos de reparación o reposición serán facturados al responsable.",
          ],
        },
        {
          title: "5.2 Objetos Personales",
          paragraphs: [
            "The People Society no será responsable por pérdidas, robos o daños de objetos personales ocurridos durante el evento.",
          ],
        },
      ],
    },
    {
      title: "6. Consumo Mínimo",
      subsections: [
        {
          title: "6.1 Condiciones de Consumo",
          paragraphs: [
            "Determinadas mesas o experiencias podrán estar sujetas a un consumo mínimo previamente informado al momento de la reserva.",
            "En caso de no alcanzar dicho monto, el cliente deberá cubrir la diferencia correspondiente.",
          ],
        },
      ],
    },
    {
      title: "7. Fotografía y Material Audiovisual",
      subsections: [
        {
          title: "7.1 Autorización de Uso de Imagen",
          paragraphs: [
            "Al asistir a un evento organizado por The People Society, los asistentes autorizan la captura de fotografías y videos durante la actividad, los cuales podrán ser utilizados con fines promocionales, publicitarios, editoriales y de comunicación en medios físicos y digitales, sin que ello genere compensación económica alguna.",
          ],
        },
      ],
    },
    {
      title: "8. Disposiciones Generales",
      subsections: [
        {
          title: "8.1 Modificación de los Términos",
          paragraphs: [
            "The People Society podrá modificar estos términos y condiciones cuando sea necesario. Dichas modificaciones serán comunicadas oportunamente a los clientes con reservas activas cuando correspondan.",
          ],
        },
        {
          title: "8.2 Aceptación",
          paragraphs: [
            "Al realizar una reserva o solicitar acceso, el cliente declara haber leído, comprendido y aceptado íntegramente los presentes Términos y Condiciones.",
          ],
        },
      ],
    },
  ] satisfies PolicySection[],
} as const;
