// Este componente recibe los segundos por props y los muestra en pantalla como 6 dígitos.

import React from "react";
import Digit from "./Digit";
import Card from "./Card";

const Home = ({ seconds = 0 }) => {
  // Convierto los segundos en string y los relleno a 6 posiciones con ceros a la izquierda.
  // Ej: 42 -> "000042".
  const padded = String(seconds).padStart(6, "0");

  // Hago split en el string con letras sueltas para poder mostrar cada dígito por separado.
  const digits = padded.split("");

  return (
    <div className="counter-page">
      {/* Card es el contenedor con fondo negro para que se vea como una tarjetita. */}
      <Card>
        <Digit
          value={
            <i
              className="fa-regular fa-clock counter-icon"
              aria-hidden="true"
            />
          }
        />

        {/* Muestro los 6 dígitos. 
           - Uso .map para recorrer el array y creo un <Digit> por cada carácter.
           - key={i} es para que React identifique cada elemento del listado.
        */}
        {digits.map((d, i) => (
          <Digit key={i} value={d} />
        ))}
      </Card>
    </div>
  );
};

export default Home;
