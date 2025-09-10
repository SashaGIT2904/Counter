// Card.jsx es el envoltorio visual, aplica estilos y dentro coloca lo que yo le pase como hijos (children).

import React from "react";

const Card = ({ children }) => {
  // "children" = todo lo que yo escriba entre <Card> y </Card> al usar el componente.
  return (
    // Uso la clase "counter-card"del index.css para darle fondo, padding y borde redondeado.
    <div className="counter-card">
      {children} {/* Aquí se renderiza lo que envuelvo dentro de <Card> */}
    </div>
  );
};

export default Card;
