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

// Recorre los operadores de texto de un flujo ya descomprimido.
function textoDeContenido(contenido) {
  const piezas = []
  const regex = /\((?:[^()\\]|\\.|\((?:[^()\\]|\\.)*\))*\)|<[0-9A-Fa-f\s]+>/g
  let coincidencia
  while ((coincidencia = regex.exec(contenido)) !== null) {
    const bruto = coincidencia[0]
    const valor = bruto.startsWith('<') ? decodificarHex(bruto.slice(1, -1)) : desescapar(bruto.slice(1, -1))
    const contexto = contenido.slice(Math.max(0, coincidencia.index - 40), coincidencia.index)
    // Solo interesan las cadenas que forman parte de un operador de texto.
    if (/(Tj|TJ|Td|TD|T\*|\])\s*$/.test(contexto) || /Tj|TJ/.test(contenido.slice(coincidencia.index, coincidencia.index + 60))) {
      piezas.push(valor)
    }
  }
  return piezas.join(' ')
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
    .join('\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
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
