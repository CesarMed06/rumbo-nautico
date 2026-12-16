import { Link } from 'react-router-dom'
import Miga from '../components/Miga'
import resumen from '../data/motor-resumen.json'

type Concepto = {
  unidadId: string
  apariciones: number
  documentos: number
  coberturaPreguntas: number
  confianza: number
  nivel: string
  ultimaFecha: string | null
  antiguedadMeses: number | null
}

type Hueco = {
  unidadId: string
  cuotaExamen: number
  cuotaBanco: number
  preguntasBanco: number
}

type TareaIA = {
  ejecutada: boolean
  exitos: number
  fallos: number
  motivo: string | null
  propuestas?: number
  clasificados?: number
  revisadas?: number
  detectadas?: number
  evaluadas?: number
}

type IA = {
  disponible: boolean
  estado?: string
  proveedor: string | null
  modelo: string | null
  urlBaseHost?: string | null
  motivo: string | null
  limites: {
    maxTokens: number
    maxPeticiones: number
    maxTokensTotales?: number
    maxRespuestaBytes?: number
    timeoutMs: number
  } | null
  consumo?: {
    peticiones: number
    tokensEntrada: number
    tokensSalida: number
    tokensTotales: number
    errores: number
    maxPeticiones: number | null
    maxTokensTotales: number | null
  }
  tareas?: Record<string, TareaIA> | null
  errores?: { tarea: string; codigo: string; mensaje: string }[]
  advertencias?: string[]
  llamadasReales?: number
}

type ResultadoFuente = {
  id: string
  ok: boolean
  titulo: string
  organismo: string
  referencia: string
  url: string
  origen: string
  riesgo: string
  evidencia?: string | null
  derivacion?: string | null
  dependeDe?: string[]
  motivos: string[]
  huellaDocumento?: string | null
  huellaDocumentoActual?: string | null
  huellaFragmento?: string | null
  fechaConsolidacion?: string | null
  fechaConsolidacionActual?: string | null
  fechaDescarga?: string | null
  fechaConsulta?: string | null
  fechaRevision?: string | null
  estadoVigencia?: string | null
  metodoExtraccion?: string | null
  localizador?: string | null
  verificadoEl?: string | null
}

type UnidadCobertura = {
  id: string
  numero: string | null
  titulo: string
  riesgo: string
  fuentesOficiales: string[]
  hechos: string[]
  lagunas: string[]
  cobertura: {
    nivel: string
    hechos: number
    conceptosCubiertos: number
    conceptosTotal: number
    completa: boolean
    nota?: string
  }
}

type TitulacionCobertura = {
  id: string
  nombre: string
  resumen: {
    unidades: number
    conHechos: number
    sinHechos: number
    conceptosCubiertos: number
    conceptosTotal: number
    hechosUsados: number
    completa: boolean
  }
  unidades: UnidadCobertura[]
}

type Cobertura = {
  actualizado: string | null
  metodoCobertura: string
  advertencia: string
  fuenteTemario: { titulo?: string; url?: string; referencia?: string; fechaConsolidacion?: string } | null
  resumen: {
    titulaciones: number
    unidades: number
    unidadesConHechos: number
    unidadesSinHechos: number
    conceptosCubiertos: number
    conceptosTotal: number
    hechosUsados: number
    porTitulacion: Record<string, { unidades: number; conHechos: number; sinHechos: number }>
  }
  titulaciones: TitulacionCobertura[]
}

type Conocimiento = {
  base: {
    total: number
    comprobados: number
    derivados?: number
    literales?: number
    nuevos?: number
    sustituidos?: number
    porEstado: Record<string, number>
    porRiesgo: Record<string, number>
    porOrigen?: Record<string, number>
    porTitulacion?: Record<string, number>
    actualizado?: string | null
    verificacionEnLinea?: {
      total: number
      verificados: number
      fallidos: number
      documentos: number
      documentosFallidos: number
      modificados: number
    } | null
  }
  resumenPreguntas?: {
    total: number
    deterministas: number
    asistidasIA: number
    aprobadas: number
    aprobadasDeterministas: number
    aprobadasIA: number
    rechazadas: number
    descartadas: number
    niveles: { A: number; B: number; C: number }
    motivosCuarentena: Record<string, number>
    esProbabilidad: boolean
  } | null
  candidatas: number
  deterministas?: number
  asistidasIA?: number
  aprobadasDeterministas?: number
  aprobadasIA?: number
  descartadas: number
  verificadas: number
  rechazadas: { id: string; origenGeneracion?: string; modeloIA?: string | null; motivos: string[] }[]
  cuarentena?: number
  motivosCuarentena?: Record<string, number>
  motivos: string[]
  niveles: { A: number; B: number; C: number }
  nuevos?: number
  sustituidos?: number
  fuentes?: {
    resumen: {
      total: number
      verificados: number
      fallidos: number
      documentos: number
      documentosFallidos: number
      modificados: number
      derivados?: number
      literales?: number
    } | null
    verificadas: number
    fallidas: number
    modificadas: { id: string; motivos: string[] }[]
    resultados: ResultadoFuente[]
  } | null
  cobertura?: Cobertura | null
  muestras?: {
    bancoConsultado: number
    hechosBase: number
    hechosComprobados: number
    preguntasDeterministas: number
    preguntasIA: number
    fragmentosClasificacion: number
  } | null
  propuestasIA?: {
    contradicciones: unknown[]
    propuestasHechos: unknown[]
    nota: string
  } | null
  publicacionAutomatica: boolean
}

