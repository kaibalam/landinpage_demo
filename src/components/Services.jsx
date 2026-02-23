import React from "react";
import "../styles/Services.css";

export const Services = () => {
  const services = [
    {
      id: 1,
      title: "Mentoría Personal",
      description:
        "Sesiones de mentoría 1 a 1 para guiarte en tu camino de crecimiento personal",
      icon: "👤",
    },
    {
      id: 2,
      title: "Talleres de Desarrollo",
      description:
        "Talleres interactivos enfocados en habilidades clave para el éxito",
      icon: "📚",
    },
    {
      id: 3,
      title: "Entrenamientos en Grupo",
      description:
        "Programas de entrenamiento grupal para maximizar tu potencial",
      icon: "👥",
    },
    {
      id: 4,
      title: "Coaching Ejecutivo",
      description: "Coaching personalizado para líderes y emprendedores",
      icon: "🎖️",
    },
    {
      id: 5,
      title: "Seminarios Online",
      description:
        "Seminarios virtuales sobre motivación y desarrollo personal",
      icon: "💻",
    },
    {
      id: 6,
      title: "Consultoría Estratégica",
      description:
        "Estrategias personalizadas para alcanzar tus objetivos de vida",
      icon: "📊",
    },
  ];

  return (
    <section className="services">
      <div className="services-container">
        <h2 className="section-title">Mis Servicios</h2>
        <p className="section-subtitle">
          Soluciones diseñadas para tu crecimiento
        </p>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
