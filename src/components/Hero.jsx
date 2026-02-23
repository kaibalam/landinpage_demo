import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setNextQuote, setRandomQuote } from "../redux/quoteSlice";
import "../styles/Hero.css";

export const Hero = () => {
  const dispatch = useDispatch();
  const { quotes, currentQuoteIndex } = useSelector((state) => state.quotes);
  const currentQuote = quotes[currentQuoteIndex];

  useEffect(() => {
    // Set random quote on component mount
    dispatch(setRandomQuote());

    // Change quote every 8 seconds
    const interval = setInterval(() => {
      dispatch(setNextQuote());
    }, 8000);

    return () => clearInterval(interval);
  }, [dispatch]);

  const handleNextQuote = () => {
    dispatch(setNextQuote());
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=600&fit=crop"
          alt="Hero background"
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <div className="quote-container">
          <h1 className="quote-text">"{currentQuote?.text}"</h1>
          <p className="quote-author">— {currentQuote?.author}</p>
          <button className="quote-button" onClick={handleNextQuote}>
            Siguiente Cita
          </button>
        </div>
      </div>
    </section>
  );
};
