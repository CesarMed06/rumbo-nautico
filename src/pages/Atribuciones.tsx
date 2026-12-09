import { Link } from 'react-router-dom'
import Miga from '../components/Miga'
import {
  ampliacionNavegacion,
  avisoAtribuciones,
  cursosRadio,
  fichasAtribuciones,
  habilitacionVela,
  habilitacionesAnejas,
  otrosCursos,
  pper,
} from '../data/atribuciones'

export default function Atribuciones() {
  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Atribuciones y formación adicional' }]} />
      <h1>🧭 Atribuciones y formación adicional</h1>
      <p className="entrada">
        Qué puedes hacer con cada título, qué ampliaciones existen y qué formación adicional tiene
        sentido. Separamos las atribuciones legales de los cursos que solo mejoran tu preparación.
      </p>

      <div className="aviso">
        <strong>No todo es un «extra» intercambiable</strong>
        <p>
          La vela, las prácticas de navegación, los cursos de radio y las habilitaciones anejas son
          cosas distintas. Cada una tiene sus horas, sus requisitos y sus efectos. Un curso voluntario
          no amplía las atribuciones del título.
        </p>
      </div>

      <nav className="indice" aria-label="Contenido de la guía">
        <strong>En esta guía</strong>
        <ol>
          <li><a href="#titulos">Atribuciones por título</a></li>
          <li><a href="#vela">Habilitación de vela</a></li>
          <li><a href="#navegacion">Ampliación de navegación del PER</a></li>
          <li><a href="#radio">Radiocomunicaciones</a></li>
          <li><a href="#anejas">Habilitaciones anejas</a></li>
          <li><a href="#pper">Patrón Profesional (PPER)</a></li>
          <li><a href="#otros">Otros cursos útiles</a></li>
        </ol>
      </nav>

      <section id="titulos">
        <h2>Atribuciones por título</h2>
        {fichasAtribuciones.map((ficha) => (
          <article key={ficha.id} id={ficha.id} className="ficha-atribuciones">
            <h3>{ficha.nombre}</h3>
            <div className="rejilla-dos">
              <div>
                <h4>Atribuciones básicas</h4>
                <ul className="lista-teoria">
                  {ficha.basicas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Atribuciones complementarias</h4>
                <ul className="lista-teoria">
                  {ficha.complementarias.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p><strong>Prácticas:</strong> {ficha.practicas}</p>
            <p><strong>Radio:</strong> {ficha.radio}</p>
            <p className="fuente">Fuente: {ficha.fuente}</p>
            <Link className="boton-secundario" to={`/titulacion/${ficha.id}`}>
              Ver el temario o la guía
            </Link>
          </article>
        ))}
      </section>

      <section id="vela">
        <h2>Habilitación de vela</h2>
        <p>{habilitacionVela.resumen}</p>
        <div className="tabla-scroll" tabIndex={0}>
          <table className="tabla-examen">
            <thead>
              <tr>
                <th scope="col">Supuesto</th>
                <th scope="col">Horas</th>
              </tr>
            </thead>
            <tbody>
              {habilitacionVela.horas.map((fila) => (
                <tr key={fila.supuesto}>
                  <th scope="row">{fila.supuesto}</th>
                  <td>{fila.horas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="lista-teoria">
          {habilitacionVela.notas.map((nota) => (
            <li key={nota}>{nota}</li>
          ))}
        </ul>
        <p className="fuente">Fuente: {habilitacionVela.fuente}</p>
      </section>

      <section id="navegacion">
        <h2>{ampliacionNavegacion.titulo}</h2>
        <p>{ampliacionNavegacion.resumen}</p>
        <ul className="lista-teoria">
          {ampliacionNavegacion.condiciones.map((condicion) => (
            <li key={condicion}>{condicion}</li>
          ))}
        </ul>
        <p><strong>Prácticas:</strong> {ampliacionNavegacion.practicas}</p>
        <div className="aviso">
          <strong>Ojo con el nombre</strong>
          <p>{ampliacionNavegacion.aviso}</p>
        </div>
        <p className="fuente">Fuente: {ampliacionNavegacion.fuente}</p>
      </section>

      <section id="radio">
        <h2>Formación de radiocomunicaciones</h2>
        <div className="tabla-scroll" tabIndex={0}>
          <table className="tabla-examen">
            <thead>
              <tr>
                <th scope="col">Curso</th>
                <th scope="col">Horas</th>
                <th scope="col">Obligatorio</th>
                <th scope="col">Alcance</th>
              </tr>
            </thead>
            <tbody>
              {cursosRadio.map((curso) => (
                <tr key={curso.nombre}>
                  <th scope="row">{curso.nombre}</th>
                  <td>{curso.horas}</td>
                  <td>{curso.obligatorio}</td>
                  <td>{curso.alcance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="nota">
          El curso del PNB no sustituye al de corto alcance que exigen el PER, el PY y el CY. El de
          largo alcance es una alternativa voluntaria, no un requisito adicional.
        </p>
      </section>

      <section id="anejas">
        <h2>{habilitacionesAnejas.titulo}</h2>
        <p>{habilitacionesAnejas.resumen}</p>
        <h3>Qué permiten</h3>
        <ul className="lista-teoria">
          {habilitacionesAnejas.actividades.map((actividad) => (
            <li key={actividad}>{actividad}</li>
          ))}
        </ul>
        <h3>Qué exigen</h3>
        <ul className="lista-teoria">
          {habilitacionesAnejas.requisitos.map((requisito) => (
            <li key={requisito}>{requisito}</li>
          ))}
        </ul>
        <div className="aviso">
          <strong>No es una licencia profesional general</strong>
          <p>{habilitacionesAnejas.aviso}</p>
        </div>
        <p className="fuente">Fuente: {habilitacionesAnejas.fuente}</p>
      </section>

      <section id="pper">
        <h2>{pper.titulo}</h2>
        <p>{pper.resumen}</p>
        <h3>Requisitos</h3>
        <ul className="lista-teoria">
          {pper.requisitos.map((requisito) => (
            <li key={requisito}>{requisito}</li>
          ))}
        </ul>
        <h3>Atribuciones</h3>
        <ul className="lista-teoria">
          {pper.atribuciones.map((atribucion) => (
            <li key={atribucion}>{atribucion}</li>
          ))}
        </ul>
        <div className="aviso">
          <strong>No lo confundas con Patrón de Yate</strong>
          <p>{pper.aviso}</p>
        </div>
        <p className="fuente">Fuente: {pper.fuente}</p>
      </section>

      <section id="otros">
        <h2>Otros cursos útiles</h2>
        <p className="nota">
          Esta formación mejora tu preparación, pero no cambia las atribuciones legales del título.
        </p>
        <div className="tabla-scroll" tabIndex={0}>
          <table className="tabla-examen">
            <thead>
              <tr>
                <th scope="col">Curso</th>
                <th scope="col">Tipo</th>
                <th scope="col">Valor práctico</th>
              </tr>
            </thead>
            <tbody>
              {otrosCursos.map((curso) => (
                <tr key={curso.nombre}>
                  <th scope="row">{curso.nombre}</th>
                  <td>{curso.tipo}</td>
                  <td>{curso.valor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="nota">{avisoAtribuciones}</p>
      <p className="fuente">
        Fuente principal: Real Decreto 875/2014 (BOE-A-2014-10344), arts. 8, 9, 18, 19, 34–36 y
        anexos III–VI; Real Decreto 269/2022, art. 93 (PPER).
      </p>
    </>
  )
}
