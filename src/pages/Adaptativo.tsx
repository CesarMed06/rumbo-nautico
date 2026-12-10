import { useState } from 'react'
import { Link } from 'react-router-dom'
import Miga from '../components/Miga'
import Quiz from '../components/Quiz'
import { preguntasPorUnidad } from '../data/preguntas'
import type { Pregunta } from '../data/preguntas/tipos'
import { titulaciones, unidadesDe } from '../data/titulaciones'
import {
  analizarDominio,
  construirIndice,
  resumenDominio,
  seleccionarAdaptativo,
} from '../services/adaptativo'
import { leerHistorial } from '../services/progreso'
import { leerRepaso } from '../services/repaso'

type Titulacion = 'per' | 'pnb' | 'py' | 'cy'

const disponibles = titulaciones.filter((titulo) => titulo.estado !== 'guia')
const indice = construirIndice(preguntasPorUnidad)

const ETIQUETA_NIVEL = {
  debil: 'Necesitas repasar',
  medio: 'Vas por buen camino',
  fuerte: 'Dominado',
  'sin-datos': 'Sin datos suficientes',
}

function porcentaje(valor: number) {
  return `${Math.round(valor * 100)} %`
}

export default function Adaptativo() {
  const [titulacion, setTitulacion] = useState<Titulacion>('per')
  const [modo, setModo] = useState<'inicio' | 'quiz'>('inicio')
  const [seleccion, setSeleccion] = useState<Pregunta[]>([])

  const titulo = disponibles.find((item) => item.id === titulacion)
  const unidades = unidadesDe(titulacion)
  const historial = leerHistorial().filter((intento) => intento.titulacion === titulacion)
  const dominio = analizarDominio(
    historial,
    indice,
    unidades.map((unidad) => unidad.id)
  )
  const resumen = resumenDominio(dominio)
  const porId = new Map<string, Pregunta>()
  for (const unidad of unidades) {
    for (const pregunta of preguntasPorUnidad[unidad.id] ?? []) porId.set(pregunta.id, pregunta)
  }

  function empezar() {
    const seleccion = seleccionarAdaptativo({
      unidades: unidades.map((unidad) => unidad.id),
      indice,
      dominio,
      intentos: historial,
      fallos: new Map(leerRepaso().map((item) => [item.id, item.fallos])),
      cantidad: 10,
    })
    const preguntas = seleccion.ids
      .map((id) => porId.get(id))
      .filter((pregunta): pregunta is Pregunta => Boolean(pregunta))
    setSeleccion(preguntas)
    setModo('quiz')
  }

  if (modo === 'quiz' && seleccion.length > 0) {
    return (
      <Quiz
        preguntas={seleccion}
        nombre="Práctica adaptativa"
        emoji="🧭"
        migas={[
          { texto: 'Inicio', to: '/' },
          { texto: 'Práctica adaptativa' },
        ]}
        volverTo="/adaptativo"
        volverTexto="Volver al diagnóstico"
        descripcion={`Diez preguntas elegidas según tus resultados guardados en este navegador. Las unidades con más fallos pesan más; las que dominas aparecen menos. No hay cuenta ni envío de datos.`}
        guardarComo={`adaptativo-${titulacion}`}
        conCantidad={false}
        titulacion={titulacion}
        ambito="practica"
        onSalir={() => setModo('inicio')}
      />
    )
  }

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Práctica adaptativa' }]} />
      <h1>🧭 Práctica adaptativa</h1>
      <p className="entrada">
        NAUTEMA calcula tu dominio por unidad con los intentos guardados en este navegador. Descuenta
        el acierto esperado por azar, así que acertar cuatro de diez no cuenta como saber la mitad.
        Con esos datos elige diez preguntas con más peso en lo que peor llevas.
      </p>

      <div className="chips" role="group" aria-label="Titulación de la práctica adaptativa">
        {disponibles.map((item) => (
          <button
            key={item.id}
            className="chip"
            aria-pressed={titulacion === item.id}
            onClick={() => {
              setTitulacion(item.id as Titulacion)
              setModo('inicio')
            }}
          >
            {item.corto}
          </button>
        ))}
      </div>

      <div className="panel-progreso">
        <div>
          <strong>{resumen.respuestas}</strong>
          <span>respuestas registradas en {titulo?.corto ?? titulacion.toUpperCase()}</span>
        </div>
        <div>
          <strong>{porcentaje(resumen.mediaBruta)}</strong>
          <span>acierto bruto</span>
        </div>
        <div>
          <strong>{porcentaje(resumen.mediaAjustada)}</strong>
          <span>dominio ajustado por azar</span>
        </div>
        <div>
          <strong>{resumen.debiles}</strong>
          <span>unidades que necesitan repaso</span>
        </div>
        <div>
          <strong>{resumen.unidadesConDatos} de {unidades.length}</strong>
          <span>unidades con datos</span>
        </div>
      </div>

      <p className="nota">
        El dominio ajustado aplica la fórmula (aciertos − 0,25 × respuestas) / (0,75 × respuestas).
        Una unidad necesita al menos cinco respuestas para salir de «sin datos»; con menos, la
        plataforma no afirma que la sepas ni que no la sepas. Los datos son solo tuyos y se borran
        con el progreso del navegador.
      </p>

      {resumen.respuestas === 0 && (
        <div className="aviso">
          <strong>Todavía no hay datos de {titulo?.corto ?? titulacion.toUpperCase()}.</strong>
          <p>
            La primera práctica será un diagnóstico: diez preguntas repartidas por las unidades, con
            más peso en las que aún no has tocado. Después, el reparto se ajustará a tus fallos.
          </p>
        </div>
      )}

      <div className="acciones">
        <button className="boton" onClick={empezar} disabled={porId.size === 0}>
          Empezar práctica adaptativa
        </button>
        <Link className="boton-secundario" to={`/titulacion/${titulacion}`}>
          Ver el temario
        </Link>
        <Link className="boton-secundario" to="/repaso">
          Repaso espaciado
        </Link>
      </div>

      <h2>Por unidad</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla-examen">
          <caption className="nota">
            Resultados de {titulo?.nombre ?? titulacion.toUpperCase()} en este navegador. La tasa
            ajustada descuenta el azar; la confianza indica cuántas respuestas la sostienen.
          </caption>
          <thead>
            <tr>
              <th scope="col">Unidad</th>
              <th scope="col">Respuestas</th>
              <th scope="col">Acierto</th>
              <th scope="col">Ajustado</th>
              <th scope="col">Confianza</th>
              <th scope="col">Lectura</th>
            </tr>
          </thead>
          <tbody>
            {unidades.map((unidad) => {
              const datos = dominio.find((item) => item.unidadId === unidad.id)
              if (!datos) return null
              return (
                <tr key={unidad.id}>
                  <th scope="row">
                    {unidad.emoji} {unidad.nombre}
                  </th>
                  <td>{datos.respuestas}</td>
                  <td>{datos.respuestas > 0 ? porcentaje(datos.tasaBruta) : '—'}</td>
                  <td>{datos.respuestas > 0 ? porcentaje(datos.tasaAjustada) : '—'}</td>
                  <td>{datos.confianza}</td>
                  <td>{ETIQUETA_NIVEL[datos.nivel]}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="nota">
        Una puntuación alta en pocas preguntas no demuestra dominio: por eso la confianza empieza en
        «baja» hasta cinco respuestas y no llega a «alta» hasta doce. Esta práctica no promete
        preguntas de examen: refuerza lo que tus propios resultados muestran como débil.
      </p>
    </>
  )
}
