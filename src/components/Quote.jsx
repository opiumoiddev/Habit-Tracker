import { useState, useEffect } from 'react';
import { QUOTES } from '../utils/constants';
import './Quote.css';

export default function Quote() {
  const [index, setIndex] = useState(() =>
    Math.floor(Math.random() * QUOTES.length)
  );
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % QUOTES.length);
        setFade(true);
      }, 400);
    }, 12000);

    return () => clearInterval(timer);
  }, []);

  const quote = QUOTES[index];

  return (
    <div className={`quote-card ${fade ? 'quote-visible' : 'quote-hidden'}`}>
      <span className="quote-mark" aria-hidden="true">"</span>
      <p className="quote-text">{quote.text}</p>
      <span className="quote-author">— {quote.author}</span>
    </div>
  );
}
