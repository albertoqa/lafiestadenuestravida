/*
 * Datos de la boda. Cambia aquí nombres, fecha, lugar y programa:
 * las cinco versiones leen este archivo.
 */
window.BODA = {
  pareja: ["Carmen", "Pablo"],

  // Hora de inicio y de fin en hora peninsular (+02:00 en mayo). La hora es provisional.
  inicio: "2027-05-15T13:00:00+02:00",
  fin: "2027-05-16T02:00:00+02:00",

  lugar: {
    nombre: "Palacio de la Riega",
    direccion: "Carretera Piles al Infanzón, 3503 (Somió)",
    ciudad: "33203 Gijón, Asturias",
    // Lo que se busca en Google Maps para el mapa y el botón "Cómo llegar"
    mapa: "Palacio de la Riega, Somió, Gijón",
  },

  // icono: anillos, copas, plato, bola, autobus
  programa: [
    { hora: "13:00", titulo: "Ceremonia", icono: "anillos", texto: "El momento de ponernos serios, pero no mucho. «Sí, quiero» y que empiece el lío." },
    { hora: "14:00", titulo: "Cóctel", icono: "copas", texto: "Se abre la veda. Brindemos, que para eso hemos venido." },
    { hora: "17:00", titulo: "Banquete", icono: "plato", texto: "La única dieta de hoy es la de no dejar nada." },
    { hora: "19:30", titulo: "Fiesta", icono: "bola", texto: "Hoy no hay mañana… Bueno, sí, pero ya nos preocuparemos." },
    { hora: "01:00", titulo: "Autobús de fiesta", icono: "autobus", texto: "Donde empiezan las malas decisiones." },
  ],


  confirmarAntesDe: "15 de marzo",
  maxPersonas: 6,

  // URL de la aplicación web de Google Apps Script que guarda las respuestas en la hoja
  // (instrucciones en ../rsvp-google-sheets.gs, fuera de la carpeta publicada).
  // Mientras esté vacía, el formulario no da nada por enviado y muestra rsvpSinEnvio.
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbxSX1rxJRtfQgiEfnvIi2I1lDZwCGEk7BJ5Kr2LpMHFBWPRuuYOcHk0lRsO4GzVqvmOOA/exec",
  rsvpSinEnvio: "Todavía no podemos recibir confirmaciones por aquí. Escríbenos directamente para decirnos si vienes.",
};
