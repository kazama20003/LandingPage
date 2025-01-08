import "../styles/components/footer.css";
import LocationIcon from "../assets/icons/LocationIcon";
import EmailIcon from "../assets/icons/EmailIcon";
import FacebookIcon from "../assets/icons/FacebookIcon";
import TiktokIcon from "../assets/icons/TiktokIcon";
import InstagramIcon from "../assets/icons/InstagramIcon";


function Footer() {
  return (
    <footer className="footer">
      <div className="container-footer">
        <div className="footer-top">
          <h2>Grandes ideas comienzan con una conversación</h2>
          <ul className="footer-top-direccion">
            <li>
              <LocationIcon 
                color={'none'}
                stroke={'black'}
                className="iconLocation"
              />
              <p>Arequipa - Peru</p>
            </li>
            <li>
              <EmailIcon
                color={'none'}
                stroke={'black'}
                className="EmailIcon"
              />
              <a href="zencompanyentreprise@gmail.com">zencompanyentreprise@gmail.com</a>
            </li>
          </ul>
        </div>

        <div className="footer-middle">
          <div className="footer-logo">
            {/* <img src="logo" alt="Company Logo" /> */}
            <h2>Zen Company</h2>
          </div>
          <div className="footer-links">
            <ul className="footer-links-informacion">
              <li><a href="#home">Inicio</a></li>
              <li><a href="#about">Nosotros</a></li>
              <li><a href="#services">Servicios</a></li>
              <li><a href="#testimonials">Testimonios</a></li>
             
            </ul>
          </div>
          <div className="footer-social">
            <ul className="footer-social-icons">
              <li><a href="https://www.facebook.com/profile.php?id=61565093523082">
                <FacebookIcon
                  color={'none'}
                  stroke={'black'}
                  className="iconLocation"
                /></a></li>
              <li><a href="https://www.tiktok.com/@zencompanyentreprise?lang=es">
                <TiktokIcon
                  color={'none'}
                  stroke={'black'}
                  className="iconLocation"
                /></a></li>
              <li><a href="https://www.instagram.com/zen.companye/">
                <InstagramIcon
                  color={'none'}
                  stroke={'black'}
                  className="iconLocation"
                /></a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <p>&copy; {new Date().getFullYear()} Zen Company. Todos los derechos reservados.</p>
          </div>
          
          <div className="footer-bottom-politicas">
            <div>
              <a href="#terms">Términos y Condiciones</a>
            </div>
            <a href="#privacy">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
