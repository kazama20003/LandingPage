import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/components/Nav.css";

const handleScroll = (event, targetId, closeMenu) => {
  event.preventDefault();
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    window.scrollTo({
      top: targetElement.offsetTop,
      behavior: 'smooth'
    });
  }
  closeMenu(); // Cierra el menú después de hacer scroll
};

function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    document.body.classList.toggle('no-scroll', !isOpen)
  };

  const closeMenu = () => {
    setIsOpen(false);
    document.body.classList.remove('no-scroll')
  };

  return (
    <nav className="nav">
      <div className="container-info">
        <div className="nav-logo">
          <Link to="/" className="logo-link">
            <h1 className="logo-name">ZEN</h1>
          </Link>
        </div>
        <div className={`nav-links ${isOpen ? "open" : ""}`}>
          <ul>
            <div className="nav-item-container">
              <a  className="hoverable" href="#home" onClick={(e) => handleScroll(e, 'home', closeMenu)}>
                <span className="nav-link word white">Inicio</span>
                <span className="nav-link word black">Inicio</span>
              </a>
            </div>
            <li className="nav-item-container">
              <a className="hoverable" href="#about" onClick={(e) => handleScroll(e, 'about', closeMenu)}>
                <span className="nav-link word white">Acerca de nosotros</span>
                <span className="nav-link word black">Acerca de nosotros</span>
              </a>
            </li>
            <li className="nav-item-container">
              <a className="hoverable" href="#services" onClick={(e) => handleScroll(e, 'services', closeMenu)}>
                <span className="nav-link word white">Servicios</span>
                <span className="nav-link word black">Servicios</span>
              </a>
            </li>
            <li className="nav-item-container">
              <a className="hoverable" href="#testimonials" onClick={(e) => handleScroll(e, 'testimonials', closeMenu)}>
                <span className="nav-link word white">Testimonios</span>
                <span className="nav-link word black">Testimonios</span> 
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="nav-cta">
        <a className="btn" href="https://wa.link/voe0dy">
          Cotiza
        </a>
      </div>
      <div className="hamburger-menu" onClick={toggleMenu}>
        <span className={`bar ${isOpen ? "open" : ""}`}></span>
        <span className={`bar ${isOpen ? "open" : ""}`}></span>
        <span className={`bar ${isOpen ? "open" : ""}`}></span>
      </div>
    </nav>
  );
}

export default Nav;


