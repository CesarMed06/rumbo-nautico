import type { UnidadContenido } from './tipos'

export const unidadLegislacion: UnidadContenido = {
  id: 'legislacion',
  titulo: 'Legislación',
  introduccion:
    'Qué título necesitas para cada barco, qué papeles tienen que ir a bordo y de qué respondes cuando llevas el mando. La legislación es la unidad más «de memoria» del examen, pero casi todo sale de tres ideas: atribuciones, documentación y responsabilidad.',
  secciones: [
    {
      id: 'titulos',
      titulo: 'Títulos y atribuciones',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Cada título náutico de recreo permite mandar barcos hasta una eslora y navegar hasta una distancia de la costa. Esas son sus atribuciones, y no se pueden superar aunque el barco sea capaz de hacerlo. El temario es común en toda España (Real Decreto 875/2014); lo que cambia por comunidades son las convocatorias y las tasas.',
        },
        {
          tipo: 'tabla',
          titulo: 'Atribuciones de los títulos de recreo',
          cabecera: ['Título', 'Eslora máxima', 'Distancia de la costa'],
          filas: [
            ['Licencia de Navegación', 'Hasta 6 m', 'Hasta 2 millas de puerto, solo de día'],
            ['Patrón de Navegación Básica (PNB)', 'Hasta 8 m', 'Hasta 5 millas de puerto o abrigo'],
            ['Patrón de Embarcaciones de Recreo (PER)', 'Hasta 15 m', 'Hasta 12 millas de la costa'],
            ['Patrón de Yate', 'Hasta 24 m', 'Hasta 150 millas de la costa'],
            ['Capitán de Yate', 'Hasta 24 m de eslora', 'Sin límite geográfico'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'La Licencia de Navegación se obtiene con un curso, sin examen oficial, y no habilita para llevar motos náuticas de más de 5 m ni para navegar de noche.',
            'Para el PNB y superiores hay que tener 18 años y superar el examen teórico; el PNB exige además las prácticas básicas de seguridad y navegación.',
            'El PER habilita también las motos náuticas sin límite de potencia y la navegación nocturna.',
            'Para llevar una embarcación de más de 10 m a motor hace falta, además, el certificado de patrón profesional o la habilitación correspondiente según el caso.',
            'El título debe llevarse a bordo, en vigor, junto con el DNI o pasaporte.',
          ],
        },
      ],
    },
    {
      id: 'documentacion',
      titulo: 'Documentación del barco',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Un barco de recreo es un bien registrado, y llevarlo sin papeles es como conducir un coche sin matrícula. La documentación básica debe ir a bordo y estar en vigor.',
        },
        {
          tipo: 'tabla',
          titulo: 'Papeles que deben ir a bordo',
          cabecera: ['Documento', 'Qué acredita'],
          filas: [
            ['Título del patrón y DNI', 'Que quien manda está habilitado'],
            ['Certificado de navegabilidad o de matriculación', 'Que el barco está registrado y puede navegar'],
            ['Seguro de responsabilidad civil', 'Que hay cobertura si se causa un daño a terceros'],
            ['Licencia de estación de barco', 'Que la radio VHF está autorizada (si se lleva radio)'],
            ['Recibo del último impuesto o tasa', 'Que el barco está al corriente de sus obligaciones'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'El seguro de responsabilidad civil es obligatorio para navegar con embarcaciones de recreo. La norma se refiere a los períodos en que la embarcación está expuesta a las situaciones de riesgo previstas, incluida la estancia atracada, así que la póliza debe mantenerse en vigor, no solo los días de salida.',
            'La matrícula va pintada o adherida en ambos costados de proa, bien visible.',
            'Si cambias de dueño, de motor o de nombre, hay que comunicarlo a la Capitanía Marítima y actualizar los papeles.',
            'La licencia de estación de barco se tramita ante la Secretaría de Estado de Telecomunicaciones; sin ella no se puede usar la VHF.',
          ],
        },
      ],
    },
    {
      id: 'obligaciones',
      titulo: 'Obligaciones y responsabilidad del patrón',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El patrón responde de la seguridad de todos los que van a bordo, del barco y de los daños que se causen a terceros. Esa responsabilidad no se reparte: es suya aunque otro lleve el timón en un momento dado.',
        },
        {
          tipo: 'lista',
          items: [
            'Mantener una vigilancia permanente y navegar a una velocidad segura para las circunstancias.',
            'No navegar bajo los efectos del alcohol o de las drogas: además de ser peligroso, puede constituir una infracción, y la tasa y la reincidencia pueden agravarla.',
            'Auxiliar a cualquier persona en peligro en la mar, siempre que no se ponga en riesgo el propio barco.',
            'Respetar las zonas de baño, las boyas y los límites de velocidad en puerto y en aguas interiores.',
            'No verter residuos, aceites ni basura al mar: está prohibido y se sanciona.',
            'Comunicar los accidentes y abordajes a la Capitanía Marítima y a Salvamento Marítimo.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La velocidad también es legislación',
          texto:
            'Dentro de puerto y en aguas interiores se navega despacio y sin producir olas que molesten a los amarres. Cerca de bañistas, la velocidad mínima que permita gobernar. Una estela grande puede ser una sanción y, sobre todo, un susto a quien está en el agua.',
        },
      ],
    },
    {
      id: 'practicas',
      titulo: 'Prácticas y titulación: lo que no es examen',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El examen teórico no es el título. Para que el título se expida hay que acreditar las prácticas correspondientes, que se hacen en escuela homologada o con un patrón autorizado, y presentar la documentación en la comunidad autónoma.',
        },
        {
          tipo: 'lista',
          items: [
            'PNB: prácticas básicas de seguridad y navegación (normalmente 8 horas) y un curso de formación en radiocomunicaciones. Si ya has superado el curso de radiooperador de corto alcance, no hace falta repetir esa formación específica.',
            'PER: prácticas de navegación y seguridad, más el curso de radiooperador de corto alcance (12 horas), que es obligatorio para obtener el título, no solo para usar la VHF. Lo mismo vale para PY y CY con atribuciones básicas.',
            'Patrón de Yate y Capitán de Yate: prácticas de navegación y, en su caso, de astronomía.',
            'No es que las prácticas caduquen por sí solas: el plazo máximo para solicitar la expedición del título es de 24 meses desde que se publican las notas definitivas, se superan las prácticas o se hace el curso de radiocomunicaciones (lo que ocurra primero). Si se pasa ese plazo, decaen los derechos y hay que repetir el examen teórico, las prácticas y el curso.',
            'El título no caduca: lo que caduca es la tarjeta que lo acredita, con una validez de 10 años. A partir de los 70 años se renueva cada 5 años. La renovación se solicita ante la Administración que expidió el título, y hay que distinguirla de la pérdida, el deterioro, el robo o el cambio de datos personales, que se tramitan como duplicado o actualización.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Guarda los papeles de las prácticas',
          texto:
            'El certificado de prácticas y el de radiofonía son documentos que te van a pedir al matricular el título. Escanéalos y guárdalos también en el móvil: se pierden con más facilidad que el título.',
        },
      ],
    },
    {
      id: 'normativa',
      titulo: 'Normativa vigente y cambios recientes',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Las reglas cambian y el examen se actualiza con ellas. Esta sección recoge los cambios que ya están en vigor, con su norma y su fecha, para que no estudies una versión antigua.',
        },
        {
          tipo: 'destacado',
          titulo: 'RD 1188/2025: el alquiler ya exige título desde el 1 de octubre de 2026',
          texto:
            'El Real Decreto 1188/2025, de 26 de diciembre, modificó el artículo 10 del RD 875/2014. Desde el 1 de octubre de 2026, quien gobierne una embarcación de recreo en régimen de arrendamiento náutico necesita licencia de navegación o la titulación correspondiente, también en las embarcaciones a motor de hasta 5 metros y 15 CV que antes estaban exentas. El uso privado o deportivo de esas mismas embarcaciones pequeñas sigue sin exigir título, con las condiciones de siempre: hasta 5 m, 15 CV, 2 millas de puerto y navegación diurna.',
        },
        {
          tipo: 'lista',
          items: [
            'Una excepción para navegar sin título no es lo mismo que las atribuciones de un título: no las mezcles en el examen.',
            'El contenido teórico se rige por el RD 875/2014 y su anexo II; las convocatorias, tasas y prácticas dependen de tu comunidad autónoma.',
            'Antes de matricularte, consulta la convocatoria oficial y comprueba la fecha de la última actualización.',
            'Si una pregunta del banco queda desactualizada por un cambio normativo, se revisa y se corrige; la norma publicada manda siempre.',
          ],
        },
      ],
    },
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'Real Decreto 875/2014 consolidado',
      descripcion:
        'Texto vigente de las titulaciones náuticas de recreo, con las modificaciones posteriores.',
      url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2014-10344',
    },
    {
      tipo: 'oficial',
      titulo: 'Real Decreto 1188/2025',
      descripcion:
        'Modificación del artículo 10: alquiler y excepciones a la titulación, en vigor desde el 1 de octubre de 2026.',
      url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-27010',
    },
  ],
  resumen: [
    'Cada título tiene una eslora máxima y una distancia a la costa: son sus atribuciones y no se pueden superar.',
    'PER: hasta 15 m y 12 millas; PNB: hasta 8 m y 5 millas; Capitán de Yate: sin límite geográfico.',
    'A bordo: título, DNI, certificado del barco, seguro de responsabilidad civil y licencia de radio si hay VHF.',
    'El patrón responde de la seguridad de la tripulación y de los daños a terceros.',
    'El alcohol, los vertidos y la velocidad inadecuada pueden ser infracciones; su gravedad depende del caso y de la norma aplicable.',
    'El título se expide después de acreditar las prácticas y el curso de radiocomunicaciones, y hay que solicitarlo en un plazo máximo de 24 meses.',
    'Desde el 1 de octubre de 2026, el alquiler de embarcaciones de recreo exige licencia o titulación (RD 1188/2025).',
  ],
}
