import React, { useState, useEffect } from 'react';
import './App.css';
import AnaSayfa from './pages/AnaSayfa';
import HarcamaEkle from './pages/HarcamaEkle';
import HarcamaAnaliz from './pages/HarcamaAnaliz';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import ThemeSettings from './components/ThemeSettings';
import './money.css';
import Hedefler from './pages/Hedefler';

function AppContent() {
  const [aktifSayfa, setAktifSayfa] = useState('anasayfa');
  const [showThemeSettings, setShowThemeSettings] = useState(false);
  const [harcamalar, setHarcamalar] = useState([]);
  const { currentTheme, accentColor } = useTheme();

  const harcamaEkle = (yeniHarcama) => {
    const yeniListe = [...harcamalar, { ...yeniHarcama, id: Date.now() }];
    setHarcamalar(yeniListe);
    localStorage.setItem('harcamalar', JSON.stringify(yeniListe));
  };

  const sayfaGoster = () => {
    switch (aktifSayfa) {
      case 'anasayfa':
        return <AnaSayfa />;
      case 'harcama-ekle':
        return <HarcamaEkle harcamaEkle={harcamaEkle} />;
      case 'harcama-analiz':
        return <HarcamaAnaliz harcamalar={harcamalar} />;
      default:
        return <AnaSayfa />;
      case 'hedefler':
        return <Hedefler harcamalar={harcamalar} />;
    }
  };

  return (
    <div
      className="App"
      style={{
        background: currentTheme.background,
        color: currentTheme.text,
        minHeight: '100vh',
        transition: 'background 0.5s'
      }}
    >
      <nav className="nav-menu">
        <div className="nav-left">
          <button onClick={() => setAktifSayfa('anasayfa')}>Ana Sayfa</button>
          <button onClick={() => setAktifSayfa('harcama-ekle')}>Harcama Ekle</button>
          <button onClick={() => setAktifSayfa('harcama-analiz')}>Harcama Analizi</button>
          <button onClick={() => setAktifSayfa('hedefler')}>�� Hedefler</button>
        </div>
        <div className="nav-right">
          <button
            style={{
              background: accentColor,
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
            onClick={() => setShowThemeSettings(true)}
          >
            🎨 Tema
          </button>
        </div>
      </nav>

      <main>
        {sayfaGoster()}
      </main>

      <ThemeSettings
        isOpen={showThemeSettings}
        onClose={() => setShowThemeSettings(false)}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;