// Pruebas del motor de respuestas del chat (palabras clave → mensaje esperado)
import { describe, it, expect } from "vitest";
import { getBotResponse } from "@/lib/chatbotEngine";

describe("getBotResponse — Motor del Chatbot RPV", () => {

  describe("Consultas de horarios", () => {
    it("responde con horarios cuando el usuario pregunta '¿A qué hora es el servicio?'", () => {
      const response = getBotResponse("¿A qué hora es el servicio?");
      expect(response).toContain("Domingo");
      expect(response).toContain("10:00 AM");
    });

    it("responde con horarios para la palabra 'reuniones'", () => {
      const response = getBotResponse("¿Cuándo son las reuniones?");
      expect(response).toContain("Domingo");
    });

    it("responde con horarios para la palabra 'horario'", () => {
      const response = getBotResponse("Necesito el horario");
      expect(response).toContain("10:00 AM");
    });

    it("es case-insensitive", () => {
      const response = getBotResponse("HORA DEL SERVICIO");
      expect(response).toContain("Domingo");
    });
  });

  describe("Consultas de ubicación", () => {
    it("responde con dirección para 'donde'", () => {
      const response = getBotResponse("¿Donde están ubicados?");
      expect(response).toContain("Transversal 72F Bis");
    });

    it("responde con dirección para 'ubicación'", () => {
      const response = getBotResponse("¿Cuál es la ubicación?");
      expect(response).toContain("maps.app.goo.gl");
    });

    it("responde con dirección para 'dirección'", () => {
      const response = getBotResponse("Me das la dirección");
      expect(response).toContain("40 - 26 Sur");
    });
  });

  describe("Consultas sobre ministerio de niños", () => {
    it("responde sobre RPV Kids para 'niño'", () => {
      const response = getBotResponse("¿Tienen algo para mi niño?");
      expect(response).toContain("RPV Kids");
    });

    it("responde sobre RPV Kids para 'kids'", () => {
      const response = getBotResponse("¿Hay kids ministry?");
      expect(response).toContain("0 a 12");
    });

    it("responde sobre RPV Kids para 'hijo'", () => {
      const response = getBotResponse("Tengo un hijo de 5 años");
      expect(response).toContain("RPV Kids");
    });
  });

  describe("Consultas sobre oración", () => {
    it("responde sobre oración para 'oración'", () => {
      const response = getBotResponse("Necesito oración por mi familia");
      expect(response).toContain("muro de oración");
    });

    it("responde sobre oración para 'orar'", () => {
      const response = getBotResponse("Quiero orar");
      expect(response).toContain("oración");
    });
  });

  describe("Consultas sobre donaciones", () => {
    it("responde sobre donaciones para 'diezmo'", () => {
      const response = getBotResponse("¿Cómo puedo dar mi diezmo?");
      expect(response).toContain("Dar");
    });

    it("responde sobre donaciones para 'ofrenda'", () => {
      const response = getBotResponse("Quiero dar una ofrenda");
      expect(response).toContain("diezmos");
    });

    it("responde sobre donaciones para 'donar'", () => {
      const response = getBotResponse("¿Cómo puedo donar?");
      expect(response).toContain("Dar");
    });
  });

  describe("Saludos", () => {
    it("responde al saludo 'hola'", () => {
      const response = getBotResponse("Hola, buenas tardes");
      expect(response).toContain("Hola");
      expect(response).toContain("asistente virtual");
    });

    it("responde al saludo 'buen' (buenos días, buenas noches)", () => {
      const response = getBotResponse("Buenos días");
      expect(response).toContain("Hola");
    });
  });

  describe("Respuesta por defecto", () => {
    it("retorna respuesta genérica para preguntas no reconocidas", () => {
      const response = getBotResponse("¿Cuál es la doctrina de la iglesia?");
      expect(response).toContain("Excelente pregunta");
    });

    it("retorna respuesta genérica para texto vacío", () => {
      const response = getBotResponse("");
      expect(response).toContain("Excelente pregunta");
    });

    it("retorna respuesta genérica para caracteres aleatorios", () => {
      const response = getBotResponse("asdfghjkl");
      expect(response).toContain("equipo");
    });
  });

  describe("Casos límite", () => {
    it("maneja múltiples keywords (prioriza la primera)", () => {
      const response = getBotResponse("¿A qué hora puedo orar?");
      expect(response).toContain("Domingo");
    });

    it("maneja keywords embebidas en palabras más largas", () => {
      const response = getBotResponse("Necesito horarios");
      expect(response).toContain("Domingo");
    });
  });
});
