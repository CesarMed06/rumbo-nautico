import type { Pregunta } from './tipos'

// Correcciones editoriales que se aplican al cargar el banco.
// Se retirarán cuando los archivos de origen se vuelvan a publicar completos.
const correcciones: Record<string, Partial<Pregunta>> = {
  n24: {
    explicacion:
      'El agua de la sentina se saca con las bombas de achique. Los grifos de fondo son válvulas del casco para abrir o cerrar tomas de agua, no un desagüe de la sentina.',
  },
  'a2-x04': {
    opciones: [
      'La misma que la profundidad',
      'Entre tres y cinco veces la profundidad con cadena; con cabo, más',
      'La mitad de la profundidad',
      'Diez veces la profundidad, siempre',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Con la misma longitud que el fondo, el ancla no trabaja y garrea con facilidad.',
      'Correcto. Con cadena se larga del orden de tres a cinco veces la profundidad de fondeo; con cabo, de cinco a siete. Con mal tiempo, más.',
      'Incorrecto. Es demasiado poco para que el ancla agarre.',
      'Incorrecto. Diez veces no es una regla fija: depende del viento, la corriente, el fondo y el equipo.',
    ],
    explicacion:
      'La relación clásica es 3 a 1 con cadena y 5 a 1 con cabo en buen tiempo, y más si hay viento. La profundidad de fondeo incluye la sonda y la altura de salida de la línea.',
  },
}

export function aplicarCorrecciones(lista: Pregunta[]): Pregunta[] {
  return lista.map((pregunta) => {
    const cambio = correcciones[pregunta.id]
    return cambio ? { ...pregunta, ...cambio } : pregunta
  })
}
