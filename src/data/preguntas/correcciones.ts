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
  'r6-x04': {
    opciones: [
      'El que está a barlovento',
      'El que está a sotavento',
      'El que va más despacio',
      'El que lleva más tripulación',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Con el viento por la misma banda, cede el velero que está a barlovento, el que tiene el viento por su lado.',
      'Incorrecto. El de sotavento sigue a rumbo y velocidad.',
      'Incorrecto. La velocidad no decide.',
      'Incorrecto. La tripulación no influye.',
    ],
    explicacion:
      'Dos reglas que no hay que mezclar: con el viento por bandas contrarias cede el que lo lleva por babor; con el viento por la misma banda cede el de barlovento.',
    fuente: 'Material propio basado en el RIPA, regla 12 · UT6',
  },
  'r6-x02': {
    explicacion:
      'La luz ayuda, pero lo que decide es la demora: si el otro está por delante de tu través de estribor, cedes tú. Y se maniobra pronto y con claridad: caer a estribor o reducir.',
  },
}

export function aplicarCorrecciones(lista: Pregunta[]): Pregunta[] {
  return lista.map((pregunta) => {
    const cambio = correcciones[pregunta.id]
    return cambio ? { ...pregunta, ...cambio } : pregunta
  })
}
