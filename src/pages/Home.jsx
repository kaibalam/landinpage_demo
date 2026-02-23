import React from "react";
import { Hero, About, Services, Testimonials, Contact } from "../components";

export const Home = () => {
  return (
    <main className="main">
      <section id="inicio">
        <Hero />
      </section>

      <section id="sobre">
        <About />
      </section>

      <section id="servicios">
        <Services />
      </section>

      <section id="testimonios">
        <Testimonials />
      </section>

      <section id="contacto">
        <Contact />
      </section>
    </main>
  );
};
