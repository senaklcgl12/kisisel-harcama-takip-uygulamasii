import React from 'react';
import { useTheme } from '../context/ThemeContext';
import '../money.css';

function ThemeSettings({ isOpen, onClose }) {
    const { currentTheme, themes, changeTheme, accentColor, accentColors, changeAccentColor } = useTheme();

    if (!isOpen) return null;

    // Güvenlik kontrolü
    if (!themes || !accentColors) {
        return (
            <div className="theme-settings-overlay" onClick={onClose}>
                <div className="theme-settings-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="theme-settings-header">
                        <h2>🎨 Tema Ayarları</h2>
                        <button className="close-btn" onClick={onClose}>✕</button>
                    </div>
                    <div className="theme-settings-content">
                        <p style={{ color: 'white', textAlign: 'center' }}>Tema ayarları yükleniyor...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="theme-settings-overlay" onClick={onClose}>
            <div className="theme-settings-modal" onClick={(e) => e.stopPropagation()}>
                <div className="theme-settings-header">
                    <h2>🎨 Tema Ayarları</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="theme-settings-content">
                    {/* Tema Seçenekleri */}
                    <div className="theme-section">
                        <h3>🌙 Tema Modu</h3>
                        <div className="theme-buttons">
                            {Object.entries(themes).map(([key, theme]) => (
                                <button
                                    key={key}
                                    className={`theme-btn ${currentTheme.name === key ? 'active' : ''}`}
                                    onClick={() => changeTheme(key)}
                                    style={{
                                        background: theme.background,
                                        color: theme.text,
                                        border: currentTheme.name === key ? `3px solid ${accentColor}` : '2px solid rgba(255,255,255,0.2)'
                                    }}
                                >
                                    <div className="theme-preview">
                                        <div className="preview-header" style={{ background: theme.background }}>
                                            <div className="preview-dot" style={{ background: theme.text }}></div>
                                            <div className="preview-dot" style={{ background: theme.text }}></div>
                                            <div className="preview-dot" style={{ background: theme.text }}></div>
                                        </div>
                                        <div className="preview-content" style={{ background: theme.background }}>
                                            <div className="preview-line" style={{ background: theme.text }}></div>
                                            <div className="preview-line short" style={{ background: theme.text }}></div>
                                        </div>
                                    </div>
                                    <span className="theme-name">
                                        {key === 'dark' && '🌙 Karanlık'}
                                        {key === 'light' && '☀️ Aydınlık'}
                                        {key === 'ocean' && '🌊 Okyanus'}
                                        {key === 'sunset' && '🌅 Gün Batımı'}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Vurgu Renkleri */}
                    <div className="theme-section">
                        <h3>🎨 Vurgu Rengi</h3>
                        <div className="accent-buttons">
                            {accentColors.map((color, index) => (
                                <button
                                    key={index}
                                    className={`accent-btn ${accentColor === color ? 'active' : ''}`}
                                    onClick={() => changeAccentColor(color)}
                                    style={{
                                        background: color,
                                        border: accentColor === color ? '3px solid white' : '2px solid rgba(255,255,255,0.2)',
                                        boxShadow: accentColor === color ? `0 0 15px ${color}` : 'none'
                                    }}
                                >
                                    <span className="accent-name">
                                        {color === '#667eea' && '🔵 Mavi'}
                                        {color === '#f093fb' && '🟣 Mor'}
                                        {color === '#f5576c' && '🔴 Kırmızı'}
                                        {color === '#4facfe' && '🔵 Açık Mavi'}
                                        {color === '#43e97b' && '🟢 Yeşil'}
                                        {color === '#fa709a' && '🌸 Pembe'}
                                        {color === '#ffecd2' && '🟡 Sarı'}
                                        {color === '#a8edea' && '🟢 Turkuaz'}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Önizleme */}
                    <div className="theme-section">
                        <h3>👁️ Önizleme</h3>
                        <div className="theme-preview-container" style={{ background: currentTheme.background }}>
                            <div className="preview-nav" style={{ background: currentTheme.background }}>
                                <div className="preview-nav-item" style={{ color: currentTheme.text }}>Ana Sayfa</div>
                                <div className="preview-nav-item" style={{ color: currentTheme.text }}>Harcama Ekle</div>
                                <div className="preview-nav-item" style={{ color: currentTheme.text }}>Analiz</div>
                                <div className="preview-nav-item" style={{
                                    background: accentColor,
                                    color: 'white',
                                    borderRadius: '15px',
                                    padding: '5px 15px'
                                }}>Tema</div>
                            </div>
                            <div className="preview-card" style={{
                                background: 'rgba(255,255,255,0.1)',
                                border: '1px solid rgba(255,255,255,0.2)',
                                borderRadius: '15px',
                                padding: '20px',
                                margin: '20px'
                            }}>
                                <div className="preview-title" style={{ color: currentTheme.text, fontSize: '18px', fontWeight: 'bold' }}>
                                    Tema Önizleme
                                </div>
                                <div className="preview-text" style={{ color: currentTheme.text, opacity: 0.8, marginTop: '10px' }}>
                                    Bu nasıl görünecek
                                </div>
                                <button className="preview-button" style={{
                                    background: accentColor,
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    padding: '10px 20px',
                                    marginTop: '15px',
                                    cursor: 'pointer'
                                }}>
                                    Örnek Buton
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="theme-settings-footer">
                    <button className="save-btn" onClick={onClose} style={{ background: accentColor }}>
                        ✅ Kaydet ve Kapat
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ThemeSettings;