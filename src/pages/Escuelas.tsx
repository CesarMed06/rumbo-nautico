import { useState } from 'react'
import Miga from '../components/Miga'
import { avisoCentros, registrosCentros } from '../data/escuelas'
import type { TipoRegistro } from '../data/escuelas'

const TODAS = 'Todas'

function etiquetaTipo(tipo: TipoRegistro) {
  if (tipo === 'escuelas') return 'Registro de escuelas'
  if (tipo === 'practicas') return 'Escuelas de prácticas'
  if (tipo === 'federaciones') return 'Federaciones'
  return 'Sin listado público'
}

export default function Escuelas() {
  const [comunidad, setComunidad] = useState(TODAS)
  const [tipo, setTipo] = useState(TODAS)

  const comunidades = Array.from(new Set(registrosCentros.map((registro) => registro.comunidad)))
  const filtrados = registrosCentros.filter(
    (registro) =>
      (comunidad === TODAS || registro.comunidad === comunidad) &&
      (tipo === TODAS || registro.tipo === tipo)
  )

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Centros y prácticas' }]} />
      <h1>🏫 Centros, prácticas y registros oficiales</h1>
      <p className="entrada">
        NAUTEMA no es una escuela ni tramita matrículas. Este directorio te lleva al registro oficial
        de cada comunidad para que compruebes qué centros están autorizados antes de pagar.
      </p>

      <div className="aviso">
        <strong>No inventamos escuelas</strong>
        <p>{avisoCentros}</p>
      </div>

      <div className="config">
        <div className="config-grupo">
          <label className="campo">
            <span>Comunidad</span>
            <select value={comunidad} onChange={(evento) => setComunidad(evento.target.value)}>
              <option value={TODAS}>Todas</option>
              {comunidades.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="config-grupo">
          <label className="campo">
            <span>Tipo de registro</span>
            <select value={tipo} onChange={(evento) => setTipo(evento.target.value)}>
              <option value={TODAS}>Todos</option>
              <option value="escuelas">Escuelas</option>
              <option value="practicas">Prácticas</option>
              <option value="sin-registro">Sin listado público</option>
            </select>
          </label>
        </div>
      </div>

      <p className="nota">
        {filtrados.length} {filtrados.length === 1 ? 'registro' : 'registros'}. Última comprobación:
        9 de diciembre de 2026.
      </p>

      <ul className="lista-territorios">
        {filtrados.map((registro) => (
          <li key={registro.id} className="tarjeta-territorio">
            <div className="historico-cabecera">
              <strong>{registro.comunidad}</strong>
              <span className={`estado-archivo ${registro.tipo === 'sin-registro' ? 'sin-archivo' : 'publicado'}`}>
                {etiquetaTipo(registro.tipo)}
              </span>
            </div>
            <p>{registro.nombre}</p>
            <p className="nota">{registro.nota}</p>
            <p className="nota">Comprobado: {registro.comprobado}</p>
            {registro.url ? (
              <a className="boton-secundario" href={registro.url} target="_blank" rel="noreferrer">
                Abrir el registro oficial ↗
              </a>
            ) : (
              <p className="nota">
                No hay un listado público localizado. Consulta el portal de tu comunidad en el
                archivo de exámenes.
              </p>
            )}
          </li>
        ))}
      </ul>

      <h2>Cómo comprobar un centro</h2>
      <ol className="lista-teoria">
        <li>Entra en el registro oficial de tu comunidad, no en un anuncio.</li>
        <li>Comprueba que el centro sigue autorizado para la titulación y la práctica que quieres.</li>
        <li>Pide el precio por escrito, las horas y el número máximo de alumnos por práctica.</li>
        <li>Confirma que el centro expide la licencia o tramita el título con la administración.</li>
        <li>Guarda el resguardo de pago y el contrato de formación.</li>
      </ol>

      <p className="nota">
        Si un registro oficial no está disponible, no significa que no existan escuelas: significa que
        la administración no publica un listado. En ese caso, consulta su portal o su sede electrónica.
      </p>
    </>
  )
}
