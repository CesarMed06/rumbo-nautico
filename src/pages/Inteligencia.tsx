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
    ia: {
      disponible: boolean
      proveedor: string | null
      modelo: string | null
      motivo: string | null
      limites: { maxTokens: number; maxPeticiones: number; timeoutMs: number } | null
    }
    conocimiento: {
      base: { total: number; comprobados: number; porEstado: Record<string, number>; porRiesgo: Record<string, number> }
      candidatas: number
      descartadas: number
      verificadas: number
      rechazadas: { id: string; motivos: string[] }[]
      motivos: string[]
      niveles: { A: number; B: number; C: number }
      publicacionAutomatica: boolean
    } | null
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

function fecha(iso: string | null) {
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

function porcentaje(valor: number) {
  return `${(valor * 100).toFixed(1)} %`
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

export default function Inteligencia() {
  const { archivo, analisis, fuentes, investigacion, publicacion, inteligencia } = datos
  const ia = inteligencia?.ia
  const conocimiento = inteligencia?.conocimiento
  const agente = inteligencia?.agente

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
          <strong>{publicacion.publicadas}</strong>
          <span>preguntas originales publicadas por el motor</span>
        </div>
        <div>
          <strong>{publicacion.cuarentena}</strong>
          <span>preguntas en cuarentena en la última auditoría</span>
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
          {analisis.muestra && (
            <p className="nota">
              Muestra: {analisis.muestra.documentos} documentos, {analisis.muestra.convocatorias} convocatorias y{' '}
              {analisis.muestra.territorios} territorios. No es representativa de todo el Estado.{' '}
              {analisis.muestra.faltantes.join(' ')}
            </p>
          )}
          {analisis.repeticion && (
            <p className="nota">
              Repetición literal entre documentos: {analisis.repeticion.literal} preguntas. Repetición con los mismos
              valores: {analisis.repeticion.conceptual}.
            </p>
          )}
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
      {ia?.disponible ? (
        <p className="nota">
          Proveedor activo: <strong>{ia.proveedor}</strong> · modelo <strong>{ia.modelo}</strong>. Límites de esta
          ejecución: {ia.limites?.maxPeticiones ?? 0} peticiones, {ia.limites?.maxTokens ?? 0} tokens de salida y{' '}
          {Math.round((ia.limites?.timeoutMs ?? 0) / 1000)} s por petición.
        </p>
      ) : (
        <p className="nota">
          No hay ningún proveedor de IA configurado. El motor funciona igual con reglas y cálculos. Motivo: {ia?.motivo ?? 'sin proveedor'}.
        </p>
      )}
      <p className="nota">
        El coste depende del proveedor y del plan contratado. NAUTEMA no supone que haya uso gratuito ilimitado ni
        envía claves al navegador.
      </p>

      <h2>Conocimiento verificado</h2>
      {!conocimiento ? (
        <p className="nota">Todavía no hay una pasada de conocimiento registrada.</p>
      ) : (
        <>
          <p className="nota">
            {conocimiento.base.comprobados} de {conocimiento.base.total} hechos están comprobados. Cada hecho exige
            fuente oficial, referencia exacta y un fragmento citado. Un hecho pendiente no se usa para generar.
          </p>
          <div className="panel-progreso">
            <div>
              <strong>{conocimiento.candidatas}</strong>
              <span>preguntas candidatas generadas con hechos</span>
            </div>
            <div>
              <strong>{conocimiento.verificadas}</strong>
              <span>preguntas que superan el verificador</span>
            </div>
            <div>
              <strong>{conocimiento.niveles?.A ?? 0}</strong>
              <span>candidatas de nivel A (cálculo comprobable)</span>
            </div>
            <div>
              <strong>{conocimiento.niveles?.C ?? 0}</strong>
              <span>en cuarentena</span>
            </div>
          </div>
          {conocimiento.rechazadas.length > 0 && (
            <ul>
              {conocimiento.rechazadas.map((rechazada) => (
                <li key={rechazada.id}>
                  <strong>{rechazada.id}</strong>: {rechazada.motivos.join(' ')}
                </li>
              ))}
            </ul>
          )}
          <p className="nota">
            La publicación automática está desactivada. Ninguna de estas candidatas llega al banco visible sin el paso
            manual de publicación.
          </p>
        </>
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
        Solo se publican preguntas originales cuya tarjeta de conocimiento está revisada y que
        superan el auditor: estructura, fuente verificable, recálculo con semilla y ausencia de
        duplicados. Todo lo demás queda en cuarentena y no se muestra al estudiante.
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
        <li>La generación usa tarjetas de conocimiento revisadas; no inventa normativa ni datos de seguridad.</li>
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
