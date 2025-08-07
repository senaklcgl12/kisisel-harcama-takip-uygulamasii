import React from 'react';
import '../money.css';

function AnaSayfa() {
    return (
        <div className="ana-sayfa-container">
            <div className="ana-sayfa-icerik">
                <h1 className="ana-sayfa-baslik">
                    HARCAMALARINI KOLAYCA TAKİP ET!
                </h1>
                <p className="ana-sayfa-yazi">
                    �� TakipApp ile tüm harcamalarına hızlıca kaydet, düzenle ve analiz et.
                    Kontrolü elinde tut, geleceğini planla! Güçlü analiz araçları ve
                    kullanıcı dostu arayüz ile harcamalarını yönetmek artık çok kolay!
                </p>
                <div style={{ marginTop: '30px' }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '20px',
                        flexWrap: 'wrap'
                    }}>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            backdropFilter: 'blur(10px)',
                            color: 'white',
                            padding: '15px 25px',
                            borderRadius: '25px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            border: '1px solid rgba(255, 255, 255, 0.3)'
                        }}>
                            📊 Detaylı Analiz
                        </div>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            backdropFilter: 'blur(10px)',
                            color: 'white',
                            padding: '15px 25px',
                            borderRadius: '25px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            border: '1px solid rgba(255, 255, 255, 0.3)'
                        }}>
                            💡 Akıllı Öneriler
                        </div>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            backdropFilter: 'blur(10px)',
                            color: 'white',
                            padding: '15px 25px',
                            borderRadius: '25px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            border: '1px solid rgba(255, 255, 255, 0.3)'
                        }}>
                            🔒 Güvenli Veri
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AnaSayfa;