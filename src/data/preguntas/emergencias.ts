import type { Pregunta } from './tipos'

export const preguntasEmergencias: Pregunta[] = [
  {
    id: 'e8-1',
    enunciado:
      '¿Qué criterio usa la clasificación UNE para definir las clases de incendio y elegir el agente extintor?',
    opciones: [
      'La temperatura de ignición del material',
      'El estado físico y la naturaleza del combustible',
      'La cantidad de oxígeno del ambiente',
      'El color de las llamas',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La temperatura importa, pero no es el criterio de clasificación.',
      'Correcto. Se clasifican por el estado físico y la naturaleza del combustible: sólidos, líquidos, gases, metales y aceites de cocina.',
      'Incorrecto. El oxígeno influye en la combustión, no en la clase.',
      'Incorrecto. El color no define la clase de fuego.',
    ],
    explicacion:
      'Cada clase necesita un extintor distinto. Usar agua en un fuego de grasa o de aceite puede propagarlo.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT8',
  },
  {
    id: 'e8-2',
    enunciado:
      'Ante la necesidad inminente de abandonar la embarcación, y si el tiempo lo permite, lo más recomendable es:',
    opciones: [
      'Quitarse la ropa y el calzado para nadar mejor',
      'Emitir la llamada de socorro, ponerse ropa de abrigo bajo el chaleco y coger la documentación y el material de seguridad',
      'Comer y beber alcohol para mantener el calor',
      'Lanzar la balsa y saltar sin coger nada',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La ropa aísla del frío y protege; quitársela acelera la hipotermia.',
      'Correcto. Primero se pide ayuda, luego se abriga uno bajo el chaleco y se coge lo imprescindible: documentación, agua, radio, botiquín.',
      'Incorrecto. El alcohol dilata los vasos y acelera la pérdida de calor.',
      'Incorrecto. Hay que preparar la balsa y el equipo antes de abandonar, si hay tiempo.',
    ],
    explicacion:
      'El orden importa: avisar, protegerse del frío y coger el material. Abandonar sin avisar deja a los equipos de rescate sin saber dónde buscar.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT8',
  },
  {
    id: 'e8-3',
    enunciado: '¿Cuál de estos puntos NO es una posible vía de inundación de la embarcación?',
    opciones: ['La bocina', 'La hélice', 'La limera del timón', 'Los grifos de fondo'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La bocina es el paso del eje y sí puede inundar si falla su estanqueidad.',
      'Correcto. La hélice está en el exterior: no es un punto de entrada de agua al casco. Las otras tres sí atraviesan el casco.',
      'Incorrecto. La limera es un orificio del casco y puede filtrar.',
      'Incorrecto. Los grifos de fondo son una vía clásica de inundación si se abren o se rompen.',
    ],
    explicacion:
      'Las vías de agua están donde algo atraviesa el casco: eje, timón, grifos, sondas, pasacascos. Revisarlas antes de salir evita sustos.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT8',
  },
  {
    id: 'e8-4',
    enunciado: 'Si alguien cae al agua, la maniobra de rescate más rápida es:',
    opciones: [
      'La maniobra de Anderson, girando hacia el lado de la persona',
      'Dar atrás para volver al punto',
      'Seguir a rumbo y esperar a que el barco se detenga solo',
      'Fondear para buscar a la persona',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Se mete el timón todo hacia el lado por el que cayó la persona para alejar la popa y volver rápido al punto.',
      'Incorrecto. Dar atrás no gira el barco hacia la persona y la hélice sigue cerca de ella.',
      'Incorrecto. Cada segundo cuenta: hay que volver cuanto antes.',
      'Incorrecto. Fondear no ayuda a rescatar a nadie.',
    ],
    explicacion:
      'Maniobra de Anderson: timón a la banda de la caída, se gira y se vuelve. La hélice es el mayor peligro: hay que pararla al acercarse.',
    fuente: 'RD 875/2014, UT8',
  },
  {
    id: 'e8-5',
    enunciado: 'Se declara un incendio en la sala de máquinas. Lo primero es:',
    opciones: [
      'Abrir las escotillas para que salga el humo',
      'Cortar el combustible, cerrar la ventilación y usar el extintor adecuado',
      'Echar agua por la escotilla',
      'Seguir navegando hasta puerto',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Abrir la ventilación aporta oxígeno y aviva el fuego.',
      'Correcto. Se corta el combustible, se cierra la ventilación para ahogar el fuego y se usa el extintor adecuado sin exponerse al humo.',
      'Incorrecto. El agua no sirve para fuegos de combustible y puede extenderlos.',
      'Incorrecto. Un incendio a bordo exige atenderlo de inmediato y pedir ayuda.',
    ],
    explicacion:
      'El humo mata antes que la llama. Si hay que entrar en un espacio cerrado, se hace con protección respiratoria y por parejas.',
    fuente: 'RD 875/2014, UT8',
  },
  {
    id: 'e8-6',
    enunciado: 'Se detecta una vía de agua a bordo. Lo correcto es:',
    opciones: [
      'Acelerar para llegar a puerto',
      'Localizar la entrada, achicar agua y taponarla si es posible',
      'Abrir los grifos de fondo para igualar la presión',
      'Abandonar el barco de inmediato, siempre',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. A más velocidad, más agua entra por el agujero.',
      'Correcto. Primero se localiza y se achica con la bomba, y se tapona con lo que haya: tapones, cuñas, trapos, velas.',
      'Incorrecto. Abrir los grifos de fondo empeora la inundación.',
      'Incorrecto. Se abandona solo si el barco se va a perder; antes hay que intentar controlarlo y pedir ayuda.',
    ],
    explicacion:
      'Una vía de agua se combate achicando sin parar y taponando la entrada en cuanto se localiza: por un agujero pequeño pueden entrar más litros por minuto de los que la bomba alcanza a sacar. Mientras se trabaja, se avisa por radio y se prepara el material de salvamento.',
    fuente: 'RD 875/2014, UT8',
  },
  {
    id: 'e8-7',
    enunciado: 'La señal de socorro que indica peligro grave e inminente es:',
    opciones: ['PAN PAN', 'SÉCURITÉ', 'MAYDAY', 'Roger'],
    correcta: 2,
    explicaciones: [
      'Incorrecto. PAN PAN es urgencia: hay un problema, pero no peligro inmediato para la vida.',
      'Incorrecto. SÉCURITÉ es seguridad: avisos de navegación o meteorología.',
      'Correcto. MAYDAY se usa cuando hay peligro grave e inminente para la vida o el barco.',
      'Incorrecto. «Roger» solo confirma que se ha recibido un mensaje.',
    ],
    explicacion:
      'MAYDAY se repite tres veces y se da la identificación, la posición y la naturaleza del peligro, sin soltar el micrófono hasta que alguien conteste.',
    fuente: 'RD 875/2014, UT8',
  },
  {
    id: 'e8-8',
    enunciado: 'Si el barco vara en la arena, lo primero es:',
    opciones: [
      'Dar atrás a toda máquina inmediatamente',
      'Comprobar que no hay vía de agua ni heridos, y después intentar salir con la marea',
      'Saltar al agua a empujar',
      'Largar el ancla y esperar sin hacer nada',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Dar atrás a fondo puede clavar más el barco o dañar la hélice.',
      'Correcto. Primero se comprueba la integridad del casco y las personas; después se intenta salir con la pleamar y ayuda.',
      'Incorrecto. Saltar al agua es peligroso y no mueve el barco.',
      'Incorrecto. Esperar sin evaluar la situación no es una maniobra.',
    ],
    explicacion:
      'La varada se resuelve con paciencia y marea. Si hay vía de agua, primero se achica y se pide ayuda por radio.',
    fuente: 'RD 875/2014, UT8',
  },
]
