export default function BarcoDiagrama() {
  return (
    <div className="diagramas">
      <figure className="diagrama-figura">
        <svg className="diagrama" viewBox="0 0 760 280" role="img" aria-labelledby="vista-costado">
          <title id="vista-costado">Vista de costado del barco</title>
          <defs>
            <clipPath id="casco-costado">
              <path d="M110 100 L560 100 C620 105 650 135 640 170 L600 180 C520 235 330 240 230 195 L110 185 Z" />
            </clipPath>
          </defs>
          <path
            d="M110 100 L560 100 C620 105 650 135 640 170 L600 180 C520 235 330 240 230 195 L110 185 Z"
            className="casco"
          />
          <rect
            x="0"
            y="180"
            width="760"
            height="80"
            className="obra-viva"
            clipPath="url(#casco-costado)"
          />
          <path
            d="M110 100 L560 100 C620 105 650 135 640 170 L600 180 C520 235 330 240 230 195 L110 185 Z"
            className="contorno"
          />
          <line x1="60" y1="180" x2="720" y2="180" className="agua" />

          <text x="645" y="88" textAnchor="end">Proa</text>
          <text x="100" y="88">Popa</text>

          <line x1="110" y1="70" x2="640" y2="70" className="medida" />
          <line x1="110" y1="64" x2="110" y2="76" className="medida" />
          <line x1="640" y1="64" x2="640" y2="76" className="medida" />
          <text x="375" y="62" textAnchor="middle">Eslora</text>

          <line x1="460" y1="100" x2="460" y2="228" className="medida" />
          <line x1="454" y1="100" x2="466" y2="100" className="medida" />
          <line x1="454" y1="228" x2="466" y2="228" className="medida" />
          <text x="472" y="168">Puntal</text>

          <line x1="300" y1="180" x2="300" y2="236" className="medida" />
          <line x1="294" y1="180" x2="306" y2="180" className="medida" />
          <line x1="294" y1="236" x2="306" y2="236" className="medida" />
          <text x="312" y="210">Calado</text>

          <text x="165" y="145">Obra muerta</text>
          <text x="165" y="212">Obra viva</text>
        </svg>
        <figcaption>Vista de costado. La línea discontinua marca la flotación.</figcaption>
      </figure>

      <figure className="diagrama-figura">
        <svg
          className="diagrama diagrama-arriba"
          viewBox="0 0 520 680"
          role="img"
          aria-labelledby="vista-arriba"
        >
          <title id="vista-arriba">Vista desde arriba del barco</title>
          <path
            d="M260 40 C315 85 345 165 348 280 L348 580 Q348 620 308 620 L212 620 Q172 620 172 580 L172 280 C175 165 205 85 260 40 Z"
            className="casco"
          />
          <path
            d="M260 40 C315 85 345 165 348 280 L348 580 Q348 620 308 620 L212 620 Q172 620 172 580 L172 280 C175 165 205 85 260 40 Z"
            className="contorno"
          />
          <line x1="260" y1="52" x2="260" y2="608" className="agua" />
          <text x="260" y="26" textAnchor="middle">Proa</text>
          <text x="260" y="650" textAnchor="middle">Popa</text>
          <text x="410" y="330" textAnchor="middle">Estribor</text>
          <text x="110" y="330" textAnchor="middle">Babor</text>
        </svg>
        <figcaption>
          Vista desde arriba. La línea discontinua del centro es la línea de crujía.
        </figcaption>
      </figure>
    </div>
  )
}
