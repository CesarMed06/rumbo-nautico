import type { UnidadContenido } from './tipos'

export const unidadCyCalculo: UnidadContenido = {
  id: 'cy-nav-calculo',
  titulo: 'Cálculo de navegación',
  introduccion:
    'El módulo de navegación de Capitán de Yate incluye cálculo de navegación: correcciones del sextante, paso de altura observada a verdadera, determinación de la latitud por la meridiana, longitud por cronómetro y recta de altura.',
  secciones: [
    {
      id: 'alturas',
      titulo: 'De la lectura del sextante a la altura verdadera',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La lectura del sextante se corrige primero por el error de índice. Después se aplica la depresión del horizonte, que depende de la altura del ojo. La refracción se resta, la paralaje se suma y el semidiámetro se aplica según el limbo observado.',
        },
        {
          tipo: 'tabla',
          titulo: 'Orden de correcciones',
          cabecera: ['Paso', 'Operación', 'Comentario'],
          filas: [
            ['Lectura', 'Altura instrumental', 'Anotar hora UTC'],
            ['Error de índice', 'Sumar o restar', 'Comprobar con el horizonte'],
            ['Depresión', 'Restar', 'Depende de la altura del ojo'],
            ['Refracción', 'Restar', 'Mayor cerca del horizonte'],
            ['Paralaje', 'Sumar', 'Solo para astros cercanos'],
            ['Semidiámetro', 'Sumar o restar', 'Según el limbo'],
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Signos',
          texto:
            'Un error de índice «a favor» se resta; «en contra» se suma. La depresión y la refracción siempre restan. La paralaje siempre suma. El semidiámetro del limbo inferior del Sol se suma.',
        },
      ],
    },
    {
      id: 'meridiana',
      titulo: 'Latitud por la meridiana',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Cuando el Sol pasa por el meridiano del lugar alcanza su altura máxima. En ese momento la latitud se obtiene de la altura verdadera y de la declinación. La fórmula depende de si el Sol culmina al norte o al sur del cenit.',
        },
        {
          tipo: 'lista',
          items: [
            'Latitud = 90° − altura + declinación, si el Sol culmina entre el cenit y el polo.',
            'Latitud = 90° − altura − declinación, si culmina al otro lado del cenit.',
            'Si el Sol culmina al norte del cenit, la latitud es igual a la declinación menos la distancia cenital.',
            'La hora de la meridiana se calcula con el AHG del Sol y la longitud.',
          ],
        },
        {
          tipo: 'texto',
          texto:
            'La meridiana es una de las observaciones más sencillas y fiables. Se mide la altura máxima del Sol, se anota la hora y se corrige la altura. La latitud obtenida no depende de la longitud, pero la longitud sí influye en la hora de la observación.',
        },
      ],
    },
    {
      id: 'longitud',
      titulo: 'Longitud por cronómetro',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La longitud se obtiene comparando la hora local de un fenómeno astronómico con la hora UTC. Si se mide la hora de la meridiana, la longitud se calcula con el AHG del Sol en ese instante. También se usa el método de las alturas iguales para determinar la hora de la meridiana.',
        },
        {
          tipo: 'lista',
          items: [
            'Anotar la hora UTC exacta de la observación.',
            'Obtener el AHG del Sol en el Almanaque Náutico.',
            'Calcular la longitud con la relación entre AHG y la hora local.',
            'Comprobar el resultado con la estima y con una segunda observación.',
            'Recordar que 15° de longitud equivalen a una hora de diferencia.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Reloj y posición',
          texto:
            'Un error de cuatro segundos en el reloj produce un error de un minuto de arco en la longitud. El cronómetro debe compararse con una señal horaria antes y después de la travesía.',
        },
      ],
    },
    {
      id: 'recta-calculo',
      titulo: 'Cálculo de la recta de altura',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Para calcular la recta de altura se parte de una posición asumida (latitud y longitud). Con la declinación y el ángulo horario local se calcula la altura y el azimut mediante fórmulas de trigonometría esférica o con tablas. Después se compara la altura calculada con la observada.',
        },
        {
          tipo: 'tabla',
          titulo: 'Fórmulas básicas',
          cabecera: ['Magnitud', 'Fórmula'],
          filas: [
            ['Altura calculada', 'sen h = sen l · sen d + cos l · cos d · cos AH'],
            ['Azimut', 'cot Z = (tan d · cos l − sen l · cos AH) / sen AH'],
            ['Intercepto', 'Δh = altura observada − altura calculada'],
            ['Distancia cenital', 'z = 90° − h'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'El intercepto se mide en millas (minutos de arco). Si es positivo, la posición observada está más cerca del astro que la asumida; si es negativo, más lejos. La recta se traza perpendicular al azimut, en el punto desplazado.',
        },
        {
          tipo: 'lista',
          items: [
            'Elegir una posición asumida con coordenadas redondas.',
            'Calcular el AHL y la altura calculada.',
            'Calcular el azimut y el intercepto.',
            'Dibujar la recta y repetir con otro astro.',
            'Comprobar que el corte cae cerca de la estima.',
          ],
        },
      ],
    },
  ],
  resumen: [
    'La altura verdadera se obtiene tras corregir índice, depresión, refracción, paralaje y semidiámetro.',
    'La meridiana da la latitud con la altura máxima del Sol.',
    'La longitud se calcula con la hora UTC y el AHG.',
    'El intercepto es la diferencia entre altura observada y calculada.',
    'La recta se traza perpendicular al azimut.',
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'Real Instituto y Observatorio de la Armada',
      descripcion: 'Almanaque náutico y tablas oficiales.',
      url: 'https://www.armada.mde.es/roa/',
    },
  ],
}
