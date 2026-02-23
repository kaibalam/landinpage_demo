import React from "react";
import "../styles/Header.css";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Luis Mendes</h1>
          <p className="tagline">Motivador</p>
        </div>

        <button className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMenuOpen ? "open" : ""}`}>
          <a href="#inicio" onClick={handleNavClick}>
            Inicio
          </a>
          <a href="#sobre" onClick={handleNavClick}>
            Sobre Mí
          </a>
          <a href="#servicios" onClick={handleNavClick}>
            Servicios
          </a>
          <a href="#testimonios" onClick={handleNavClick}>
            Testimonios
          </a>
          <a href="#contacto" onClick={handleNavClick}>
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
};
