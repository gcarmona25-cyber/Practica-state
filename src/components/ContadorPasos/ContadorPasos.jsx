import { useState } from 'react';
import './ContadorPasos.css';

export function ContadorPasos() {
  const [cantidad, setCantidad] = useState(0);
  const [paso, setPaso] = useState(1);
  const [titulo, setTitulo] = useState('Sesión de Estudio');

  const incrementar = () => {
    setCantidad((valorAnterior) => valorAnterior + paso);
  };

  const decrementar = () => {
    setCantidad((valorAnterior) => Math.max(0, valorAnterior - paso));
  };

  const reiniciar = () => {
    setCantidad(0);
    setPaso(1);
  };

  return (
    <section className="panel-contador">
      <div className="campo-grupo">
        <label htmlFor="input-titulo">Nombre del contador (Input controlado): </label>
        <input
          id="input-titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Escribe un título..."
        />
      </div>

      <div className="pantalla-valor">
        <span className="etiqueta-superior">{titulo || 'Sin título'}</span>
        <strong className="numero-grande">{cantidad}</strong>
        <span className="estado-detalle">
          {cantidad === 0 ? 'En cero' : `Incremento actual: +${paso}`}
        </span>
      </div>

      <div className="selector-paso">
        <span>Tamaño del paso:</span>
        <button
          type="button"
          className={paso === 1 ? 'btn-paso activo' : 'btn-paso'}
          onClick={() => setPaso(1)}
        >
          +1
        </button>
        <button
          type="button"
          className={paso === 5 ? 'btn-paso activo' : 'btn-paso'}
          onClick={() => setPaso(5)}
        >
          +5
        </button>
      </div>

      <div className="botones-accion">
        <button type="button" className="btn-accion" onClick={incrementar}>
          Incrementar (+{paso})
        </button>
        <button type="button" className="btn-accion" onClick={decrementar}>
          Decrementar (-{paso})
        </button>
        <button type="button" className="btn-accion reiniciar" onClick={reiniciar}>
          Reiniciar
        </button>
      </div>
    </section>
  );
}