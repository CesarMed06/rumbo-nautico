import type { UnidadContenido } from './tipos'

export const unidadCyTeoriaNavegacion: UnidadContenido = {
  id: 'cy-nav-teoria',
  titulo: 'Teoría de navegación',
  introduccion:
    'La teoría de navegación de Capitán de Yate introduce la navegación astronómica y el cálculo de posición en alta mar. Se estudian la esfera celeste, el tiempo, el sextante y las rectas de altura.',
  secciones: [
    {
      id: 'esfera',
      titulo: 'La esfera celeste',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La esfera celeste es una esfera imaginaria con centro en la Tierra. El observador ve los astros proyectados en ella. El ecuador celeste, el meridiano del lugar y el horizonte del observador permiten definir coordenadas y ángulos.',
        },
        {
          tipo: 'tabla',
          titulo: 'Coordenadas celestes',
          cabecera: ['Coordenada', 'Se mide desde', 'Rango'],
          filas: [
            ['Declinación (Dec)', 'Ecuador celeste', '0° a 90° N o S'],
            ['Ángulo horario (AH)', 'Meridiano del lugar', '0° a 360° hacia el oeste'],
            ['Ascensión recta (AR)', 'Punto Aries', '0° a 360° hacia el este'],
            ['Altura (h)', 'Horizonte', '0° a 90°'],
            ['Azimut (Z)', 'Norte', '0° a 360°'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'El triángulo de posición une el polo elevado, el astro y el cenit del observador. Sus lados son la colatitud, la distancia polar y la distancia cenital. Con él se calcula la altura y el azimut del astro para una posición y una hora dadas.',
        },
      ],
    },
    {
      id: 'tiempo',
      titulo: 'Tiempo y ángulo horario',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La navegación astronómica usa el tiempo universal coordinado (UTC). El ángulo horario de Greenwich (AHG) de un astro se obtiene del Almanaque Náutico para una hora UTC. El ángulo horario local (AHL) es el AHG más la longitud del observador, con signo Este positivo.',
        },
        {
          tipo: 'lista',
          items: [
            'AHL = AHG + longitud (Este positiva, Oeste negativa).',
            'Si el resultado es negativo, se suma 360°.',
            'El tiempo sidéreo se usa para localizar estrellas.',
            'El Almanaque Náutico da AHG y declinación para cada hora y minuto.',
            'La hora legal no sirve para el cálculo: se pasa siempre a UTC.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Un minuto de error',
          texto:
            'Un minuto de tiempo en el ángulo horario de un astro equivale a 15 minutos de arco. Por eso la hora debe tomarse con precisión y anotarse junto con la altura.',
        },
      ],
    },
    {
      id: 'sextante',
      titulo: 'El sextante y las correcciones',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El sextante mide la altura de un astro sobre el horizonte. La lectura del sextante no es directamente la altura verdadera: hay que corregir el error de índice, la depresión del horizonte, la refracción, la paralaje y el semidiámetro.',
        },
        {
          tipo: 'tabla',
          titulo: 'Correcciones de la altura',
          cabecera: ['Corrección', 'Causa', 'Signo habitual'],
          filas: [
            ['Error de índice', 'Desajuste del instrumento', 'Sumar o restar según el error'],
            ['Depresión', 'Altura del ojo sobre el horizonte', 'Restar'],
            ['Refracción', 'Desvío de la luz en la atmósfera', 'Restar'],
            ['Paralaje', 'Diferencia entre el centro de la Tierra y el observador', 'Sumar'],
            ['Semidiámetro', 'Radio aparente del Sol o la Luna', 'Sumar o restar según el limbo'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'La altura verdadera (av) se obtiene de la altura observada (ao) aplicando las correcciones. Para el Sol se mide normalmente el limbo inferior; para la Luna, el limbo superior o inferior según la tabla. Para las estrellas no hay semidiámetro.',
        },
      ],
    },
    {
      id: 'recta',
      titulo: 'Recta de altura y situación',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La recta de altura es una aproximación a la curva de posición. Se calcula la altura y el azimut del astro para una posición de estima (posición asumida). La diferencia entre la altura calculada y la observada se llama intercepto. El intercepto se lleva sobre el azimut, hacia el astro si es positivo y en sentido contrario si es negativo.',
        },
        {
          tipo: 'lista',
          items: [
            'Se elige una posición asumida cercana a la de estima.',
            'Se calcula la altura calculada (hc) y el azimut (Z).',
            'Intercepto = altura observada − altura calculada.',
            'Se traza la recta perpendicular al azimut en el punto desplazado.',
            'Dos rectas de altura dan una posición; tres permiten comprobar el error.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La recta no es la posición',
          texto:
            'Cada recta de altura es una línea de posición. La situación se obtiene al cortar dos o más rectas, y conviene comprobar que el corte es coherente con la estima.',
        },
      ],
    },
  ],
  resumen: [
    'La declinación se mide desde el ecuador celeste.',
    'AHL = AHG + longitud, con Este positivo.',
    'El sextante exige corregir índice, depresión, refracción y paralaje.',
    'El intercepto es la diferencia entre altura observada y calculada.',
    'Dos rectas de altura dan una posición; tres la comprueban.',
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'Real Instituto y Observatorio de la Armada',
      descripcion: 'Almanaque náutico y publicaciones oficiales de navegación astronómica.',
      url: 'https://www.armada.mde.es/roa/',
    },
  ],
}
