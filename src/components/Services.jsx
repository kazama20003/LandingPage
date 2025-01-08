import "../styles/components/Services.css";
import ArrowCircleIcon from "./../assets/icons/ArrowCircleIcon";

function Services() {
  return (
    <section id='services' className="services-section">
      <div className="services-container">
        <div className="encabezado-s">
          <div className="tittle-s">
            <span></span>
            <h5>NUESTROS SERVICIOS</h5>
          </div>
          <h1 className="slogan">
            Conectamos tus objetivos con el mundo digital: innovación, eficiencia y resultados.
          </h1>
          <p>
            Descubre cómo nuestras soluciones en diseño web, comercio electrónico y gestión empresarial pueden ayudarte a alcanzar el éxito que mereces.
          </p>
        </div>
        <div className="services-list">
          <div className="target-item">
            <div>
              <h2>LANDING PAGE</h2>
              <span>Páginas informativas profesionales</span>
            </div>
            <p>
              Atrae y convierte a tus visitantes con páginas de aterrizaje diseñadas para captar la atención. Perfectas para campañas de marketing, productos o eventos.
            </p>
            <ul>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Diseño atractivo.</span>
              </li>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Optimización para conversiones.</span>
              </li>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Integración con herramientas de marketing.</span>
              </li>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Velocidades de carga óptima</span>
              </li>
            </ul>
            <a className="btn-c" href="https://wa.link/voe0dy">Solicita una cotización</a>
          </div>

          <div className="target-item">
            <div>
              <h2>ECOMMERCE</h2>
              <span>Tiendas en línea personalizadas</span>
            </div>
            <p>
              Lleva tu negocio al mundo digital con una tienda online segura, rápida y adaptada a tus necesidades.
            </p>
            <ul>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Pasarelas de pago integradas.</span>
              </li>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Gestión de inventario y pedidos.</span>
              </li>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Diseño adaptable.</span>
              </li>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Experiencia de usuario optimizada.</span>
              </li>
            </ul>
            <a className="btn-c" href="https://wa.link/voe0dy">Solicita una cotización</a>
          </div>

          <div className="target-item">
            <div>
              <h2>ERP</h2>
              <span>Sistemas de gestión empresarial</span>
            </div>
            <p>
              Optimiza la gestión de tu negocio con una solución ERP integral que te permite controlar inventario, ventas, finanzas y más.
            </p>
            <ul>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Automatización de procesos empresariales.</span>
              </li>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Reportes en tiempo real y análisis de datos.</span>
              </li>
              <li>
                <ArrowCircleIcon width={"24"} height={"24"} color={"white"} />
                <span>Integración con otros sistemas.</span>
              </li>
            </ul>
            <a className="btn-c" href="https://wa.link/voe0dy">Solicita una cotización</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
