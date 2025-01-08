import "../styles/components/Testimonios.css";
import StarIcon from "../assets/icons/StarIcon";
import girlImage from "../assets/img/girl.png";
import boy from "../assets/img/boy.png";

function Testimonios() {
  const testimonios = [
    {
      image: girlImage,
      name: "Maria Valenzuela",
      date: "15/03/2023",
      description:
        "Zen nos acompañó desde el inicio del proyecto con una consultoría muy detallada que identificó nuestras debilidades y oportunidades en el mercado. Luego, desarrollaron un software personalizado para la gestión de nuestros clientes que ha optimizado significativamente nuestro tiempo de respuesta y ha mejorado la experiencia del cliente. Su enfoque en la atención al cliente y su rapidez de respuesta fueron cruciales para que lográramos estos resultados. Estamos muy contentos con el servicio y continuaremos trabajando con ellos.",
    },
    {
      image:boy,
      name: "Javier S.",
      date: "07/11/2023",
      description:
        "Contratamos a Zen para que nos ayudara a lanzar un nuevo producto al mercado y la experiencia ha sido excelente. Desde el desarrollo del software hasta la estrategia de marketing digital, el equipo de Zen mostró un alto nivel de profesionalismo y creatividad. Implementaron una campaña de marketing innovadora que captó la atención de nuestro público objetivo de inmediato. Además, desarrollaron una aplicación móvil que fue fundamental para la captación de nuevos clientes. Gracias a su experiencia, logramos superar nuestras expectativas de ventas en menos de seis meses. Definitivamente, Zen es un socio estratégico para nuestro crecimiento.",
    },
    {
      image: girlImage,
      name: "Laura Gutierrez",
      date: "21/05/2023",
      description:
        "Gracias a la estrategia de marketing digital de Zen, nuestras ventas aumentaron un 30% en tan solo tres meses. ¡Gran equipo!",
    },
    {
      image:boy,
      name: "Fernando Ticona",
      date: " 04/08/2023",
      description:
        "La consultoría de Zen nos ayudó a definir mejor nuestros objetivos y mejorar la eficiencia de nuestros procesos internos. Excelente servicio.",
    },
    {
      image: girlImage,
      name: "Ana R.",
      date: " 10/01/2024",
      description:
        "Zen transformó nuestra página web en solo unas semanas. Aumentaron nuestras visitas y lograron un diseño atractivo y moderno. ¡Muy satisfechos con los resultados!",
    },
    {
      image:boy,
      name: "Paul Ortega",
      date: "25/02/2024",
      description:
        "Trabajar con Zen ha sido una experiencia muy profesional. Su equipo de desarrollo cumplió con nuestros requerimientos a la perfección. ¡Recomendados al 100%!"
    },
  ];

  // eslint-disable-next-line react/prop-types
  const TestimonioCard = ({ name, date, description,image }) => (
    <article className="testimonio__list-target">
      <div className="tarjeta-content">
        <div className="tarjeta-content-superior">
          <div className="foto-container">
          <img src={image} alt={name} className="testimonio-foto" />
          </div>
          <div className="tarjeta-header">
            <h3>{name}</h3>
            <div className="icons">
              {Array(5)
                .fill()
                .map((_, i) => (
                  <StarIcon key={i} color={"#FACA14"} />
                ))}
            </div>
          </div>
        </div>
        <div className="tarjeta-descripcion">
          <p>{description}</p>
        </div>
        <time className="tarjeta-fecha">{date}</time>
      </div>
    </article>
  );

  return (
    <section id="testimonials" className="testimonios-section">
      <div className="encabezado-testimonios">
        <div className="ebtestimonios-spacing">
          <div className="tittle-testimonios">
            <span></span>
            <h5>LO QUE NUESTROS CLIENTES DICEN</h5>
          </div>
          <h1 className="slogan-testimonios">
          Nuestro compromiso es tu éxito. Descubre cómo nuestras soluciones han impulsado a empresas a crecer e innovar en el mundo digital.
          </h1>
        </div>
      </div>

      <div className="testimonios__list">
        <TestimonioCard {...testimonios[0]} />
        <div className="flexbox">
          <TestimonioCard {...testimonios[2]} />
          <TestimonioCard {...testimonios[3]} />
        </div>
        <TestimonioCard {...testimonios[1]} />
        {/* <div className="flexbox">
          <TestimonioCard {...testimonios[4]} />
          
        </div> */}
      </div>
    </section>
  );
}

export default Testimonios;
