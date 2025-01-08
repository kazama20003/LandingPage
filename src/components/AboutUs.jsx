import '../styles/components/AboutUs.css';
import AboutUsImg from '../assets/img/AboutUsImg.png';

function AboutUs() {
  return (
    <section id='about' className='aboutus-container'>
      <div className="encabezado-s">
        <div className="tittle-s">
          <span></span>
          <h5>ACERCA DE NOSOTROS</h5>
        </div>
        <h1 className="slogan">Tu socio en innovación digital.</h1>
        <p>Somos expertos en desarrollo de software dedicados a crear soluciones a medida que impulsan el crecimiento de tu negocio. Desde landing pages y ecommerce hasta sistemas ERP, combinamos tecnología avanzada con un enfoque personalizado para llevar tu empresa al siguiente nivel.</p>
      </div>

      <div className='aboutus-img-container'>
        <img src={AboutUsImg} alt="About Us" />
      </div>
    </section>
  );
}

export default AboutUs;
