import { Link } from 'react-router-dom'
import Miga from '../components/Miga'
import { TOTAL_PREGUNTAS } from '../data/preguntas/contador'
import { ULTIMA_COMPROBACION_TERRITORIOS } from '../data/territorios'

export default function Metodologia() {
  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Metodología, fuentes y privacidad' }]} />
      <h1>Metodología, fuentes y privacidad</h1>
      <p className="entrada">
        Qué es NAUTEMA, de dónde sale el contenido, cómo se mantiene y qué hace con tus datos. Sin
        letra pequeña.
      </p>

      <section className="teoria">
        <h2>Qué es NAUTEMA</h2>
        <p>
          Una academia digital gratuita para preparar las titulaciones náuticas de recreo de España.
          No es una escuela, no expide títulos y no tramita matrículas. Es material de estudio y un
          archivo de enlaces oficiales.
        </p>
        <p>
          El banco tiene {TOTAL_PREGUNTAS} preguntas propias, con cuatro explicaciones por pregunta.
          La teoría se organiza por unidades y por módulos oficiales. Los simulacros usan las reglas
          del Real Decreto 875/2014.
        </p>
      </section>

      <section className="teoria">
        <h2>Fuentes</h2>
        <ul className="lista-teoria">
          <li>Real Decreto 875/2014, titulaciones náuticas de recreo (BOE-A-2014-10344).</li>
          <li>Real Decreto 339/2021, equipo de seguridad de embarcaciones de recreo.</li>
          <li>Real Decreto 269/2022, art. 93, Patrón Profesional de Embarcaciones de Recreo.</li>
          <li>RIPA, Reglamento Internacional para Prevenir Abordajes.</li>
          <li>Instituto Hidrográfico de la Marina y Real Instituto y Observatorio de la Armada.</li>
          <li>AEMET, partes y avisos marítimos.</li>
          <li>Portales oficiales de las comunidades autónomas y de la Dirección General de la Marina Mercante.</li>
        </ul>
        <p className="nota">
          Cada pregunta cita su fuente y su unidad. Las etiquetas del tipo «Examen oficial PER,
          Andalucía 2026 · UT6» indican la convocatoria de referencia, no que la pregunta sea copiada
          de ese examen.
        </p>
      </section>

      <section className="teoria">
        <h2>Exámenes históricos</h2>
        <p>
          Los exámenes históricos son documentos de las administraciones. NAUTEMA enlaza el original;
          no los copia ni los presenta como propios. Cuando una comunidad no publica un archivo, se
          indica y se enlaza su portal. La última comprobación territorial es del{' '}
          {ULTIMA_COMPROBACION_TERRITORIOS}.
        </p>
        <p>
          Un simulacro de NAUTEMA no es un examen oficial. Se genera con nuestro banco y las reglas
          oficiales, y así se indica en cada pantalla.
        </p>
      </section>

      <section className="teoria">
        <h2>Privacidad y almacenamiento local</h2>
        <ul className="lista-teoria">
          <li>No hay cuentas, registro obligatorio ni inicio de sesión.</li>
          <li>No hay publicidad ni analítica de terceros dentro de la aplicación.</li>
          <li>El progreso, las mejores marcas, las sesiones, las favoritas y el plan de estudio se guardan en el localStorage de tu navegador.</li>
          <li>Puedes descargar una copia y restaurarla en otro navegador cuando quieras.</li>
          <li>Borrar los datos del navegador borra el progreso si no tienes copia.</li>
          <li>El alojamiento puede registrar metadatos técnicos de las peticiones, como cualquier web.</li>
        </ul>
        <p>
          La aplicación funciona sin conexión después de la primera visita. El service worker guarda
          los archivos necesarios en tu navegador.
        </p>
      </section>

      <section className="teoria">
        <h2>Licencias</h2>
        <p>
          El código usa <strong>MIT</strong> y el contenido original (teoría, preguntas y
          explicaciones) usa <strong>CC BY-NC-SA 4.0</strong>. La licencia MIT permite reutilizar el
          código con atribución. La licencia CC BY-NC-SA permite compartir y adaptar el contenido sin
          uso comercial, con atribución y con la misma licencia.
        </p>
        <p>
          Los documentos oficiales enlazados no están cubiertos por estas licencias: pertenecen a sus
          administraciones. Las marcas y nombres de terceros también quedan fuera.
        </p>
        <p className="nota">
          La licencia se documenta en los archivos LICENSE y LICENSE-CONTENIDO.md del repositorio.
          No se aplica a documentos de terceros.
        </p>
      </section>

      <section className="teoria">
        <h2>Mantenimiento</h2>
        <p>
          GitHub Actions comprueba cada semana las fuentes normativas y los portales de exámenes.
          Detecta cambios, enlaces rotos y documentos nuevos, y abre una incidencia. No publica
          preguntas automáticamente: las propuestas pasan por revisión y por el validador.
        </p>
        <p>
          TypeScript, el validador del banco, los tests y el build se ejecutan en cada cambio. La
          comprobación de accesibilidad y las pruebas de navegador se ejecutan en la integración
          continua.
        </p>
      </section>

      <section className="teoria">
        <h2>Aviso</h2>
        <p>
          Material de estudio no oficial. Prevalece siempre la normativa vigente y el criterio de la
          Administración competente. Si detectas un error, un enlace roto o una fuente desactualizada,
          abre una incidencia en el repositorio.
        </p>
        <div className="acciones">
          <Link className="boton" to="/historico">
            Ver el archivo oficial
          </Link>
          <Link className="boton-secundario" to="/atribuciones">
            Ver atribuciones
          </Link>
        </div>
      </section>
    </>
  )
}
