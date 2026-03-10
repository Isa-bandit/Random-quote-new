

import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [currentQuote, setCurrentQuote] = useState('');
  const [currentAuthor, setCurrentAuthor] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const getQuote = () => {
    setIsLoading(true);
    setError('');

    const randomKey = Math.floor(Math.random() * 999999);
    const script = document.createElement('script');
    const callbackName = 'jsonp_callback_' + Math.round(100000 * Math.random());

    const timeout = setTimeout(() => {
      setError('Превышено время ожидания. Попробуйте ещё раз.');
      setIsLoading(false);
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
      delete window[callbackName];
    }, 10000);

    window[callbackName] = function(data) {
      clearTimeout(timeout);
      
      try {
        const quoteText = data.quoteText ? data.quoteText.trim() : 'Цитата недоступна';
        const authorName = data.quoteAuthor ? data.quoteAuthor.trim() : 'Неизвестен';
        
        setCurrentQuote(quoteText);
        setCurrentAuthor(authorName);
        setError('');
      } catch (error) {
        setError('Ошибка при обработке данных');
      } finally {
        if (document.head.contains(script)) {
          document.head.removeChild(script);
        }
        delete window[callbackName];
        setIsLoading(false);
      }
    };

    script.onerror = function() {
      clearTimeout(timeout);
      setError('Не удалось загрузить цитату. Попробуйте ещё раз.');
      setIsLoading(false);
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
      delete window[callbackName];
    };

 const fetchQuote = async () => {
  const proxy = "https://corsproxy.io?"; // Free reliable proxy
  const url = `http://api.forismatic.com`;

  try {
    const response = await fetch(proxy + encodeURIComponent(url));
    const data = await response.json();
    console.log(`${data.quoteText} — ${data.quoteAuthor}`);
  } catch (error) {
    console.error("Error fetching quote:", error);
  }
};
    document.head.appendChild(script);
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div className="app-container">
      <div className="quote-container">
        <h1 className="app-title">Генератор цитат</h1>
        
        <div className="quote-box">
          {isLoading ? (
            <p className="loading">
              <span className="loader"></span>
              Загрузка цитаты...
            </p>
          ) : error ? (
            <div className="error-message">
              <p className="error-text">{error}</p>
            </div>
          ) : (
            <>
              <p className="quote-text">"{currentQuote}"</p>
              <p className="quote-author">— {currentAuthor}</p>
            </>
          )}
        </div>
        
        <div className="button-container">
          <button 
            className="new-quote-btn"
            onClick={getQuote}
            disabled={isLoading}
          >
            {isLoading ? 'Загрузка...' : 'Новая цитата'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