type Resumen = {
  actualizado: string
  fuentes: {
    total: number
    comprobadas: number
    accesibles: number
    inaccesibles: number
    errores: { id: string; error: string; intento: string | null }[]
  }
  investigacion: {
    ultima: string | null
    documentos: number
    porEstado: Record<string, number>
    nuevasEjecuciones: number
    ejecuciones: { inicio: string; fuentes: number; errores: number; documentosNuevos: number; modo: string }[]
  }
  archivo: {
    documentos: number
    publicables: number
    parejas: number
    rectificadas: number
    porEstado: Record<string, number>
    porTerritorio: Record<string, number>
    porTitulacion: Record<string, number>
  }
  analisis: {
    actualizado: string
    documentos: number
    preguntas: number
    suficiente: boolean
    aviso: string | null
    conceptos: Concepto[]
    huecos: Hueco[]
    cobertura: { porTerritorio: Record<string, number>; porTitulacion: Record<string, number> }
    esProbabilidad?: boolean
    advertenciaProbabilidad?: string | null
    muestra?: {
      documentos: number
      modelos: number
      convocatorias: number
      territorios: number
      representativa: boolean
      motivoNoRepresentativa: string
      faltantes: string[]
    } | null
    repeticion?: { literal: number; conceptual: number; porcentajeLiteral: number } | null
  } | null
  inteligencia?: {
    ia: IA
    conocimiento: Conocimiento | null
    agente: {
      actualizado: string | null
      hallazgos: number
      propuestas: number
      porTipo: Record<string, number>
      ultimos: { tipo: string; detalle: string }[]
    } | null
  }
  publicacion: {
    publicadas: number
    actualizado: string | null
    cuarentena: number
    aprobadasEnUltimaAuditoria: number
    operaciones: { fecha: string; tipo: string; preguntas: number; motivo: string }[]
  }
}

const datos = resumen as Resumen

const NOMBRES_TAREA: Record<string, string> = {
  generacion: 'Generación de preguntas',
  clasificacion: 'Clasificación de documentos y fragmentos',
  revision: 'Revisión semántica',
  contradicciones: 'Detección de contradicciones',
  originalidad: 'Evaluación de originalidad',
}

