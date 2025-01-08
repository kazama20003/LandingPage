import { useEffect, useState } from "react";

// eslint-disable-next-line react/prop-types
function Contador({target}) {

  const [count, setCount] = useState(0);

  useEffect(() => {
    const increment = target / 150; // Controla la velocidad de la animación
    const updateCount = () => {
      setCount((prevCount) => {
        if (prevCount < target) {
          return Math.ceil(prevCount + increment);
        } else {
          clearInterval(intervalId); // Detiene la animación cuando alcanza el objetivo
          return target;
        }
      });
    };

    const intervalId = setInterval(updateCount, 10); // Actualiza cada 10 ms

    return () => clearInterval(intervalId); // Limpia el intervalo al desmontar el componente
  }, [target]);

  return(
    <span>{count}</span>
  )
}

export default Contador;