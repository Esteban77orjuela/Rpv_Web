// Respuestas del chat flotante. No usa API externa: solo busca palabras en el texto del usuario.
// Si quieres agregar otra FAQ, añade otro if con la palabra clave y el mensaje.
export function getBotResponse(input: string): string {
  const normalized = input.toLowerCase();

  if (normalized.includes("hora") || normalized.includes("servicio") || normalized.includes("reuniones") || normalized.includes("horario")) {
    return "Nuestros horarios son: Domingo 10:00 AM (Culto General), Miércoles 7:00 PM (Oración), Viernes 7:00 PM (Estudios Bíblicos / Cultos de Hogar alternados) y Sábados (cada 15 días) 3:00 PM Jóvenes y 5:00 PM Escuela de Música.";
  }
  if (normalized.includes("dirección") || normalized.includes("donde") || normalized.includes("ubicación")) {
    return "Estamos en la Transversal 72F Bis # 40 - 26 Sur. Ubicación: https://maps.app.goo.gl/9wQe4qHa6sH8fvVh8";
  }
  if (normalized.includes("niño") || normalized.includes("kids") || normalized.includes("hijo")) {
    return "¡RPV Kids es el lugar para tus hijos! Tenemos programas para niños de 0 a 12 años durante nuestro servicio del domingo.";
  }
  if (normalized.includes("oración") || normalized.includes("orar")) {
    return "Creemos en el poder de la oración. Puedes dejar tu petición en el muro de oración del menú o decirme 'quiero orar' y te guiaré.";
  }
  if (normalized.includes("donar") || normalized.includes("diezmo") || normalized.includes("ofrenda") || normalized.includes("aportes") || normalized.includes("donaciones")) {
    return "Gracias por bendecir la casa. Puedes realizar tus aportes, diezmos u ofrendas en la sección 'Dar' del menú principal de forma segura.";
  }
  if (normalized.includes("hola") || normalized.includes("buen")) {
    return "¡Hola! Es un gusto saludarte. Soy el asistente virtual de RPV. ¿Qué información necesitas hoy?";
  }

  // Si no reconoce nada, invita a contactar al equipo
  return "Excelente pregunta. Para darte una respuesta más detallada, ¿te gustaría que te comunicara con alguien del equipo o prefieres que te ayude con horarios y ubicación?";
}
