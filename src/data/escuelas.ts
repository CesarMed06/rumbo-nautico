import { territorios } from './territorios'
import type { Territorio } from './territorios'

export type TipoRegistro = 'escuelas' | 'practicas' | 'federaciones' | 'sin-registro'

export type RegistroCentros = {
  id: string
  comunidad: string
  nombre: string
  tipo: TipoRegistro
  url?: string
  nota: string
  comprobado: string
}

// No inventamos nombres de escuelas. Este directorio enlaza los registros
// oficiales publicados por cada administración. Cuando no hay listado público,
// se dice y se enlaza el trámite de autorización o el portal de la comunidad.
export const registrosCentros: RegistroCentros[] = territorios.map((territorio) => {
  const tipo: TipoRegistro = territorio.escuelas
    ? territorio.id === 'madrid'
      ? 'practicas'
      : 'escuelas'
    : 'sin-registro'
  return {
    id: `registro-${territorio.id}`,
    comunidad: territorio.nombre,
    nombre: territorio.escuelas
      ? `Registro oficial de ${territorio.nombre}`
      : `Sin listado público localizado · ${territorio.nombre}`,
    tipo,
    url: territorio.escuelas,
    nota: territorio.escuelasNota,
    comprobado: '9 de diciembre de 2026',
  }
})

export function registrosDe(comunidad: string) {
  return registrosCentros.filter((registro) => registro.comunidad === comunidad)
}

export function territorioDeRegistro(registro: RegistroCentros): Territorio | undefined {
  return territorios.find((territorio) => territorio.nombre === registro.comunidad)
}

export const avisoCentros =
  'NAUTEMA no es una escuela ni tramita matrículas. Este directorio solo enlaza registros oficiales. Antes de pagar, comprueba que el centro sigue autorizado en la web de tu comunidad.'
