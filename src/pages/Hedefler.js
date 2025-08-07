import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import '../money.css';

function Hedefler({ harcamalar }) {
    const [hedefler, setHedefler] = useState([]);
    const [yeniHedef, setYeniHedef] = useState({
        baslik: '',
        hedefMiktar: '',
        mevcutMiktar: '',
        kategori: '',
        bitisTarihi: '',
        aciklama: ''
    });
    const [showForm, setShowForm] = useState(false);
    const { currentTheme, accentColor } = useTheme();

    useEffect(() => {
        const kayitliHedefler = JSON.parse(localStorage.getItem('hedefler') || '[]');
        setHedefler(kayitliHedefler);
    }, []);

    const hedefEkle = (e) => {
        e.preventDefault();

        const hedef = {
            id: Date.now(),
            ...yeniHedef,
            hedefMiktar: Number(yeniHedef.hedefMiktar),
            mevcutMiktar: Number(yeniHedef.mevcutMiktar),
            olusturmaTarihi: new Date().toISOString(),
            tamamlandi: false
        };

        const yeniHedefler = [...hedefler, hedef];
        setHedefler(yeniHedefler);
        localStorage.setItem('hedefler', JSON.stringify(yeniHedefler));

        setYeniHedef({
            baslik: '',
            hedefMiktar: '',
            mevcutMiktar: '',
            kategori: '',
            bitisTarihi: '',
            aciklama: ''
        });
        setShowForm(false);
    };

    const hedefGuncelle = (id, yeniMiktar) => {
        const guncellenmisHedefler = hedefler.map(hedef => {
            if (hedef.id === id) {
                const yeniMevcutMiktar = hedef.mevcutMiktar + Number(yeniMiktar);
                return {
                    ...hedef,
                    mevcutMiktar: yeniMevcutMiktar,
                    tamamlandi: yeniMevcutMiktar >= hedef.hedefMiktar
                };
            }
            return hedef;
        });

        setHedefler(guncellenmisHedefler);
        localStorage.setItem('hedefler', JSON.stringify(guncellenmisHedefler));
    };

    const hedefSil = (id) => {
        const filtrelenmisHedefler = hedefler.filter(hedef => hedef.id !== id);
        setHedefler(filtrelenmisHedefler);
        localStorage.setItem('hedefler', JSON.stringify(filtrelenmisHedefler));
    };

    const ilerlemeYuzdesi = (hedef) => {
        return Math.min((hedef.mevcutMiktar / hedef.hedefMiktar) * 100, 100);
    };

    const kalanGun = (bitisTarihi) => {
        const bugun = new Date();
        const bitis = new Date(bitisTarihi);
        const fark = bitis - bugun;
        return Math.ceil(fark / (1000 * 60 * 60 * 24));
    };

    return (
        <div className="hedefler-container">
            <div className="hedefler-header">
                <h2 className="hedefler-baslik">🎯 Hedeflerim</h2>
                <button
                    className="hedef-ekle-btn"
                    onClick={() => setShowForm(!showForm)}
                    style={{ background: accentColor }}
                >
                    {showForm ? '✕ İptal' : '+ Yeni Hedef'}
                </button>
            </div>

            {/* Yeni Hedef Formu */}
            {showForm && (
                <div className="hedef-form-container" style={{ animation: 'slideDown 0.5s ease' }}>
                    <form onSubmit={hedefEkle} className="hedef-form">
                        <div className="form-grid">
                            <input
                                type="text"
                                placeholder="Hedef Başlığı"
                                value={yeniHedef.baslik}
                                onChange={(e) => setYeniHedef({ ...yeniHedef, baslik: e.target.value })}
                                required
                                className="hedef-input"
                            />

                            <input
                                type="number"
                                placeholder="Hedef Miktar (TL)"
                                value={yeniHedef.hedefMiktar}
                                onChange={(e) => setYeniHedef({ ...yeniHedef, hedefMiktar: e.target.value })}
                                required
                                className="hedef-input"
                            />

                            <input
                                type="number"
                                placeholder="Mevcut Miktar (TL)"
                                value={yeniHedef.mevcutMiktar}
                                onChange={(e) => setYeniHedef({ ...yeniHedef, mevcutMiktar: e.target.value })}
                                required
                                className="hedef-input"
                            />

                            <input
                                type="text"
                                placeholder="Kategori"
                                value={yeniHedef.kategori}
                                onChange={(e) => setYeniHedef({ ...yeniHedef, kategori: e.target.value })}
                                className="hedef-input"
                            />

                            <input
                                type="date"
                                value={yeniHedef.bitisTarihi}
                                onChange={(e) => setYeniHedef({ ...yeniHedef, bitisTarihi: e.target.value })}
                                required
                                className="hedef-input"
                            />

                            <textarea
                                placeholder="Açıklama"
                                value={yeniHedef.aciklama}
                                onChange={(e) => setYeniHedef({ ...yeniHedef, aciklama: e.target.value })}
                                className="hedef-textarea"
                            />
                        </div>

                        <button type="submit" className="hedef-kaydet-btn" style={{ background: accentColor }}>
                            Hedef Oluştur
                        </button>
                    </form>
                </div>
            )}

            {/* Hedefler Listesi */}
            <div className="hedefler-listesi">
                {hedefler.length === 0 ? (
                    <div className="bos-hedefler">
                        <div className="bos-hedef-icon">🎯</div>
                        <h3>Henüz hedef belirlemediniz</h3>
                        <p>İlk hedefinizi oluşturmak için "Yeni Hedef" butonuna tıklayın!</p>
                    </div>
                ) : (
                    hedefler.map(hedef => (
                        <div
                            key={hedef.id}
                            className={`hedef-kart ${hedef.tamamlandi ? 'tamamlandi' : ''}`}
                            style={{ animation: 'fadeInUp 0.6s ease' }}
                        >
                            <div className="hedef-baslik-alani">
                                <h3 className="hedef-baslik">{hedef.baslik}</h3>
                                {hedef.tamamlandi && (
                                    <span className="tamamlandi-badge">✅ Tamamlandı!</span>
                                )}
                                <button
                                    onClick={() => hedefSil(hedef.id)}
                                    className="hedef-sil-btn"
                                >
                                    🗑️
                                </button>
                            </div>

                            <div className="hedef-detaylar">
                                <div className="hedef-miktar">
                                    <span className="mevcut">{hedef.mevcutMiktar} TL</span>
                                    <span className="ayrac">/</span>
                                    <span className="hedef">{hedef.hedefMiktar} TL</span>
                                </div>

                                <div className="hedef-ilerleme">
                                    <div className="ilerleme-bar">
                                        <div
                                            className="ilerleme-dolu"
                                            style={{
                                                width: `${ilerlemeYuzdesi(hedef)}%`,
                                                background: ilerlemeYuzdesi(hedef) >= 100 ? '#28a745' : accentColor
                                            }}
                                        ></div>
                                    </div>
                                    <span className="ilerleme-yuzde">{ilerlemeYuzdesi(hedef).toFixed(1)}%</span>
                                </div>

                                <div className="hedef-bilgiler">
                                    <div className="hedef-bilgi">
                                        <span className="etiket">Kategori:</span>
                                        <span className="deger">{hedef.kategori || 'Belirtilmemiş'}</span>
                                    </div>

                                    <div className="hedef-bilgi">
                                        <span className="etiket">Bitiş Tarihi:</span>
                                        <span className="deger">
                                            {new Date(hedef.bitisTarihi).toLocaleDateString('tr-TR')}
                                            {kalanGun(hedef.bitisTarihi) > 0 && (
                                                <span className="kalan-gun"> ({kalanGun(hedef.bitisTarihi)} gün kaldı)</span>
                                            )}
                                        </span>
                                    </div>

                                    {hedef.aciklama && (
                                        <div className="hedef-aciklama">
                                            <span className="etiket">Açıklama:</span>
                                            <span className="deger">{hedef.aciklama}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Hızlı Miktar Ekleme */}
                                <div className="hizli-ekleme">
                                    <input
                                        type="number"
                                        placeholder="Miktar ekle"
                                        className="hizli-input"
                                        onKeyPress={(e) => {
                                            if (e.key === 'Enter') {
                                                const miktar = e.target.value;
                                                if (miktar > 0) {
                                                    hedefGuncelle(hedef.id, miktar);
                                                    e.target.value = '';
                                                }
                                            }
                                        }}
                                    />
                                    <button
                                        onClick={(e) => {
                                            const input = e.target.previousElementSibling;
                                            const miktar = input.value;
                                            if (miktar > 0) {
                                                hedefGuncelle(hedef.id, miktar);
                                                input.value = '';
                                            }
                                        }}
                                        className="hizli-ekle-btn"
                                        style={{ background: accentColor }}
                                    >
                                        Ekle
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Hedefler;