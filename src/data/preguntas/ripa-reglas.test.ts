import { describe, expect, it } from 'vitest'
import { todasLasPreguntas } from './index'
import { unidadRipa } from '../unidades/ripa'

function pregunta(id: string) {
  const encontrada = todasLasPreguntas.find((item) => item.id === id)
  expect(encontrada, `falta la pregunta ${id}`).toBeDefined()
  return encontrada!
}

const teoria = JSON.stringify(unidadRipa)

describe('RIPA, regla 12: dos veleros', () => {
  it('con el viento por bandas contrarias cede el que lo lleva por babor', () => {
    const veleros = pregunta('r6-2')
    expect(veleros.opciones[veleros.correcta]).toContain('babor')
    expect(veleros.explicaciones[veleros.correcta]).toContain('costado de babor')
    expect(teoria).toContain('bandas contrarias cede el que lo lleva por babor')
  })

  it('con el viento por la misma banda cede el que está a barlovento', () => {
    const mismaBanda = pregunta('r6-x04')
    expect(mismaBanda.opciones[mismaBanda.correcta]).toContain('barlovento')
    expect(teoria).toContain('misma banda cede el de barlovento')
    expect(teoria).not.toContain('cede el de babor')
  })
})

describe('RIPA, regla 15: cruce y luces de costado', () => {
  it('el cruce se decide por la demora, no por el color de la luz', () => {
    const cruce = pregunta('r6-x02')
    expect(cruce.opciones[cruce.correcta]).toBe('Tú')
    expect(cruce.explicacion).toContain('demora')
    expect(teoria).toContain('El color no decide')
  })

  it('la teoría no enseña que ver la luz roja baste para pasar', () => {
    expect(teoria).not.toContain('si solo ves la roja pasas')
    expect(teoria).not.toContain('si ves la verde te apartas')
  })
})

describe('RIPA, regla 26: luces y marcas de pesca', () => {
  const tabla = unidadRipa.secciones
    .flatMap((seccion) => seccion.bloques)
    .find((bloque) => bloque.tipo === 'tabla' && bloque.titulo === 'Luces básicas por tipo de barco')

  it('el arrastre lleva verde sobre blanca y la otra pesca roja sobre blanca', () => {
    expect(tabla?.tipo).toBe('tabla')
    if (tabla?.tipo !== 'tabla') return
    const arrastre = tabla.filas.find((fila) => fila[0] === 'Pesca de arrastre')
    const otraPesca = tabla.filas.find((fila) => fila[0] === 'Pesca distinta del arrastre')
    expect(arrastre?.[1]).toContain('verde arriba')
    expect(otraPesca?.[1]).toContain('Roja arriba')
    expect(otraPesca?.[1]).toContain('150 m')
    expect(otraPesca?.[1]).toContain('luz blanca todo horizonte')
    expect(otraPesca?.[1]).not.toContain('blanca sobre roja')
  })

  it('con el arte a más de 150 m se añade una luz y un cono, no otra combinación', () => {
    expect(teoria).toContain('se añade una luz blanca todo horizonte')
    expect(teoria).toContain('cono negro con el vértice hacia arriba')
    expect(teoria).not.toContain('blanca sobre roja')
  })
})

describe('RIPA, regla 27: buceo y buques sin gobierno', () => {
  it('el buceo con capacidad de maniobra se señaliza como maniobra restringida', () => {
    const buceo = pregunta('r6-4')
    expect(buceo.opciones[buceo.correcta]).toContain('roja, blanca y roja')
    expect(buceo.explicacion).toContain('maniobra restringida')
    expect(buceo.explicacion).toContain('bandera internacional A')
    expect(buceo.explicacion).not.toContain('sin gobierno')
  })

  it('el fondeado lleva una bola negra de día', () => {
    const fondeado = pregunta('r6-8')
    expect(fondeado.opciones[fondeado.correcta]).toBe('Una bola negra')
  })
})

describe('coherencia de las opciones', () => {
  it('solo hay una explicación que empiece por «Correcto» y es la marcada como correcta', () => {
    for (const item of todasLasPreguntas) {
      const correctas = item.explicaciones.filter((texto) => texto.startsWith('Correcto'))
      expect(correctas, `${item.id} tiene ${correctas.length} opciones marcadas como correctas`).toHaveLength(1)
      expect(item.explicaciones[item.correcta].startsWith('Correcto'), `${item.id} marca como correcta una explicación que no lo es`).toBe(true)
    }
  })

  it('ninguna explicación da por buena la opción equivocada', () => {
    for (const item of todasLasPreguntas) {
      item.explicaciones.forEach((texto, indice) => {
        if (indice === item.correcta) return
        expect(texto.startsWith('Correcto'), `${item.id} opción ${indice} se da por correcta`).toBe(false)
      })
    }
  })
})
