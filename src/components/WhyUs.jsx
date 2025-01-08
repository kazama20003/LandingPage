import "../styles/components/WhyUs.css";
import NextIcon from "../assets/icons/NextIcon";

function WhyUs() {
    return ( 
        <section className="section__us">
            <div className="section__us-information">
                <h2>¿Por qué nosotros?</h2>
                <p>Desarrollamos soluciones de software a medida para potenciar tu negocio: desde Landing Pages y tiendas ecommerce hasta sistemas ERP personalizados. Innovación y compromiso para alcanzar tus objetivos.
                </p>
                
                <button aria-label="Agenda una Cita Virtual">
                    <a href="https://wa.link/voe0dy">
                        Agenda una Cita Virtual 
                        <NextIcon
                                color={'none'}
                                stroke={'white'}
                                className="iconNext"
                        />
                    </a>
                </button>   
            </div>
        </section>
    );
}

export default WhyUs;
