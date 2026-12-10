// Se mantiene separado del índice para que la portada no descargue todo el banco.
// El banco escrito a mano lleva un contador fijo; las preguntas que publica el
// motor se suman desde su archivo JSON. banco.test.ts comprueba el total real.
import { preguntasGeneradas } from './generadas'

export const TOTAL_MANUAL = 275

export const TOTAL_PREGUNTAS = TOTAL_MANUAL + preguntasGeneradas.length
