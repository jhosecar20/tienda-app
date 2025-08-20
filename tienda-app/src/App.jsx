import { useState } from 'react';
import './App.css';

function Menu() {
  const [seccion, setSeccion] = useState('inicio');

  return (
    <>
      <div>
        <button onClick={() => setSeccion('inicio')}>Inicio</button>
        <button onClick={() => setSeccion('productos')}>Productos</button>
        <button onClick={() => setSeccion('carrito')}>Carrito</button>
        <button onClick={() => setSeccion('contacto')}>Contacto</button>
      </div>

      <div style={{ margin: '20px' }}>
        {seccion === 'inicio' && <h2>Bienvenido a la página de inicio</h2>}
        {seccion === 'productos' && <h2>Estos son nuestros productos</h2>}
        {seccion === 'carrito' && <h2>Tu carrito está vacío</h2>}
        {seccion === 'contacto' && <h2>Contáctanos aquí</h2>}
      </div>

    </>

  );
}

function Card({ title, description, image }) {
  const [cantidad, setCantidad] = useState(0);

  const incrementar = () => setCantidad(cantidad + 1);
  const decrementar = () => {
    if (cantidad > 0) setCantidad(cantidad - 1);
  };

  return (
    <div className="card">
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>{description}</p>

      <div className="contador">
        <button onClick={decrementar}>-</button>
        <span>{cantidad}</span>
        <button onClick={incrementar}>+</button>
      </div>
    </div>
  );
}


export {Menu,Card}
