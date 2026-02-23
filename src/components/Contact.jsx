import React from "react";
import { useForm } from "../hooks/useForm";
import { useDispatch } from "react-redux";
import {
  setContactData,
  setLoading,
  setError,
  setSubmitted,
} from "../redux/contactSlice";
import "../styles/Contact.css";

export const Contact = () => {
  const dispatch = useDispatch();
  const form = useForm({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleContactSubmit = async (values) => {
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      // Simulate API call
      console.log("Enviando formulario:", values);

      // Here you would normally call: await apiClient.post('/contact', values)
      // For now, we'll simulate with a timeout
      await new Promise((resolve) => setTimeout(resolve, 1000));

      dispatch(setContactData(values));
      dispatch(setSubmitted(true));
      form.resetForm();

      // Hide success message after 5 seconds
      setTimeout(() => {
        dispatch(setSubmitted(false));
      }, 5000);
    } catch (error) {
      dispatch(
        setError("Error al enviar el mensaje. Por favor, intenta de nuevo.")
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <section className="contact">
      <div className="contact-container">
        <h2 className="section-title">Ponte en Contacto</h2>
        <p className="section-subtitle">¡Hablemos sobre tu próximo paso!</p>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-item">
              <div className="info-icon">📧</div>
              <h3>Email</h3>
              <p>luis@mendesmotvador.com</p>
            </div>
            <div className="info-item">
              <div className="info-icon">📱</div>
              <h3>Teléfono</h3>
              <p>+34 (555) 123-4567</p>
            </div>
            <div className="info-item">
              <div className="info-icon">📍</div>
              <h3>Ubicación</h3>
              <p>Madrid, España</p>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={form.handleSubmit(handleContactSubmit)}
          >
            <div className="form-group">
              <label htmlFor="name">Nombre *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.values.name}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                placeholder="Tu nombre"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.values.email}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                placeholder="tu@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Teléfono</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={form.values.phone}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                placeholder="+34 (555) 123-4567"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Asunto *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={form.values.subject}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                placeholder="Asunto del mensaje"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensaje *</label>
              <textarea
                id="message"
                name="message"
                value={form.values.message}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                placeholder="Tu mensaje"
                rows="5"
                required
              ></textarea>
            </div>

            {form.isSubmitting && <p className="form-status">Enviando...</p>}

            <button
              type="submit"
              className="submit-button"
              disabled={form.isSubmitting}
            >
              {form.isSubmitting ? "Enviando..." : "Enviar Mensaje"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
