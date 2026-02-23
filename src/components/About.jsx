import React from "react";
import "../styles/About.css";

export const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        <h2 className="section-title">Acerca de Mí</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Soy un motivador apasionado dedicado a inspirar a las personas a
              alcanzar su máximo potencial. Con años de experiencia en
              desarrollo personal y liderazgo, he ayudado a miles de personas a
              transformar sus vidas.
            </p>
            <p>
              Mi misión es empoderar a otros para que crean en sí mismos y tomen
              acción en sus sueños. A través de historias inspiradoras,
              herramientas prácticas y mentoría personal, trabajo contigo para
              crear un camino hacia el éxito.
            </p>
          </div>

          <div className="about-values">
            <div className="value-item">
              <div className="value-icon">🎯</div>
              <h3>Propósito</h3>
              <p>Ayudarte a descubrir tu verdadero propósito en la vida</p>
            </div>
            <div className="value-item">
              <div className="value-icon">💪</div>
              <h3>Empoderamiento</h3>
              <p>Te doy las herramientas para superar cualquier desafío</p>
            </div>
            <div className="value-item">
              <div className="value-icon">🚀</div>
              <h3>Crecimiento</h3>
              <p>Impulso tu desarrollo personal y profesional constantemente</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
