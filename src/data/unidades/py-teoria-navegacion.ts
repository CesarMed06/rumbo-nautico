import type { UnidadContenido } from './tipos'

export const unidadPyTeoriaNavegacion: UnidadContenido = {
  id: 'py-nav-teoria',
  titulo: 'Teoría de navegación',
  introduccion:
    'La teoría de navegación del Patrón de Yate pasa de la carta a la derrota completa: coordenadas, estima, corrientes, mareas y cinemática. Es la base para resolver los ejercicios del módulo de navegación.',
  secciones: [
    {
      id: 'tierra',
      titulo: 'La Tierra y las coordenadas',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La Tierra se aproxima a un elipsoide. Para la navegación se usa la latitud y la longitud. La latitud es el ángulo desde el ecuador hasta el paralelo del lugar, de 0° a 90° N o S. La longitud es el ángulo desde el meridiano de Greenwich hasta el meridiano del lugar, de 0° a 180° E u O.',
        },
        {
          tipo: 'lista',
          items: [
            'Un minuto de latitud equivale a una milla náutica (1.852 m).',
            'Un grado de longitud no mide lo mismo en todos los paralelos: se acorta hacia los polos.',
            'El ecuador es el paralelo 0°; los polos son 90° N y 90° S.',
            'El meridiano de Greenwich es el origen de las longitudes.',
          ],
        },
        {
          tipo: 'tabla',
          titulo: 'Unidades de navegación',
          cabecera: ['Magnitud', 'Unidad', 'Equivalencia'],
          filas: [
            ['Distancia', 'Milla náutica', '1.852 m'],
            ['Velocidad', 'Nudo', '1 milla por hora'],
            ['Ángulo', 'Grado', '60 minutos; 1 minuto = 1 milla de latitud'],
            ['Tiempo', 'Hora', '60 minutos; se usa UTC para calcular'],
          ],
        },
      ],
    },
    {
      id: 'rumbo-estima',
      titulo: 'Rumbo, derrota y estima',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El rumbo es el ángulo entre el norte y la línea de proa. La derrota es el camino real sobre el agua. La estima calcula la posición a partir del rumbo, la velocidad y el tiempo, sin corregir todavía viento ni corriente.',
        },
        {
          tipo: 'lista',
          items: [
            'Rumbo verdadero (Rv): medido desde el norte verdadero.',
            'Rumbo magnético (Rm): medido desde el norte magnético.',
            'Rumbo de aguja (Ra): el que marca la aguja del barco.',
            'Corrección total (Ct): dm + dv, con signo Este positivo y Oeste negativo.',
            'Rv = Ra + Ct. Para pasar de verdadero a aguja se resta la corrección.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Signos',
          texto:
            'Este es positivo y Oeste es negativo. Si la corrección total es 4° W, se resta 4°. Si es 3° E, se suma 3°. El resultado se normaliza entre 0° y 360°.',
        },
        {
          tipo: 'texto',
          texto:
            'La distancia se calcula con D = V × T, la velocidad con V = D ÷ T y el tiempo con T = D ÷ V. Si el tiempo viene en minutos, se pasa a horas antes de multiplicar por la velocidad en nudos.',
        },
      ],
    },
    {
      id: 'corrientes-mareas',
      titulo: 'Corrientes y mareas',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La corriente desplaza el barco sobre el fondo. Se representa por su rumbo y su velocidad. La corriente efectiva es la suma vectorial de la corriente y del movimiento propio del barco. Para compensar, se corrige el rumbo hacia el lado de donde viene la corriente.',
        },
        {
          tipo: 'lista',
          items: [
            'Corriente de marea: cambia con la marea y puede invertirse.',
            'Corriente de deriva: producida por el viento y las olas.',
            'Corriente oceánica: constante a escala de días o semanas.',
            'La corriente se mide en nudos y se representa con una flecha.',
          ],
        },
        {
          tipo: 'texto',
          texto:
            'La marea es la subida y bajada periódica del nivel del mar. La pleamar y la bajamarea se calculan con las tablas de marea del puerto de referencia. La altura de la marea se interpola entre la pleamar y la bajamar, y se corrige por la presión atmosférica.',
        },
        {
          tipo: 'tabla',
          titulo: 'Mareas y navegación',
          cabecera: ['Concepto', 'Qué indica'],
          filas: [
            ['Pleamar', 'Altura máxima del agua'],
            ['Bajamar', 'Altura mínima del agua'],
            ['Amplitud', 'Diferencia entre pleamar y bajamar'],
            ['Estoa', 'Momento de corriente casi nula'],
            ['Sonda', 'Profundidad del agua en un momento'],
          ],
        },
      ],
    },
    {
      id: 'cinematica',
      titulo: 'Cinemática y derrota',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La cinemática estudia el movimiento del barco sin entrar en las causas. En los ejercicios de PY se combinan rumbo, velocidad, corriente y tiempo para obtener la posición final o el rumbo necesario para llegar a un punto.',
        },
        {
          tipo: 'lista',
          items: [
            'Dibuja siempre un esquema con el norte, el rumbo y el vector de corriente.',
            'Separa el movimiento propio del movimiento de la corriente.',
            'Comprueba las unidades: millas, nudos y horas.',
            'Normaliza los rumbos entre 0° y 360°.',
            'Redondea al final, no en cada paso.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Método antes que prisa',
          texto:
            'Un esquema claro evita la mayoría de los errores. Si el resultado no tiene sentido, revisa el signo de la corrección y el sentido de la corriente.',
        },
      ],
    },
  ],
  resumen: [
    'Latitud y longitud se miden en grados, minutos y segundos.',
    'Un minuto de latitud es una milla náutica.',
    'Rv = Ra + Ct, con Este positivo y Oeste negativo.',
    'La corriente se suma como vector y se compensa con el rumbo.',
    'En los ejercicios se separan movimiento propio y corriente.',
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'Instituto Hidrográfico de la Marina',
      descripcion: 'Cartas, derroteros y tablas de marea oficiales.',
      url: 'https://www.armada.mde.es/ihm/',
    },
  ],
}
