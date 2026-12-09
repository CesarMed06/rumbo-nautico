import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Miga from '../components/Miga'
import Quiz from '../components/Quiz'
import { preguntasPorUnidad } from '../data/preguntas'
import type { Pregunta } from '../data/preguntas/tipos'
import { titulaciones, unidadesDe } from '../data/titulaciones'
import { leerFavoritos } from '../services/favoritos'
import { diasHasta, pendientesHoy } from '../services/repaso'

type Entrada = {
  pregunta: Pregunta
  tituloId: string
  tituloCorto: string
  unidadId: string
  unidadNombre: string
  unidadEmoji: string
}

const disponibles = titulaciones.filter((titulo) => titulo.estado !== 'guia')

const entradasPorTitulo = new Map<string, Entrada[]>()

for (const titulo of disponibles) {
  const vistas = new Map<string, Entrada>()
  for (const unidad of unidadesDe(titulo.id)) {
    for (const pregunta of preguntasPorUnidad[unidad.id] ?? []) {
      if (vistas.has(pregunta.id)) continue
      vistas.set(pregunta.id, {
        pregunta,
        tituloId: titulo.id,
        tituloCorto: titulo.corto,
        unidadId: unidad.id,
        unidadNombre: unidad.nombre,
        unidadEmoji: unidad.emoji,
      })
    }
  }
  entradasPorTitulo.set(titulo.id, Array.from(vistas.values()))
}

function guardarFecha(clave: string, valor: string) {
  try {
    if (valor) localStorage.setItem(clave, valor)
    else localStorage.removeItem(clave)
  } catch {
    return
  }
}

function leerFecha(clave: string) {
  try {
    return localStorage.getItem(clave) ?? ''
  } catch {
    return ''
  }
}

