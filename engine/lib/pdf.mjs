// Lector de PDF sin dependencias.
// Extrae texto de los flujos con codificación FlateDecode (la habitual en los
// PDF oficiales), cuenta páginas y lee metadatos básicos. No sustituye a un
// lector completo: si no puede leer un documento, lo dice.
import { inflateSync } from 'node:zlib'

const MAXIMO_TEXTO = 400_000

function latin1(bytes) {
  return Buffer.from(bytes).toString('latin1')
}

function desescapar(cadena) {
  return cadena.replace(/\\([nrtbf()\\]|[0-7]{1,3})/g, (_, codigo) => {
    if (/^[0-7]{1,3}$/.test(codigo)) {
      return String.fromCharCode(parseInt(codigo, 8))
    }
    const mapa = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', '(': '(', ')': ')', '\\': '\\' }
    return mapa[codigo] ?? codigo
  })
}

function decodificarHex(cadena) {
  const limpia = cadena.replace(/[^0-9a-fA-F]/g, '')
  if (limpia.length === 0) return ''
  const bytes = []
  for (let i = 0; i + 1 < limpia.length; i += 2) {
    bytes.push(parseInt(limpia.slice(i, i + 2), 16))
  }
  return Buffer.from(bytes).toString('latin1')
}

// Reconstruye líneas reales a partir de la posición del texto.
// Los PDF oficiales colocan cada fragmento con Tm/Td; sin leer esas
// coordenadas todo el documento queda en una sola línea y es imposible
// distinguir el número de una pregunta de una cifra del enunciado.
function textoDeContenido(contenido) {
  const tokens = contenido.match(
    /\((?:[^()\\]|\\.|\((?:[^()\\]|\\.)*\))*\)|<[0-9A-Fa-f\s]+>|\[|\]|\/[^\s/<>\[\]()]+|[-+]?(?:\d+\.?\d*|\.\d+)|\b(?:Tm|Td|TD|T\*|Tj|TJ|TL|BT|ET)\b/g
  )
  if (!tokens) return ''

  const lineas = []
  let linea = ''
  let x = 0
  let y = 0
  let ultimaY = null
  let leading = 12
  let numeros = []
  let enArreglo = false
  let arreglo = []
  let cadenaSuelta = null

  const añadir = (texto) => {
    if (!texto) return
    if (ultimaY !== null && Math.abs(y - ultimaY) > 2) {
      lineas.push(linea)
      linea = ''
    }
    const limpio = texto.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
    if (!limpio) return
    if (linea && !/\s$/.test(linea) && !/^\s/.test(limpio) && !/[-–/]$/.test(linea)) linea += ' '
    linea += limpio
    ultimaY = y
  }

  for (const token of tokens) {
    if (token.startsWith('(') || token.startsWith('<')) {
      const valor = token.startsWith('<')
        ? decodificarHex(token.slice(1, -1))
        : desescapar(token.slice(1, -1))
      if (enArreglo) arreglo.push(valor)
      else cadenaSuelta = valor
      continue
    }
    if (token === '[') {
      enArreglo = true
      arreglo = []
      continue
    }
    if (token === ']') {
      enArreglo = false
      continue
    }
    if (/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(token)) {
      const numero = Number(token)
      numeros.push(numero)
      if (enArreglo && numero <= -100) arreglo.push(' ')
      continue
    }
    if (token === 'Tm') {
      if (numeros.length >= 6) {
        x = numeros[numeros.length - 2]
        y = numeros[numeros.length - 1]
      }
      numeros = []
      continue
    }
    if (token === 'Td' || token === 'TD') {
      if (numeros.length >= 2) {
        x += numeros[numeros.length - 2]
        y += numeros[numeros.length - 1]
      }
      numeros = []
      continue
    }
    if (token === 'TL') {
      if (numeros.length >= 1) leading = numeros[numeros.length - 1]
      numeros = []
      continue
    }
    if (token === 'T*') {
      y -= leading
      numeros = []
      continue
    }
    if (token === 'Tj') {
      añadir(cadenaSuelta)
      cadenaSuelta = null
      numeros = []
      continue
    }
    if (token === 'TJ') {
      for (const pieza of arreglo) añadir(pieza)
      arreglo = []
      numeros = []
      continue
    }
    // BT, ET y el resto de operadores no cambian de línea por sí mismos.
    numeros = []
  }

  if (linea) lineas.push(linea)
  return lineas.join('\n')
}

export function extraerTextoPdf(bytes) {
  const buffer = Buffer.from(bytes)
  const crudo = latin1(buffer)
  if (!crudo.startsWith('%PDF')) {
    throw new Error('El archivo no empieza por %PDF: no es un PDF válido.')
  }

  const textos = []
  let posicion = 0
  while (textos.join(' ').length < MAXIMO_TEXTO) {
    const inicioStream = buffer.indexOf('stream', posicion, 'latin1')
    if (inicioStream === -1) break
    const inicioDiccionario = buffer.lastIndexOf('<<', inicioStream)
    const diccionario =
      inicioDiccionario >= 0 ? latin1(buffer.subarray(inicioDiccionario, inicioStream)) : ''

    let inicio = inicioStream + 'stream'.length
    if (buffer[inicio] === 0x0d) inicio += 1
    if (buffer[inicio] === 0x0a) inicio += 1

    const finStream = buffer.indexOf('endstream', inicio, 'latin1')
    if (finStream === -1) break
    const segmento = buffer.subarray(inicio, finStream)

    let contenido = null
    if (/\/FlateDecode/.test(diccionario)) {
      try {
        contenido = latin1(inflateSync(segmento))
      } catch {
        // Algunos PDF añaden saltos de línea antes de «endstream».
        try {
          contenido = latin1(inflateSync(segmento.subarray(0, Math.max(0, segmento.length - 2))))
        } catch {
          contenido = null
        }
      }
    } else if (!/\/Filter/.test(diccionario)) {
      contenido = latin1(segmento)
    }

    if (contenido && /\bBT\b/.test(contenido)) {
      textos.push(textoDeContenido(contenido))
    }
    posicion = finStream + 'endstream'.length
  }

  const texto = textos
    .join('\n\f\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim()

  return {
    texto: texto.slice(0, MAXIMO_TEXTO),
    paginas: contarPaginas(crudo),
    metadatos: leerMetadatos(crudo),
    flujosLeidos: textos.length,
  }
}

export function contarPaginas(crudo) {
  const paginas = crudo.match(/\/Type\s*\/Page[^s]/g)
  if (paginas && paginas.length > 0) return paginas.length
  const cuenta = crudo.match(/\/Count\s+(\d+)/)
  return cuenta ? Number(cuenta[1]) : 0
}

export function leerMetadatos(crudo) {
  const leer = (clave) => {
    const coincidencia = crudo.match(new RegExp(`/${clave}\\s*\\((.*?)\\)`, 's'))
    return coincidencia ? desescapar(coincidencia[1]).trim() : null
  }
  return {
    titulo: leer('Title'),
    autor: leer('Author'),
    creador: leer('Creator'),
    producido: leer('Producer'),
    creacion: leer('CreationDate'),
  }
}

// Resume un PDF sin exponer su contenido: solo lo necesario para el catálogo.
export function resumirPdf(bytes) {
  const datos = extraerTextoPdf(bytes)
  return {
    paginas: datos.paginas,
    titulo: datos.metadatos.titulo,
    creado: datos.metadatos.creacion,
    caracteres: datos.texto.length,
    palabras: datos.texto.length > 0 ? datos.texto.split(/\s+/).filter(Boolean).length : 0,
  }
}
