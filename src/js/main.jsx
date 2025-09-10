import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./components/Home";
import "../styles/index.css";
// Creo el "root" que irá al <div id="root"> del index.html
const root = ReactDOM.createRoot(document.getElementById("root"));

// Variable donde guardo cuántos segundos han pasado
let seconds = 0;

// Función que mostrará la interfaz con el valor actual de seconds
function render() {
  root.render(
    // StrictMode ayuda en el desarrollo
    <React.StrictMode>
      {/* Le paso el prop seconds a Home */}
      <Home seconds={seconds} />
    </React.StrictMode>
  );
}

// Muestra la interfaz al cargar la página (empieza con 000000)
render();

// Cada 1000 ms aumento seconds y vuelvo a renderizar la interfaz
const intervalId = setInterval(() => {
  seconds += 1; // sumo un segundo
  render(); // muestro de nuevo la interfaz
}, 1000);
