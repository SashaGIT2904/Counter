// Digit.jsx hace que pueda poner un número (ej: "7") o incluso un icono (ej: <i className="fa-..."/>).

import React from "react";

const Digit = ({ value }) => {
  // "value" es lo que quiero mostrar dentro del bloque.
  // Puede ser un string ("0"…"9") o un nodo React (como el icono del reloj).
  // Por ejemplo:
  //   <Digit value="7" />
  //   <Digit value={<i className="fa-regular fa-clock" />} />

  return (
    <div className="counter-digit">
      <span className="counter-digit__text">{value}</span>
    </div>
  );
};

export default Digit;