function fecha(iso: string | null | undefined) {
  if (!iso) return 'Sin datos'
  const valor = new Date(iso)
  if (Number.isNaN(valor.getTime())) return iso
  return valor.toLocaleString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function fechaCorta(iso: string | null | undefined) {
  if (!iso) return 'Sin datos'
  return iso.slice(0, 10)
}

function porcentaje(valor: number) {
  return `${(valor * 100).toFixed(1)} %`
}

function textoEstadoIA(estado: string | undefined, disponible: boolean) {
  if (estado === 'limitada') return 'Limitada'
  if (estado === 'fallida') return 'Fallida'
  if (estado === 'desactivada') return 'Desactivada'
  return disponible ? 'Disponible' : 'Desactivada'
}

function textoDetalleTarea(tarea: TareaIA) {
  if (!tarea.ejecutada) return tarea.motivo ?? 'Omitida'
  const partes = [`${tarea.exitos} ok`, `${tarea.fallos} fallos`]
  if (tarea.propuestas) partes.push(`${tarea.propuestas} propuestas`)
  if (tarea.clasificados) partes.push(`${tarea.clasificados} clasificados`)
  if (tarea.revisadas) partes.push(`${tarea.revisadas} revisadas`)
  if (tarea.detectadas) partes.push(`${tarea.detectadas} contradicciones`)
  if (tarea.evaluadas) partes.push(`${tarea.evaluadas} evaluadas`)
  return partes.join(' · ')
}

function huellaCorta(valor: string | null | undefined) {
  return valor ? valor.slice(0, 12) : '—'
}

function TablaTerritorios({ datos }: { datos: Record<string, number> }) {
  const filas = Object.entries(datos).sort((a, b) => b[1] - a[1])
  if (filas.length === 0) return <p className="nota">Todavía no hay documentos catalogados por territorio.</p>
  return (
    <div className="tabla-scroll" tabIndex={0}>
      <table className="tabla-examen">
        <caption className="nota">Documentos catalogados por territorio. El total incluye enlaces sin verificar.</caption>
        <thead>
          <tr>
            <th scope="col">Territorio</th>
            <th scope="col">Documentos</th>
          </tr>
        </thead>
        <tbody>
          {filas.map(([territorio, total]) => (
            <tr key={territorio}>
              <th scope="row">{territorio}</th>
              <td>{total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function TablaCobertura({ cobertura }: { cobertura: Cobertura }) {
  return (
    <>
      <p className="nota">
        {cobertura.advertencia} Método: {cobertura.metodoCobertura}.{' '}
        {cobertura.fuenteTemario?.url && (
          <>
            Temario oficial:{' '}
            <a href={cobertura.fuenteTemario.url} target="_blank" rel="noreferrer">
              {cobertura.fuenteTemario.titulo ?? 'Real Decreto 875/2014'}
            </a>
            .
          </>
        )}
      </p>
      <p className="nota">
        Unidades con al menos un hecho comprobado: {cobertura.resumen.unidadesConHechos} de {cobertura.resumen.unidades}.
        Sin hechos: {cobertura.resumen.unidadesSinHechos}. Conceptos con coincidencia léxica:{' '}
        {cobertura.resumen.conceptosCubiertos} de {cobertura.resumen.conceptosTotal}. Ninguna unidad se declara completa.
      </p>
      {cobertura.titulaciones.map((titulacion) => (
        <div key={titulacion.id}>
          <h3>{titulacion.nombre}</h3>
          <p className="nota">
            {titulacion.resumen.conHechos} de {titulacion.resumen.unidades} unidades con hechos;{' '}
            {titulacion.resumen.sinHechos} sin hechos. Conceptos con coincidencia léxica:{' '}
            {titulacion.resumen.conceptosCubiertos} de {titulacion.resumen.conceptosTotal}.
          </p>
          <div className="tabla-scroll" tabIndex={0}>
            <table className="tabla-examen">
              <caption className="nota">
                Cobertura de {titulacion.nombre} según el temario oficial y los hechos comprobados. Las lagunas son
                conceptos del temario sin coincidencia léxica con los hechos de la unidad.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Unidad</th>
                  <th scope="col">Riesgo</th>
                  <th scope="col">Hechos</th>
                  <th scope="col">Cobertura</th>
                  <th scope="col">Lagunas</th>
                  <th scope="col">Fuentes oficiales necesarias</th>
                </tr>
              </thead>
              <tbody>
                {titulacion.unidades.map((unidad) => (
                  <tr key={`${titulacion.id}-${unidad.id}`}>
                    <th scope="row">
                      {unidad.numero ? `${unidad.numero} · ` : ''}
                      {unidad.titulo}
                      <br />
                      <span className="nota">{unidad.id}</span>
                    </th>
                    <td>{unidad.riesgo}</td>
                    <td>{unidad.hechos.length}</td>
                    <td>
                      {unidad.cobertura.nivel}: {unidad.cobertura.conceptosCubiertos}/{unidad.cobertura.conceptosTotal}{' '}
                      conceptos
                      <br />
                      <span className="nota">Completa: no</span>
                    </td>
                    <td>
                      {unidad.lagunas.length === 0
                        ? 'Sin lagunas léxicas; no implica dominio completo.'
                        : unidad.lagunas.map((laguna) => (
                            <div key={laguna}>· {laguna}</div>
                          ))}
                    </td>
                    <td>
                      {unidad.fuentesOficiales.map((fuente) => (
                        <div key={fuente}>· {fuente}</div>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </>
  )
}

function TablaFuentesConocimiento({ fuentes }: { fuentes: NonNullable<Conocimiento['fuentes']> }) {
  return (
    <>
      {fuentes.resumen && (
        <p className="nota">
          Verificación en línea: {fuentes.resumen.verificados} de {fuentes.resumen.total} hechos correctos;{' '}
          {fuentes.resumen.fallidos} fallidos; {fuentes.resumen.documentos} documentos oficiales correctos y{' '}
          {fuentes.resumen.documentosFallidos} fallidos; {fuentes.resumen.modificados} con cambios o incidencias. Un
          hecho solo se usa si la descarga, la huella del documento, la fecha de consolidación, la vigencia, la
          referencia y el fragmento citado coinciden.
        </p>
      )}
      {fuentes.modificadas.length > 0 && (
        <>
          <h3>Fuentes modificadas o con incidencias</h3>
          <ul>
            {fuentes.modificadas.map((fuente) => (
              <li key={fuente.id}>
                <strong>{fuente.id}</strong>: {fuente.motivos.join(' ')}
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla-examen">
          <caption className="nota">
            Fuentes oficiales consultadas por el motor. Cada fila enlaza el documento oficial y muestra las fechas, la
            huella y el resultado de la verificación. Los hechos derivados no son citas literales: indican de qué hechos
            dependen.
          </caption>
          <thead>
            <tr>
              <th scope="col">Hecho</th>
              <th scope="col">Fuente y referencia</th>
              <th scope="col">Fechas</th>
              <th scope="col">Vigencia y verificación</th>
              <th scope="col">Evidencia o derivación</th>
            </tr>
          </thead>
          <tbody>
            {fuentes.resultados.map((resultado) => (
              <tr key={resultado.id}>
                <th scope="row">
                  {resultado.id}
                  <br />
                  <span className="nota">
                    {resultado.origen} · riesgo {resultado.riesgo}
                  </span>
                </th>
                <td>
                  <a href={resultado.url} target="_blank" rel="noreferrer">
                    {resultado.titulo}
                  </a>
                  <br />
                  <span className="nota">
                    {resultado.organismo}. {resultado.referencia}
                    {resultado.localizador ? ` · localizador: ${resultado.localizador}` : ''}
                  </span>
                </td>
                <td>
                  Consolidación: {fechaCorta(resultado.fechaConsolidacion)}
                  {resultado.fechaConsolidacionActual &&
                    resultado.fechaConsolidacionActual !== resultado.fechaConsolidacion &&
                    ` (actual: ${fechaCorta(resultado.fechaConsolidacionActual)})`}
                  <br />
                  Descarga: {fechaCorta(resultado.fechaDescarga)}
                  <br />
                  Consulta: {fechaCorta(resultado.fechaConsulta)}
                  <br />
                  Revisión: {fechaCorta(resultado.fechaRevision)}
                </td>
                <td>
                  {resultado.ok ? 'Verificado' : 'Fallido'} · vigencia: {resultado.estadoVigencia ?? 'desconocida'}
                  <br />
                  <span className="nota">
                    Documento: {huellaCorta(resultado.huellaDocumento)}
                    {resultado.huellaDocumentoActual && resultado.huellaDocumentoActual !== resultado.huellaDocumento
                      ? ` (actual: ${huellaCorta(resultado.huellaDocumentoActual)})`
                      : ''}
                    {resultado.verificadoEl ? ` · verificado el ${resultado.verificadoEl}` : ''}
                  </span>
                  {resultado.motivos.length > 0 && (
                    <ul>
                      {resultado.motivos.map((motivo) => (
                        <li key={motivo}>{motivo}</li>
                      ))}
                    </ul>
                  )}
                </td>
                <td>
                  {resultado.evidencia ? (
                    <details>
                      <summary>Ver texto citado</summary>
                      <p className="nota">{resultado.evidencia}</p>
                      <p className="nota">Huella del fragmento: {huellaCorta(resultado.huellaFragmento)}</p>
                    </details>
                  ) : (
                    <>
                      <span className="nota">{resultado.derivacion ?? 'Sin texto citado.'}</span>
                      {(resultado.dependeDe ?? []).length > 0 && (
                        <p className="nota">Depende de: {(resultado.dependeDe ?? []).join(', ')}</p>
                      )}
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default function Inteligencia() {
  const { archivo, analisis, fuentes, investigacion, publicacion, inteligencia } = datos
  const ia = inteligencia?.ia
  const conocimiento = inteligencia?.conocimiento
  const agente = inteligencia?.agente
  const preguntas = conocimiento?.resumenPreguntas
  const deterministas = preguntas?.deterministas ?? conocimiento?.deterministas ?? 0
  const asistidasIA = preguntas?.asistidasIA ?? conocimiento?.asistidasIA ?? 0
  const aprobadasDeterministas = preguntas?.aprobadasDeterministas ?? conocimiento?.aprobadasDeterministas ?? 0
  const aprobadasIA = preguntas?.aprobadasIA ?? conocimiento?.aprobadasIA ?? 0
  const cuarentena = conocimiento?.rechazadas.length ?? 0
  const motivosCuarentena = conocimiento?.motivosCuarentena ?? preguntas?.motivosCuarentena ?? {}

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Panel del motor' }]} />
      <h1>🛰️ Panel del motor</h1>
      <p className="entrada">
        Este panel muestra lo que el motor de NAUTEMA ha encontrado, comprobado y publicado. No es un
        escaparate: si un dato no existe, aparece como cero o como «sin datos». La web sigue
        funcionando sin conexión y sin cuentas; esta página solo lee un resumen generado en cada
        pasada.
      </p>
      <p className="nota">Resumen actualizado el {datos.actualizado}. Última investigación: {fecha(investigacion.ultima)}.</p>

      <div className="panel-progreso">
        <div>
          <strong>{fuentes.accesibles} de {fuentes.total}</strong>
          <span>fuentes oficiales accesibles ahora</span>
        </div>
        <div>
          <strong>{archivo.documentos}</strong>
          <span>documentos en el archivo nacional</span>
        </div>
        <div>
          <strong>{archivo.parejas}</strong>
          <span>parejas cuestionario y plantilla</span>
        </div>
        <div>
          <strong>{analisis ? analisis.preguntas : 0}</strong>
          <span>preguntas analizadas en {analisis ? analisis.documentos : 0} documentos</span>
        </div>
        <div>
          <strong>{conocimiento ? `${conocimiento.base.comprobados}/${conocimiento.base.total}` : '0/0'}</strong>
          <span>hechos comprobados en línea con fuente oficial</span>
        </div>
        <div>
          <strong>{deterministas} / {asistidasIA}</strong>
          <span>candidatas deterministas / asistidas por IA</span>
        </div>
        <div>
          <strong>{conocimiento ? conocimiento.verificadas : 0}</strong>
          <span>preguntas candidatas que superan el verificador</span>
        </div>
        <div>
          <strong>{cuarentena}</strong>
          <span>candidatas en cuarentena en la última pasada</span>
        </div>
        <div>
          <strong>{publicacion.publicadas}</strong>
          <span>preguntas originales publicadas por el motor</span>
        </div>
      </div>

      <h2>Qué ha hecho el investigador</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla-examen">
          <caption className="nota">Últimas pasadas guardadas. Una pasada con errores de red no actualiza las huellas.</caption>
          <thead>
            <tr>
              <th scope="col">Inicio</th>
              <th scope="col">Fuentes</th>
              <th scope="col">Errores</th>
              <th scope="col">Documentos nuevos</th>
              <th scope="col">Modo</th>
            </tr>
          </thead>
          <tbody>
            {investigacion.ejecuciones.length === 0 && (
              <tr>
                <td colSpan={5}>Todavía no hay ejecuciones registradas.</td>
              </tr>
            )}
            {investigacion.ejecuciones.map((ejecucion) => (
              <tr key={ejecucion.inicio}>
                <td>{fecha(ejecucion.inicio)}</td>
                <td>{ejecucion.fuentes}</td>
                <td>{ejecucion.errores}</td>
                <td>{ejecucion.documentosNuevos}</td>
                <td>{ejecucion.modo === 'completo' ? 'Metadatos y descarga' : 'Solo metadatos'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {fuentes.errores.length > 0 && (
        <>
          <h2>Fuentes con error</h2>
          <p className="nota">
            Se reintentan en cada pasada. Un error de acceso no significa que el portal no exista:
            puede ser un bloqueo, un cambio de dirección o una caída temporal.
          </p>
          <ul>
            {fuentes.errores.map((error) => (
              <li key={error.id}>
                <strong>{error.id}</strong>: {error.error}. Último intento: {fecha(error.intento)}.
              </li>
            ))}
          </ul>
        </>
      )}

      <h2>Cobertura documental</h2>
      <TablaTerritorios datos={archivo.porTerritorio} />
      <p className="nota">
        El archivo tiene {archivo.documentos} documentos catalogados, {archivo.publicables} publicables
        como metadatos y {archivo.rectificadas} parejas con rectificación. «Publicable» significa que se
        puede enlazar y describir; no que se copie el contenido oficial.
      </p>

      <h2>Temas más examinados</h2>
      {!analisis || analisis.documentos === 0 ? (
        <p className="nota">Todavía no hay documentos analizados. Sin denominador no se muestran porcentajes.</p>
      ) : (
        <>
          <p className="nota">
            {analisis.preguntas} preguntas clasificadas en {analisis.documentos} documentos oficiales
            analizados hasta el {analisis.actualizado}. La confianza combina presencia, volumen y
            antigüedad. {analisis.suficiente ? '' : analisis.aviso}
          </p>
          <div className="tabla-scroll" tabIndex={0}>
            <table className="tabla-examen">
              <thead>
                <tr>
                  <th scope="col">Unidad</th>
                  <th scope="col">Preguntas</th>
                  <th scope="col">Documentos</th>
                  <th scope="col">Peso en el examen</th>
                  <th scope="col">Confianza</th>
                </tr>
              </thead>
              <tbody>
                {analisis.conceptos.map((concepto) => (
                  <tr key={concepto.unidadId}>
                    <th scope="row">{concepto.unidadId}</th>
                    <td>{concepto.apariciones}</td>
                    <td>{concepto.documentos}</td>
                    <td>{porcentaje(concepto.coberturaPreguntas)}</td>
                    <td>
                      {concepto.nivel} ({concepto.confianza})
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="nota">
            Estas cifras describen los documentos analizados. No son una predicción de las preguntas
            de la próxima convocatoria ni una garantía de que un tema vaya a aparecer.
          </p>
        </>
      )}

      {analisis && analisis.huecos.length > 0 && (
        <>
          <h2>Huecos del banco propio</h2>
          <p className="nota">
            Compara el peso de una unidad en los exámenes analizados con su peso en el banco de
            NAUTEMA. Una diferencia positiva indica que conviene reforzar esa unidad con contenido
            propio.
          </p>
          <ul>
            {analisis.huecos.map((hueco) => (
              <li key={hueco.unidadId}>
                <strong>{hueco.unidadId}</strong>: {porcentaje(hueco.cuotaExamen)} del examen y{' '}
                {porcentaje(hueco.cuotaBanco)} del banco ({hueco.preguntasBanco} preguntas).
              </li>
            ))}
          </ul>
        </>
      )}

      <h2>Inteligencia artificial</h2>
      {!ia ? (
        <p className="nota">Todavía no hay datos de la integración de IA.</p>
      ) : (
        <>
          <p className="nota">
            Estado: <strong>{textoEstadoIA(ia.estado, ia.disponible)}</strong>.
            {ia.proveedor || ia.modelo
              ? ` Proveedor: ${ia.proveedor ?? 'sin proveedor'} · modelo: ${ia.modelo ?? 'sin modelo'}${
                  ia.urlBaseHost ? ` · host: ${ia.urlBaseHost}` : ''
                }.`
              : ` Motivo: ${ia.motivo ?? 'sin proveedor configurado'}.`}
            {ia.motivo && (ia.proveedor || ia.modelo) ? ` Motivo: ${ia.motivo}.` : ''}
          </p>
          {ia.limites && (
            <p className="nota">
              Límites por ejecución: {ia.limites.maxPeticiones} peticiones, {ia.limites.maxTokensTotales ?? '—'} tokens
              totales, {ia.limites.maxTokens} tokens por respuesta, {ia.limites.maxRespuestaBytes ?? '—'} bytes por
              respuesta y {Math.round((ia.limites.timeoutMs ?? 0) / 1000)} s de espera. La clave nunca se muestra en este panel.
            </p>
          )}
          {ia.consumo && (
            <p className="nota">
              Consumo registrado: {ia.consumo.peticiones} peticiones ({ia.consumo.maxPeticiones ?? '—'} máx.),{' '}
              {ia.consumo.tokensTotales} tokens totales ({ia.consumo.tokensEntrada} de entrada y {ia.consumo.tokensSalida} de
              salida; límite {ia.consumo.maxTokensTotales ?? '—'}), {ia.consumo.errores} errores.
            </p>
          )}
          {ia.tareas && Object.keys(ia.tareas).length > 0 && (
            <div className="tabla-scroll" tabIndex={0}>
              <table className="tabla-examen">
                <caption className="nota">
                  Tareas de IA del pipeline. Solo se ejecutan si hay un proveedor configurado con las variables de
                  entorno; sin proveedor todo sigue por la vía determinista.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Tarea</th>
                    <th scope="col">Estado</th>
                    <th scope="col">Detalle</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(ia.tareas).map(([nombre, tarea]) => (
                    <tr key={nombre}>
                      <th scope="row">{NOMBRES_TAREA[nombre] ?? nombre}</th>
                      <td>{tarea.ejecutada ? 'Ejecutada' : 'Omitida'}</td>
                      <td>{textoDetalleTarea(tarea)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {(ia.errores ?? []).length > 0 && (
            <>
              <h3>Errores de IA registrados</h3>
              <ul>
                {(ia.errores ?? []).map((error, indice) => (
                  <li key={`${error.tarea}-${indice}`}>
                    <strong>{error.tarea}</strong> ({error.codigo}): {error.mensaje}
                  </li>
                ))}
              </ul>
            </>
          )}
          {(ia.advertencias ?? []).length > 0 && (
            <ul>
              {(ia.advertencias ?? []).map((aviso) => (
                <li key={aviso}>{aviso}</li>
              ))}
            </ul>
          )}
          <p className="nota">
            El coste depende del proveedor y del plan contratado. NAUTEMA no supone que haya uso gratuito ilimitado ni
            envía claves al navegador. La IA trabaja solo con hechos comprobados y nunca añade hechos verificados por sí
            misma: las contradicciones y los hechos nuevos quedan como propuestas.
          </p>
        </>
      )}

      <h2>Conocimiento verificado</h2>
      {!conocimiento ? (
        <p className="nota">Todavía no hay una pasada de conocimiento registrada.</p>
      ) : (
        <>
          <p className="nota">
            {conocimiento.base.comprobados} de {conocimiento.base.total} hechos están comprobados tras verificar en línea
            las fuentes oficiales. {conocimiento.base.derivados ?? 0} son fórmulas derivadas (no citas literales) y{' '}
            {conocimiento.base.literales ?? 0} son hechos literales. Hechos nuevos en esta actualización:{' '}
            {conocimiento.nuevos ?? conocimiento.base.nuevos ?? 0}; sustituidos: {conocimiento.sustituidos ?? conocimiento.base.sustituidos ?? 0}.
          </p>
          {conocimiento.base.verificacionEnLinea && (
            <p className="nota">
              Verificación en línea: {conocimiento.base.verificacionEnLinea.verificados} hechos verificados,{' '}
              {conocimiento.base.verificacionEnLinea.fallidos} fallidos, {conocimiento.base.verificacionEnLinea.documentos}{' '}
              documentos oficiales correctos y {conocimiento.base.verificacionEnLinea.modificados} con cambios o
              incidencias.
            </p>
          )}
          <div className="panel-progreso">
            <div>
              <strong>{conocimiento.candidatas}</strong>
              <span>candidatas totales ({conocimiento.descartadas} descartadas en generación)</span>
            </div>
            <div>
              <strong>{deterministas}</strong>
              <span>candidatas deterministas</span>
            </div>
            <div>
              <strong>{asistidasIA}</strong>
              <span>candidatas asistidas por IA</span>
            </div>
            <div>
              <strong>{aprobadasDeterministas}</strong>
              <span>aprobadas deterministas</span>
            </div>
            <div>
              <strong>{aprobadasIA}</strong>
              <span>aprobadas asistidas por IA</span>
            </div>
            <div>
              <strong>{conocimiento.niveles?.A ?? 0}</strong>
              <span>nivel A (la IA nunca alcanza nivel A)</span>
            </div>
            <div>
              <strong>{conocimiento.niveles?.B ?? 0}</strong>
              <span>nivel B</span>
            </div>
            <div>
              <strong>{conocimiento.niveles?.C ?? 0}</strong>
              <span>nivel C o cuarentena</span>
            </div>
          </div>
          <p className="nota">
            Recuentos, no probabilidades: estas cifras son el resultado de la última pasada del verificador determinista
            sobre preguntas candidatas; no representan probabilidad de aparición en examen. La publicación automática
            está desactivada: nada de esto llega al banco visible sin revisión y publicación manual.
          </p>
          {Object.keys(motivosCuarentena).length > 0 && (
            <>
              <h3>Motivos de cuarentena</h3>
              <ul>
                {Object.entries(motivosCuarentena).map(([motivo, total]) => (
                  <li key={motivo}>
                    <strong>{motivo}</strong>: {total}
                  </li>
                ))}
              </ul>
            </>
          )}
          {conocimiento.rechazadas.length > 0 && (
            <>
              <h3>Preguntas rechazadas (cuarentena)</h3>
              <ul>
                {conocimiento.rechazadas.map((rechazada) => (
                  <li key={rechazada.id}>
                    <strong>{rechazada.id}</strong> ({rechazada.origenGeneracion ?? 'determinista'}
                    {rechazada.modeloIA ? ` · ${rechazada.modeloIA}` : ''}): {rechazada.motivos.join(' ')}
                  </li>
                ))}
              </ul>
            </>
          )}
          {conocimiento.propuestasIA && (conocimiento.propuestasIA.contradicciones.length > 0 || conocimiento.propuestasIA.propuestasHechos.length > 0) && (
            <p className="nota">
              Propuestas de IA pendientes de comprobar: {conocimiento.propuestasIA.contradicciones.length} contradicciones y{' '}
              {conocimiento.propuestasIA.propuestasHechos.length} hechos nuevos. {conocimiento.propuestasIA.nota}
            </p>
          )}
        </>
      )}

      <h2>Cobertura por titulación y unidad</h2>
      {!conocimiento?.cobertura ? (
        <p className="nota">Todavía no hay matriz de cobertura calculada.</p>
      ) : (
        <TablaCobertura cobertura={conocimiento.cobertura} />
      )}

      <h2>Fuentes de conocimiento consultables</h2>
      {!conocimiento?.fuentes ? (
        <p className="nota">Todavía no hay fuentes de conocimiento verificadas.</p>
      ) : (
        <TablaFuentesConocimiento fuentes={conocimiento.fuentes} />
      )}

      <h2>Muestras e historial</h2>
      {conocimiento?.muestras && (
        <p className="nota">
          Muestra de la pasada de conocimiento: {conocimiento.muestras.bancoConsultado} enunciados del banco usados para
          detectar duplicados; {conocimiento.muestras.hechosBase} hechos en la base ({conocimiento.muestras.hechosComprobados}{' '}
          comprobados); {conocimiento.muestras.preguntasDeterministas} candidatas deterministas y{' '}
          {conocimiento.muestras.preguntasIA} asistidas por IA; {conocimiento.muestras.fragmentosClasificacion} fragmentos
          disponibles para clasificación. Son recuentos de muestra, no probabilidades.
        </p>
      )}
      {analisis?.muestra && (
        <p className="nota">
          Muestra de análisis documental: {analisis.muestra.documentos} documentos, {analisis.muestra.modelos} modelos,{' '}
          {analisis.muestra.convocatorias} convocatorias y {analisis.muestra.territorios} territorios. No es representativa de
          todo el Estado. {analisis.muestra.faltantes.join(' ')}
        </p>
      )}
      {analisis?.repeticion && (
        <p className="nota">
          Repetición literal entre documentos: {analisis.repeticion.literal} preguntas. Repetición con los mismos valores:{' '}
          {analisis.repeticion.conceptual}.
        </p>
      )}

      <h2>Agente investigador</h2>
      {!agente ? (
        <p className="nota">Todavía no hay un análisis del agente.</p>
      ) : (
        <>
          <p className="nota">
            Último análisis: {fecha(agente.actualizado)}. {agente.hallazgos} hallazgos y {agente.propuestas}{' '}
            propuestas con su evidencia. El agente no ejecuta órdenes encontradas en páginas externas.
          </p>
          {agente.ultimos.length > 0 && (
            <div className="tabla-scroll" tabIndex={0}>
              <table className="tabla-examen">
                <thead>
                  <tr>
                    <th scope="col">Tipo</th>
                    <th scope="col">Detalle</th>
                  </tr>
                </thead>
                <tbody>
                  {agente.ultimos.map((hallazgo) => (
                    <tr key={`${hallazgo.tipo}-${hallazgo.detalle}`}>
                      <td>{hallazgo.tipo}</td>
                      <td>{hallazgo.detalle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <h2>Publicación automática</h2>
      <p className="nota">
        Solo se publican preguntas originales que superan el verificador determinista y que se publican de forma manual
        con el comando correspondiente. La publicación automática sigue desactivada: las preguntas de nivel A tampoco se
        publican solas y las asistidas por IA nunca alcanzan el nivel A. Todo lo demás queda en cuarentena y no se muestra
        al estudiante.
      </p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla-examen">
          <thead>
            <tr>
              <th scope="col">Fecha</th>
              <th scope="col">Tipo</th>
              <th scope="col">Preguntas</th>
              <th scope="col">Motivo</th>
            </tr>
          </thead>
          <tbody>
            {publicacion.operaciones.length === 0 && (
              <tr>
                <td colSpan={4}>Todavía no hay publicaciones automáticas.</td>
              </tr>
            )}
            {publicacion.operaciones.map((operacion) => (
              <tr key={`${operacion.fecha}-${operacion.tipo}`}>
                <td>{fecha(operacion.fecha)}</td>
                <td>{operacion.tipo === 'reversion' ? 'Reversión' : 'Publicación'}</td>
                <td>{operacion.preguntas}</td>
                <td>{operacion.motivo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Límites de esta página</h2>
      <ul className="lista-limites">
        <li>No hay frecuencias de preguntas por comunidad: la mayoría de portales solo publican enlaces o plantillas.</li>
        <li>Los documentos oficiales no se copian: se enlazan y se describen con sus metadatos.</li>
        <li>La generación determinista usa hechos comprobados y plantillas; la IA es opcional y no inventa normativa ni datos de seguridad.</li>
        <li>La cobertura por unidad es una estimación léxica: tener hechos en una unidad no demuestra dominio completo del temario.</li>
        <li>Tu progreso y tus resultados no salen de tu navegador. El motor no recibe datos de estudiantes.</li>
      </ul>
      <p className="nota">
        Puedes revisar el método, las fuentes y la licencia en la{' '}
        <Link to="/metodologia">página de metodología</Link>. El archivo completo de exámenes está en{' '}
        <Link to="/historico">Exámenes oficiales</Link>.
      </p>
    </>
  )
}
