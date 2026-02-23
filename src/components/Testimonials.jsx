import React from "react";
import "../styles/Testimonials.css";

export const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "María González",
      role: "Emprendedora",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      text: "Luis me ayudó a creer en mi potencial. Hoy tengo mi propio negocio exitoso.",
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      role: "Ejecutivo",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "Su coaching transformó mi carrera profesional completamente.",
    },
    {
      id: 3,
      name: "Laura Martínez",
      role: "Estudiante",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      text: "Encontré claridad y propósito gracias a las sesiones de mentoría.",
    },
    {
      id: 1,
      name: "María González",
      role: "Emprendedora",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      text: "Luis me ayudó a creer en mi potencial. Hoy tengo mi propio negocio exitoso.",
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      role: "Ejecutivo",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "Su coaching transformó mi carrera profesional completamente.",
    },
    {
      id: 3,
      name: "Laura Martínez",
      role: "Estudiante",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      text: "Encontré claridad y propósito gracias a las sesiones de mentoría.",
    },
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <h2 className="section-title">Lo Que Dicen Mis Clientes</h2>
        <p className="section-subtitle">Historias de transformación y éxito</p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="author-image"
                />
                <div className="author-info">
                  <h4 className="author-name">{testimonial.name}</h4>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
