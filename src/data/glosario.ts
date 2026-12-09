export type TerminoGlosario = {
  termino: string
  definicion: string
  unidad?: string
  fuente?: string
}

export const glosario: TerminoGlosario[] = [
  { termino: 'Abatimiento', definicion: 'Desvío de la derrota real por el viento. Se mide en grados y se corrige hacia barlovento.', unidad: 'carta-navegacion' },
  { termino: 'Aguas navegables', definicion: 'Zonas por las que puede navegar una embarcación con seguridad, según su calado y la carta.', unidad: 'carta-navegacion' },
  { termino: 'Amura', definicion: 'Costado del barco por donde recibe el viento. Amuras a estribor o a babor.', unidad: 'nomenclatura' },
  { termino: 'Arganeo', definicion: 'Argolla o grillete en el extremo superior de la caña del ancla, donde se hace firme el cabo o la cadena.', unidad: 'nomenclatura' },
  { termino: 'Barlovento', definicion: 'Lado desde el que sopla el viento. Lo contrario es sotavento.', unidad: 'nomenclatura' },
  { termino: 'Balizamiento', definicion: 'Conjunto de señales fijas o flotantes que marcan canales, peligros y zonas seguras.', unidad: 'balizamiento' },
  { termino: 'Babor', definicion: 'Costado izquierdo del barco mirando hacia proa.', unidad: 'nomenclatura' },
  { termino: 'Calado', definicion: 'Distancia vertical desde la flotación hasta la parte más baja del casco.', unidad: 'nomenclatura' },
  { termino: 'Carta náutica', definicion: 'Representación de la costa, fondos, peligros y ayudas a la navegación, con escalas y datos de referencia.', unidad: 'carta-navegacion' },
  { termino: 'Corrección total', definicion: 'Suma de la declinación magnética y el desvío de la aguja, con su signo. Ct = dm + dv.', unidad: 'carta-navegacion' },
  { termino: 'Demora', definicion: 'Ángulo horizontal entre el norte y la visual a un objeto, medido de 0° a 360°.', unidad: 'teoria-navegacion' },
  { termino: 'Derrota', definicion: 'Camino que sigue la embarcación sobre la superficie del mar.', unidad: 'teoria-navegacion' },
  { termino: 'Declinación magnética', definicion: 'Ángulo entre el norte verdadero y el norte magnético en un lugar y fecha. Cambia con el tiempo.', unidad: 'carta-navegacion' },
  { termino: 'Desvío', definicion: 'Error propio de la aguja del barco por los campos magnéticos de a bordo.', unidad: 'carta-navegacion' },
  { termino: 'Eslora', definicion: 'Longitud del barco de proa a popa. La eslora de casco no incluye los apéndices.', unidad: 'nomenclatura' },
  { termino: 'Estribor', definicion: 'Costado derecho del barco mirando hacia proa.', unidad: 'nomenclatura' },
  { termino: 'Fondeo', definicion: 'Maniobra de sujetar el barco al fondo con un ancla y su cabo o cadena.', unidad: 'amarre-fondeo' },
  { termino: 'Francobordo', definicion: 'Altura del costado que queda por encima de la flotación.', unidad: 'seguridad' },
  { termino: 'Guindaste', definicion: 'Puntal o pescante que sirve para izar o arriar pesos, como el ancla o el auxiliar.', unidad: 'nomenclatura' },
  { termino: 'Hélice de paso a la derecha', definicion: 'Hélice que, vista desde popa, gira en sentido horario al avante. Su efecto se nota al atracar.', unidad: 'maniobra' },
  { termino: 'Latitud', definicion: 'Distancia angular desde el ecuador hasta el lugar, de 0° a 90° norte o sur.', unidad: 'teoria-navegacion' },
  { termino: 'Longitud', definicion: 'Distancia angular desde el meridiano de Greenwich hasta el lugar, de 0° a 180° este u oeste.', unidad: 'teoria-navegacion' },
  { termino: 'Milla náutica', definicion: 'Unidad de distancia en el mar. Equivale a 1.852 metros, un minuto de latitud.', unidad: 'teoria-navegacion' },
  { termino: 'Nudo', definicion: 'Unidad de velocidad: una milla náutica por hora.', unidad: 'teoria-navegacion' },
  { termino: 'Obra viva', definicion: 'Parte del casco que queda por debajo de la flotación.', unidad: 'nomenclatura' },
  { termino: 'Obra muerta', definicion: 'Parte del casco que queda por encima de la flotación, hasta la regala.', unidad: 'nomenclatura' },
  { termino: 'Proa', definicion: 'Parte delantera del barco, la que rompe el agua al avanzar.', unidad: 'nomenclatura' },
  { termino: 'Popa', definicion: 'Parte trasera del barco.', unidad: 'nomenclatura' },
  { termino: 'RIPA', definicion: 'Reglamento Internacional para Prevenir Abordajes. Fija luces, señales y reglas de rumbo.', unidad: 'ripa' },
  { termino: 'Rumbo', definicion: 'Ángulo entre el norte y la línea de proa del barco.', unidad: 'teoria-navegacion' },
  { termino: 'Sentina', definicion: 'Parte más baja del interior del casco, donde se acumula el agua que hay que achicar.', unidad: 'seguridad' },
  { termino: 'Sotavento', definicion: 'Lado opuesto al viento. El barco abate hacia sotavento.', unidad: 'nomenclatura' },
  { termino: 'Travesía', definicion: 'Navegación de un puerto a otro, normalmente de varias horas o días.', unidad: 'teoria-navegacion' },
  { termino: 'Vuelta encontrada', definicion: 'Situación de dos barcos que navegan de proa con riesgo de abordaje. Los dos caen a estribor.', unidad: 'ripa' },
]

export function buscarGlosario(texto: string) {
  const consulta = texto.trim().toLowerCase()
  if (!consulta) return glosario
  return glosario.filter(
    (entrada) =>
      entrada.termino.toLowerCase().includes(consulta) ||
      entrada.definicion.toLowerCase().includes(consulta)
  )
}
