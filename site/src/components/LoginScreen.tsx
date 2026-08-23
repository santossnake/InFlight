import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: (userRole: 'e991' | 'SAN') => void;
  darkMode?: boolean;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, darkMode }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const u = username.trim();
    const p = password.trim();
    if (u === 'e991' && p === 'e991') {
      setError('');
      onLogin('e991');
    } else if (u === 'SAN' && p === 'SAN') {
      setError('');
      onLogin('SAN');
    } else {
      setError('Utilizador ou palavra-passe incorretos.');
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      width: '100vw',
      backgroundColor: darkMode ? '#0a192f' : '#f0f4f8',
      color: darkMode ? '#ffffff' : '#002046',
      fontFamily: 'Arial, sans-serif',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        backgroundColor: darkMode ? '#112240' : '#ffffff',
        color: darkMode ? '#ffffff' : '#002046',
        borderRadius: '12px',
        padding: '40px 30px',
        width: '100%',
        maxWidth: '400px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        border: '1px solid var(--border-color, rgba(255,255,255,0.1))',
        textAlign: 'center'
      }}>
        {/* Emblem / Badge Header */}
        <div style={{
          width: '70px',
          height: '70px',
          borderRadius: '50%',
          backgroundColor: '#002046',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px auto',
          fontSize: '1.8em',
          fontWeight: 'bold',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}>
          991
        </div>

        <h1 style={{
          fontSize: '1.4em',
          fontWeight: 'bold',
          letterSpacing: '1px',
          margin: '0 0 5px 0',
          color: darkMode ? '#ffffff' : '#002046'
        }}>
          ESQUADRA 991
        </h1>
        <p style={{
          fontSize: '0.85em',
          opacity: 0.7,
          margin: '0 0 30px 0',
          letterSpacing: '0.5px'
        }}>
          INFLIGHT GUIDE — ACESSO RESTRITO
        </p>

        {error && (
          <div style={{
            backgroundColor: 'rgba(211, 47, 47, 0.1)',
            color: '#d32f2f',
            border: '1px solid #d32f2f',
            padding: '10px',
            borderRadius: '6px',
            fontSize: '0.85em',
            marginBottom: '20px',
            fontWeight: 'bold'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', fontSize: '0.8em', fontWeight: 'bold', marginBottom: '5px', opacity: 0.8 }}>
              UTILIZADOR
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Introduza o utilizador"
              required
              autoFocus
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '6px',
                border: '1px solid #ccc',
                backgroundColor: darkMode ? '#1b2a47' : '#f5f7fa',
                color: 'inherit',
                fontSize: '1em',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', fontSize: '0.8em', fontWeight: 'bold', marginBottom: '5px', opacity: 0.8 }}>
              PALAVRA-PASSE
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Introduza a palavra-passe"
              required
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '6px',
                border: '1px solid #ccc',
                backgroundColor: darkMode ? '#1b2a47' : '#f5f7fa',
                color: 'inherit',
                fontSize: '1em',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: '10px',
              padding: '14px',
              backgroundColor: '#002046',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              fontSize: '1em',
              letterSpacing: '1px',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
              transition: 'opacity 0.2s'
            }}
          >
            ENTRAR
          </button>
        </form>
      </div>
    </div>
  );
};
