import type { UnidadContenido } from './tipos'

export const unidadNomenclatura: UnidadContenido = {
  id: 'nomenclatura',
  titulo: 'Nomenclatura náutica',
  introduccion:
    'Antes de navegar hay que saber cómo se llama cada parte del barco. Aquí están las palabras que usarás en el examen y a bordo, explicadas en corto.',
  secciones: [
    {
      id: 'casco',
      titulo: 'El casco y sus partes',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El casco es el cuerpo del barco. La cubierta es la superficie que lo cierra por arriba.',
        },
        {
          tipo: 'lista',
          items: [
            'Proa: la parte delantera.',
            'Popa: la parte trasera.',
            'Estribor: la banda derecha, mirando hacia proa.',
            'Babor: la banda izquierda, mirando hacia proa.',
            'Línea de crujía: la línea que va de proa a popa por el centro y divide el barco en dos mitades.',
            'Costados: las dos caras laterales del casco.',
            'Amura: la zona del costado más cercana a proa.',
            'Través: la zona central del costado, perpendicular a la crujía.',
            'Aleta: la zona del costado más cercana a popa.',
          ],
        },
        {
          tipo: 'texto',
          texto:
            'El plano de flotación es el plano del agua. La obra viva o carena es la parte sumergida. La obra muerta es la que queda por encima del agua.',
        },
        {
          tipo: 'lista',
          items: [
            'Bañera: el espacio abierto de cubierta donde se maneja el barco.',
            'Imbornales: los agujeros que desaguan el agua de la cubierta.',
            'Escotillas: aberturas con tapa para bajar al interior. La escotilla principal es la más grande.',
            'Lumbreras: aberturas para que entre luz y aire.',
            'Manguerotes de ventilación: tubos que llevan aire al interior.',
            'Portillos: ventanas del casco. Tragaluces: ventanas de la cubierta.',
            'Pasamanos: barandillas para agarrarse. Candeleros: postes que las sostienen. Guardamancebos: cables o cabos que hacen de barandilla.',
          ],
        },
      ],
    },
    {
      id: 'estructura',
      titulo: 'La estructura del barco',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La estructura es el esqueleto del barco. Está por dentro y casi no se ve desde fuera.',
        },
        {
          tipo: 'lista',
          items: [
            'Quilla: la pieza longitudinal del fondo, como la columna vertebral.',
            'Roda: la pieza de proa que une la quilla con el casco.',
            'Codaste: la pieza de popa.',
            'Cuadernas: las costillas transversales.',
            'Baos: las piezas transversales que sostienen la cubierta.',
            'Borda: la parte superior del costado.',
            'Regala: el remate de la borda.',
            'Mamparos: los tabiques interiores.',
            'Plan: el fondo del barco. Sentina: el espacio inferior donde se acumula el agua.',
          ],
        },
        {
          tipo: 'texto',
          texto:
            'Los grifos de fondo son válvulas instaladas en las tomas que atraviesan el casco por debajo de la línea de flotación. Abren o cierran el paso del agua exterior hacia los servicios del barco, como el motor o la refrigeración. No son la bomba de achique: esa es la que expulsa el agua acumulada en la sentina. Son dos elementos distintos y con funciones distintas.',
        },
      ],
    },
    {
      id: 'fondeo',
      titulo: 'El equipo de fondeo',
      bloques: [
        {
          tipo: 'texto',
          texto: 'El fondeo es todo lo necesario para sujetar el barco al fondo.',
        },
        {
          tipo: 'lista',
          items: [
            'Molinete: la máquina que sube y baja el ancla. Tiene barbotén (la rueda dentada que agarra la cadena), embrague (conecta y desconecta) y freno (controla la caída).',
            'Línea de fondeo: la cadena o el cabo que une el ancla al barco.',
            'Grillete de unión: la pieza que une la línea con el ancla.',
            'Partes del ancla sin cepo: arganeo (la anilla donde se une la línea), caña (el brazo) y uñas o patas (las que agarran el fondo).',
            'Ancla de arado: patas curvas, va bien en arena y fango.',
            'Ancla Danforth: uñas planas y articuladas, va bien en arena.',
            'Rezón: varias uñas curvas, para roca y fondos con algas.',
          ],
        },
        {
          tipo: 'tabla',
          titulo: 'Palabras del fondeo',
          cabecera: ['Término', 'Qué significa'],
          filas: [
            ['Virar', 'Recoger la línea de fondeo, acercando el barco al ancla.'],
            ['Filar', 'Soltar línea de fondeo poco a poco.'],
            ['A la pendura', 'Con el ancla colgando del molinete, fuera del agua y lista para dar fondo.'],
            [
              'A pique',
              'Con la línea de fondeo vertical y tensa sobre el ancla: el barco está justo encima de ella.',
            ],
            ['Levar', 'Sacar el ancla del fondo.'],
            ['Zarpar', 'Salir del fondeadero, normalmente después de levar.'],
            [
              'Clara y libre',
              'El ancla sale limpia: sin enganches, sin cabos, sin algas ni piedras. Es lo que se busca al levar.',
            ],
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'A pique no es «tocando el fondo»',
          texto:
            'Es la posición de la línea, no la del ancla. Cuando la cadena queda vertical y tensa, el barco está a pique sobre su ancla. Si el ancla está simplemente apoyada en el fondo con el barco desplazado, no está a pique.',
        },
        {
          tipo: 'tabla',
          titulo: 'Qué ancla va mejor en cada fondo',
          cabecera: ['Ancla', 'Dónde agarra mejor'],
          filas: [
            ['Arado', 'Arena y fango. Es la más habitual a bordo por su agarre.'],
            ['Danforth', 'Arena y fondos blandos, con uñas planas y articuladas.'],
            ['Rezón', 'Roca y algas. Suele llevarse como ancla de respeto, plegada.'],
          ],
        },
      ],
    },
    {
      id: 'timon',
      titulo: 'El timón',
      bloques: [
        {
          tipo: 'texto',
          texto: 'El timón dirige el barco. Estas son sus partes.',
        },
        {
          tipo: 'lista',
          items: [
            'Caña o rueda: con lo que se gobierna.',
            'Mecha: el eje vertical que une la caña o la rueda con la pala.',
            'Limera: el orificio por donde pasa la mecha.',
            'Guardines: los cabos o cables que mueven la pala desde la rueda.',
            'Pala: la superficie que desvía el agua.',
          ],
        },
      ],
    },
    {
      id: 'helice',
      titulo: 'La hélice',
      bloques: [
        {
          tipo: 'texto',
          texto: 'La hélice empuja el barco. Estas son sus partes y sus tipos.',
        },
        {
          tipo: 'lista',
          items: [
            'Eje: la barra que une la hélice con el motor.',
            'Bocina: la pieza por donde sale el eje y que evita que entre agua.',
            'Núcleo: el centro de la hélice.',
            'Palas: las aspas que empujan el agua.',
            'Capacete: el cono o tapa del núcleo.',
            'Dextrógira: gira a la derecha, en el sentido de las agujas del reloj, mirando desde popa hacia proa.',
            'Levógira: gira a la izquierda.',
            'Hélices gemelas de giro al exterior: dos hélices que giran hacia fuera.',
            'Palas abatibles: se pliegan cuando no giran, para navegar a vela.',
          ],
        },
      ],
    },
    {
      id: 'dimensiones',
      titulo: 'Las dimensiones',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Con estas medidas se describe el tamaño del barco. Son de las preguntas más habituales del examen.',
        },
        {
          tipo: 'lista',
          items: [
            'Eslora: la longitud de proa a popa.',
            'Manga: la anchura. La manga máxima es la anchura mayor del casco.',
            'Puntal: la altura desde la quilla hasta la cubierta.',
            'Franco bordo: la altura desde la línea de flotación hasta la cubierta.',
            'Calado: la distancia desde la flotación hasta la quilla. Hay calado de proa, calado de popa y calado medio.',
            'Asiento: la diferencia entre el calado de popa y el de proa.',
            'Desplazamiento: el peso del agua que desplaza el barco en un estado de carga determinado. Se mide en kilogramos o toneladas y cambia según lo que lleve a bordo.',
            'Desplazamiento máximo: el desplazamiento del barco cargado hasta su límite autorizado, según su certificado. Es un peso, no una carga ni un número de personas.',
            'Carga máxima: el peso que se puede añadir al barco vacío sin superar el desplazamiento máximo autorizado. No es lo mismo que el desplazamiento máximo.',
            'Número máximo de personas: un límite independiente, fijado por el fabricante o la Administración, que no se deduce del desplazamiento.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Ejemplo para fijarlo',
          texto:
            'Un velero de 10 m de eslora, 3,5 m de manga y 1,8 m de calado toca fondo con menos de 1,8 m de agua. Pero 1,8 m no es una profundidad segura: hay que sumar la ola, la bajada de la marea y un margen bajo la quilla. Si su puntal es de 2,2 m y su franco bordo de 0,6 m, con el barco cargado de popa el calado de popa sube y el de proa baja: eso es el asiento. El desplazamiento también cambia: el mismo barco vacío y con tanques a medias puede desplazar 4.000 kg, y con tripulación, combustible, agua y equipo hasta su límite autorizado puede llegar a 5.200 kg. Ese segundo valor es el desplazamiento máximo; la diferencia entre ambos es la carga que has añadido.',
        },
      ],
    },
    {
      id: 'terminologia',
      titulo: 'Terminología de navegación',
      bloques: [
        {
          tipo: 'lista',
          items: [
            'Escorar: inclinar el barco hacia una banda.',
            'Adrizar: volver a ponerlo vertical.',
            'Barlovento: el lado de donde viene el viento.',
            'Sotavento: el lado hacia donde va el viento.',
          ],
        },
      ],
    },
  ],
  recursos: [
    {
      tipo: 'video',
      titulo: 'Nomenclatura náutica, tema 1 (44 min)',
      descripcion:
        'Clase completa de la Escuela Náutica Neptuno. Va despacio y repasa todo el tema, ideal antes del test.',
      url: 'https://www.youtube.com/watch?v=FIjt7RyDYQg',
    },
    {
      tipo: 'video',
      titulo: 'Partes de un barco (5 min)',
      descripcion:
        'Resumen visual y corto del casco y la timonería, de la Facultad de Estudios a Distancia UMNG.',
      url: 'https://www.youtube.com/watch?v=uqW0xXmzygM',
    },
    {
      tipo: 'oficial',
      titulo: 'Real Decreto 875/2014 (BOE)',
      descripcion:
        'El temario oficial del PER y del PNB. Es la fuente que manda si hay cualquier duda.',
      url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2014-10344',
    },
  ],
  resumen: [
    'Proa delante, popa detrás. Estribor derecha, babor izquierda.',
    'Obra viva es la parte sumergida; obra muerta, la que queda por encima del agua.',
    'Quilla, roda y codaste forman la espina dorsal del barco.',
    'Eslora, manga, puntal y calado son las medidas básicas.',
    'Desplazamiento es el peso del agua desplazada en un estado de carga; desplazamiento máximo, el del barco cargado hasta su límite autorizado.',
    'Los grifos de fondo son válvulas del casco; la bomba de achique es la que vacía la sentina.',
    'Barlovento es de donde viene el viento; sotavento, hacia donde va.',
  ],
}