export default function Repaso() {
  const [titulacion, setTitulacion] = useState('per')
  const [modo, setModo] = useState<'inicio' | 'repaso' | 'favoritas'>('inicio')
  const [fecha, setFecha] = useState(() => leerFecha('nautema:plan:per'))

  const clavePlan = `nautema:plan:${titulacion}`
  const titulo = disponibles.find((item) => item.id === titulacion) ?? disponibles[0]
  const entradas = entradasPorTitulo.get(titulacion) ?? []
  const favoritos = new Set(leerFavoritos())
  const pendientes = pendientesHoy()
  const favoritas = entradas.filter((entrada) => favoritos.has(entrada.pregunta.id))
  const pendientesTitulo = pendientes
    .map((item) => entradas.find((entrada) => entrada.pregunta.id === item.id))
    .filter((entrada): entrada is Entrada => Boolean(entrada))
  const lista = modo === 'repaso' ? pendientesTitulo : favoritas
  const dias = fecha ? diasHasta(fecha) : null
  const porDia = dias !== null && dias > 0 ? Math.ceil(entradas.length / dias) : null

  useEffect(() => {
    setFecha(leerFecha(clavePlan))
  }, [clavePlan])

  function cambiarTitulacion(id: string) {
    setTitulacion(id)
    setModo('inicio')
  }

  function cambiarFecha(valor: string) {
    setFecha(valor)
    guardarFecha(clavePlan, valor)
  }

  if (modo !== 'inicio' && lista.length > 0) {
    return (
      <Quiz
        key={`${modo}-${titulacion}`}
        preguntas={lista.map((entrada) => entrada.pregunta)}
        nombre={
          modo === 'repaso'
            ? `repaso espaciado del ${titulo.corto}`
            : `favoritas del ${titulo.corto}`
        }
        emoji={modo === 'repaso' ? '🔁' : '⭐'}
        migas={[
          { texto: 'Inicio', to: '/' },
          { texto: 'Repaso y favoritas', to: '/repaso' },
          { texto: modo === 'repaso' ? 'Repaso espaciado' : 'Favoritas' },
        ]}
        volverTo="/repaso"
        volverTexto="Volver al repaso"
        descripcion={
          modo === 'repaso'
            ? 'Preguntas que fallaste y que ya toca volver a ver. Si aciertas tres veces seguidas, salen de la cola.'
            : 'Las preguntas que guardaste para volver sobre ellas con calma.'
        }
        conCantidad={false}
        titulacion={titulacion}
        ambito={modo === 'repaso' ? 'repaso' : 'practica'}
        evitarRecientes={false}
        onSalir={() => setModo('inicio')}
      />
    )
  }

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Repaso y favoritas' }]} />
      <h1>🔁 Repaso y favoritas</h1>
      <p className="entrada">
        NAUTEMA guarda en tu navegador las preguntas que fallas y las que marcas como favoritas.
        No hay cuenta, no se envía nada y puedes borrarlo desde Mi progreso.
      </p>

      <div className="chips" role="group" aria-label="Titulación del repaso">
        {disponibles.map((item) => (
          <button
            key={item.id}
            className="chip"
            aria-pressed={titulacion === item.id}
            onClick={() => cambiarTitulacion(item.id)}
          >
            {item.corto}
          </button>
        ))}
      </div>

      <div className="panel-progreso">
        <div>
          <strong>{pendientesTitulo.length}</strong>
          <span>para repasar hoy en {titulo.corto}</span>
        </div>
        <div>
          <strong>{favoritas.length}</strong>
          <span>preguntas favoritas</span>
        </div>
        <div>
          <strong>{entradas.length}</strong>
          <span>preguntas en el banco</span>
        </div>
      </div>

      <div className="acciones">
        <button
          className="boton"
          disabled={pendientesTitulo.length === 0}
          onClick={() => setModo('repaso')}
        >
          {pendientesTitulo.length > 0
            ? `Repasar las ${pendientesTitulo.length} pendientes`
            : 'No hay preguntas pendientes hoy'}
        </button>
        <button
          className="boton-secundario"
          disabled={favoritas.length === 0}
          onClick={() => setModo('favoritas')}
        >
          {favoritas.length > 0
            ? `Practicar las ${favoritas.length} favoritas`
            : 'Todavía no hay favoritas'}
        </button>
      </div>

      {pendientesTitulo.length === 0 && (
        <p className="aviso">
          No hay preguntas programadas para hoy. Haz un test o una práctica: los fallos entrarán
          aquí para el día siguiente.
        </p>
      )}

      <h2>Plan de estudio</h2>
      <p className="nota">
        Elige la fecha de tu examen. El cálculo es una orientación: reparte el banco entre los días
        que quedan, sin contar los simulacros ni el repaso.
      </p>
      <label className="campo">
        <span>Fecha del examen de {titulo.corto}</span>
        <input type="date" value={fecha} onChange={(evento) => cambiarFecha(evento.target.value)} />
      </label>
      {dias !== null && (
        <p className="aviso">
          {dias > 0
            ? `Quedan ${dias} días. A ${porDia} preguntas por día para recorrer el banco una vez.`
            : dias === 0
              ? 'El examen es hoy. Repasa solo lo pendiente y descansa.'
              : `La fecha elegida ya pasó hace ${Math.abs(dias)} días. Cámbiala si tienes una nueva convocatoria.`}
        </p>
      )}

      {pendientesTitulo.length > 0 && (
        <>
          <h2>Pendientes de hoy</h2>
          <ul className="lista-progreso">
            {pendientesTitulo.slice(0, 20).map((entrada) => (
              <li key={entrada.pregunta.id}>
                <div>
                  <strong>{entrada.pregunta.enunciado}</strong>
                  <small>
                    {entrada.unidadEmoji} {entrada.unidadNombre}
                  </small>
                </div>
                <Link to={`/${entrada.tituloId}/unidad/${entrada.unidadId}`}>Ver la unidad</Link>
              </li>
            ))}
          </ul>
          {pendientesTitulo.length > 20 && (
            <p className="nota">Se muestran las 20 primeras. El repaso incluye las {pendientesTitulo.length}.</p>
          )}
        </>
      )}

      <h2>Favoritas</h2>
      {favoritas.length === 0 ? (
        <p className="nota">
          Cuando estés haciendo un test, pulsa «☆ Guardar favorita» en la pregunta que quieras
          conservar.
        </p>
      ) : (
        <ul className="lista-progreso">
          {favoritas.slice(0, 30).map((entrada) => (
            <li key={entrada.pregunta.id}>
              <div>
                <strong>{entrada.pregunta.enunciado}</strong>
                <small>
                  {entrada.unidadEmoji} {entrada.unidadNombre}
                </small>
              </div>
              <Link to={`/${entrada.tituloId}/unidad/${entrada.unidadId}`}>Ver la unidad</Link>
            </li>
          ))}
        </ul>
      )}

      <p className="nota">
        ¿Quieres borrar estas marcas? En <Link to="/progreso">Mi progreso</Link> puedes descargar una
        copia o borrar todos los datos locales.
      </p>
    </>
  )
}
