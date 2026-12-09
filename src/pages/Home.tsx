import { Link } from 'react-router-dom'
import { estadoTitulacion, titulaciones } from '../data/titulaciones'
import { TOTAL_PREGUNTAS } from '../data/preguntas/contador'

export default function Home() {
  return (
    <>
      <section className="portada">
        <p className="etiqueta-portada">NAUTEMA · Academia Náutica Digital</p>
        <h1>Aprende náutica. Navega con criterio.</h1>
        <p className="entrada">
          De la Licencia de Navegación a Capitán de Yate: teoría clara, {TOTAL_PREGUNTAS} preguntas
          con la explicación de cada respuesta, simulacros con formato oficial y un archivo de
          exámenes de toda España. Gratis, sin cuenta y sin anuncios.
        </p>
        <div className="acciones">
          <a className="boton" href="#titulos">
            Elegir mi título
          </a>
          <Link className="boton-secundario" to="/practica">
            Practicar al azar
          </Link>
          <Link className="boton-secundario" to="/buscar">
            Buscar en todo el temario
          </Link>
        </div>
      </section>

      <section id="titulos">
        <h2>¿Qué título quieres preparar?</h2>
        <p className="nota">
          Cinco titulaciones con teoría y progreso propio. El PER y el PNB están completos; PY y CY
          ya tienen sus dos módulos oficiales y un banco inicial que sigue creciendo.
        </p>
        <div className="rejilla">
          {titulaciones.map((titulo) => (
            <Link
              key={titulo.id}
              to={`/titulacion/${titulo.id}`}
              className={titulo.id === 'per' ? 'tarjeta destacada' : 'tarjeta'}
            >
              <div className="tarjeta-cabecera">
                <h3>{titulo.nombre}</h3>
                <span className={titulo.estado === 'completa' ? 'estado activo' : 'estado'}>
                  {estadoTitulacion(titulo.id)}
                </span>
              </div>
              <p>{titulo.descripcion}</p>
              <span className="dato">{titulo.examen}</span>
              <span className="tarjeta-accion">
                {titulo.estado === 'guia' ? 'Ver la guía' : `Empezar por el ${titulo.corto}`} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="como-funciona">
        <h2>Cómo funciona</h2>
        <ol className="pasos">
          <li>
            <span className="paso-numero">1</span>
            <div>
              <strong>Elige tu título</strong>
              <p>Cada titulación tiene sus límites, su examen y su progreso por separado.</p>
            </div>
          </li>
          <li>
            <span className="paso-numero">2</span>
            <div>
              <strong>Estudia la teoría</strong>
              <p>Unidades cortas, con tablas, ejemplos y la opción de escucharlas en voz alta.</p>
            </div>
          </li>
          <li>
            <span className="paso-numero">3</span>
            <div>
              <strong>Haz tests sin límite</strong>
              <p>
                Elige cuántas preguntas, cómo corregirlas y evita las que ya has visto. Repite solo
                las falladas.
              </p>
            </div>
          </li>
          <li>
            <span className="paso-numero">4</span>
            <div>
              <strong>Comprueba con el simulacro</strong>
              <p>
                Mismo número de preguntas, mismo tiempo y mismos criterios que el examen oficial, y
                examen histórico para comparar.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section>
        <h2>Todo lo que puedes hacer</h2>
        <div className="rejilla">
          <Link className="tarjeta" to="/practica">
            <h3>🎲 Práctica libre</h3>
            <p>
              Tandas de preguntas al azar de todo el temario, sin decirte de qué unidad vienen.
              Configuras la cantidad, la corrección y si evitas las vistas.
            </p>
            <span className="tarjeta-accion">Empezar una tanda →</span>
          </Link>
          <Link className="tarjeta" to="/historico">
            <h3>📚 Exámenes oficiales</h3>
            <p>
              Archivo nacional por comunidad, año, convocatoria, titulación y modelo. Enlaces
              directos a los documentos originales.
            </p>
            <span className="tarjeta-accion">Ver el archivo →</span>
          </Link>
          <Link className="tarjeta" to="/atribuciones">
            <h3>🧭 Atribuciones y cursos</h3>
            <p>
              Qué permite cada título, la habilitación de vela, la ampliación a 24 metros, la radio,
              las habilitaciones anejas y el PPER.
            </p>
            <span className="tarjeta-accion">Consultar la guía →</span>
          </Link>
          <Link className="tarjeta" to="/escuelas">
            <h3>🏫 Centros y prácticas</h3>
            <p>
              Registros oficiales de escuelas y federaciones de cada comunidad, con la fecha de
              comprobación y el estado del listado.
            </p>
            <span className="tarjeta-accion">Abrir el directorio →</span>
          </Link>
          <Link className="tarjeta" to="/herramientas">
            <h3>🧰 Herramientas</h3>
            <p>
              Calculadora de velocidad, tiempo y distancia, conversor de unidades y corrección
              total.
            </p>
            <span className="tarjeta-accion">Abrir las calculadoras →</span>
          </Link>
          <Link className="tarjeta" to="/progreso">
            <h3>📈 Mi progreso</h3>
            <p>
              Historial de intentos, acierto medio, resultados por unidad y simulacros aprobados.
              Solo en tu dispositivo.
            </p>
            <span className="tarjeta-accion">Ver mi progreso →</span>
          </Link>
          <Link className="tarjeta" to="/repaso">
            <h3>🔁 Repaso y favoritas</h3>
            <p>
              Vuelve a las preguntas que fallaste y guarda las que quieras repasar. Con un plan
              sencillo según la fecha de tu examen.
            </p>
            <span className="tarjeta-accion">Abrir el repaso →</span>
          </Link>
          <Link className="tarjeta" to="/glosario">
            <h3>📖 Glosario</h3>
            <p>Definiciones claras de los términos que más se repiten en el temario y los exámenes.</p>
            <span className="tarjeta-accion">Consultar términos →</span>
          </Link>
          <Link className="tarjeta" to="/buscar">
            <h3>🔎 Buscador global</h3>
            <p>Busca un concepto en la teoría, las preguntas y el glosario a la vez.</p>
            <span className="tarjeta-accion">Buscar un concepto →</span>
          </Link>
        </div>
      </section>

      <section>
        <h2>Sin letra pequeña</h2>
        <ul className="ventajas">
          <li>
            <strong>Sin límites.</strong> Haz todos los tests y simulacros que quieras.
          </li>
          <li>
            <strong>Sin cuenta.</strong> Tu progreso se queda en tu dispositivo.
          </li>
          <li>
            <strong>Sin trampas.</strong> Ni anuncios, ni contenido premium, ni exámenes inventados.
          </li>
          <li>
            <strong>Sin coste.</strong> Sin APIs de pago ni servicios que generen gastos mensuales.
          </li>
        </ul>
      </section>
    </>
  )
}
