import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import '../money.css';

function HarcamaAnaliz({ harcamalar }) {
    const [haftalikData, setHaftalikData] = useState([]);
    const [kategoriData, setKategoriData] = useState([]);
    const [uyariMesaji, setUyariMesaji] = useState('');

    useEffect(() => {
        if (harcamalar.length === 0) return;

        // Haftalık analiz
        const haftalikAnaliz = hesaplaHaftalikAnaliz(harcamalar);
        setHaftalikData(haftalikAnaliz);

        // Kategori analizi
        const kategoriAnalizi = hesaplaKategoriAnalizi(harcamalar);
        setKategoriData(kategoriAnalizi);

        // Uyarı kontrolü
        const uyari = kontrolEtUyari(harcamalar);
        setUyariMesaji(uyari);
    }, [harcamalar]);

    const hesaplaHaftalikAnaliz = (harcamalar) => {
        const bugun = new Date();
        const haftalikData = [];

        // Son 7 gün için
        for (let i = 6; i >= 0; i--) {
            const gun = new Date(bugun);
            gun.setDate(gun.getDate() - i);
            const gunStr = gun.toISOString().split('T')[0];

            const gunHarcamalari = harcamalar.filter(h => h.tarih === gunStr);
            const gunToplam = gunHarcamalari.reduce((sum, h) => sum + h.tutar, 0);

            haftalikData.push({
                gun: gun.toLocaleDateString('tr-TR', { weekday: 'short' }),
                tutar: gunToplam,
                islemSayisi: gunHarcamalari.length
            });
        }

        return haftalikData;
    };

    const hesaplaKategoriAnalizi = (harcamalar) => {
        const kategoriMap = {};

        harcamalar.forEach(h => {
            const kategori = h.kategori || 'Diğer';
            kategoriMap[kategori] = (kategoriMap[kategori] || 0) + h.tutar;
        });

        return Object.entries(kategoriMap).map(([kategori, tutar]) => ({
            name: kategori,
            value: tutar
        }));
    };

    const kontrolEtUyari = (harcamalar) => {
        const bugun = new Date().toISOString().split('T')[0];
        const bugunHarcamalari = harcamalar.filter(h => h.tarih === bugun);
        const bugunToplam = bugunHarcamalari.reduce((sum, h) => sum + h.tutar, 0);

        // Günlük 500 TL üzeri uyarı
        if (bugunToplam > 500) {
            return `⚠️ Dikkat! Bugün ${bugunToplam} TL harcadınız. Günlük bütçenizi aştınız!`;
        }

        // Son 7 gün analizi
        const son7Gun = harcamalar.filter(h => {
            const harcamaTarihi = new Date(h.tarih);
            const bugun = new Date();
            const fark = bugun - harcamaTarihi;
            return fark <= 7 * 24 * 60 * 60 * 1000;
        });

        const haftalikToplam = son7Gun.reduce((sum, h) => sum + h.tutar, 0);

        if (haftalikToplam > 2000) {
            return `⚠️ Uyarı! Bu hafta ${haftalikToplam} TL harcadınız. Haftalık bütçenizi kontrol edin!`;
        }

        return '';
    };

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

    if (harcamalar.length === 0) {
        return (
            <div className="analiz-container">
                <h2 className="analiz-baslik">Harcama Analizi</h2>
                <div className="bos-analiz">
                    <p>Henüz harcama verisi yok.</p>
                    <p>Harcama ekleyerek analizleri görebilirsiniz.</p>
                </div>
            </div>
        );
    }

    const toplamHarcama = harcamalar.reduce((sum, h) => sum + h.tutar, 0);
    const ortalamaHarcama = toplamHarcama / harcamalar.length;

    return (
        <div className="analiz-container">
            <h2 className="analiz-baslik">Harcama Analizi</h2>

            {/* Uyarı Mesajı */}
            {uyariMesaji && (
                <div className="uyari-mesaji">
                    {uyariMesaji}
                </div>
            )}

            {/* Genel İstatistikler */}
            <div className="istatistik-kartlari">
                <div className="istatistik-kart">
                    <h3>Toplam Harcama</h3>
                    <p className="istatistik-deger">{toplamHarcama.toFixed(2)} TL</p>
                </div>
                <div className="istatistik-kart">
                    <h3>Ortalama Harcama</h3>
                    <p className="istatistik-deger">{ortalamaHarcama.toFixed(2)} TL</p>
                </div>
                <div className="istatistik-kart">
                    <h3>Toplam İşlem</h3>
                    <p className="istatistik-deger">{harcamalar.length} adet</p>
                </div>
            </div>

            {/* Haftalık Harcama Grafiği */}
            <div className="grafik-container">
                <h3>Son 7 Gün Harcama Analizi</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={haftalikData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="gun" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value} TL`, 'Tutar']} />
                        <Bar dataKey="tutar" fill="#8884d8" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Kategori Dağılımı Grafiği */}
            <div className="grafik-container">
                <h3>Kategori Bazlı Harcama Dağılımı</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={kategoriData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                        >
                            {kategoriData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value} TL`, 'Tutar']} />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Haftalık Detay Tablosu */}
            <div className="tablo-container">
                <h3>Haftalık Detay Tablosu</h3>
                <div className="tablo">
                    <table>
                        <thead>
                            <tr>
                                <th>Gün</th>
                                <th>Harcama (TL)</th>
                                <th>İşlem Sayısı</th>
                                <th>Durum</th>
                            </tr>
                        </thead>
                        <tbody>
                            {haftalikData.map((gun, index) => (
                                <tr key={index}>
                                    <td>{gun.gun}</td>
                                    <td>{gun.tutar.toFixed(2)} TL</td>
                                    <td>{gun.islemSayisi} adet</td>
                                    <td>
                                        {gun.tutar > 100 ? (
                                            <span className="durum-yuksek">Yüksek</span>
                                        ) : gun.tutar > 50 ? (
                                            <span className="durum-orta">Orta</span>
                                        ) : (
                                            <span className="durum-dusuk">Düşük</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Son Harcamalar Listesi */}
            <div className="harcama-listesi">
                <h3>Son Harcamalar</h3>
                <div className="harcama-ogeleri">
                    {harcamalar.slice(-10).reverse().map(h => (
                        <div key={h.id} className="harcama-oge">
                            <div className="harcama-bilgi">
                                <div className="harcama-tarih">{h.tarih}</div>
                                <div className="harcama-kategori">{h.kategori || 'Diğer'}</div>
                                <div className="harcama-sebep">{h.sebep}</div>
                                <div className="harcama-tutar">{h.tutar} TL</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
} const kontrolEtUyari = (harcamalar) => {
    const bugun = new Date().toISOString().split('T')[0];
    const bugunHarcamalari = harcamalar.filter(h => h.tarih === bugun);
    const bugunToplam = bugunHarcamalari.reduce((sum, h) => sum + h.tutar, 0);

    // GÜVENLİK UYARISI: Günlük 1000 TL üzeri şüpheli işlem
    if (bugunToplam > 1000) {
        return `🚨 GÜVENLİK UYARISI! Bugün ${bugunToplam} TL harcadınız. Bu normalden çok yüksek! Hesabınızın çalınmış olabileceğini kontrol edin!`;
    }

    // Günlük 500 TL üzeri uyarı
    if (bugunToplam > 500) {
        return `⚠️ Dikkat! Bugün ${bugunToplam} TL harcadınız. Günlük bütçenizi aştınız!`;
    }

    // Son 7 gün analizi
    const son7Gun = harcamalar.filter(h => {
        const harcamaTarihi = new Date(h.tarih);
        const bugun = new Date();
        const fark = bugun - harcamaTarihi;
        return fark <= 7 * 24 * 60 * 60 * 1000;
    });

    const haftalikToplam = son7Gun.reduce((sum, h) => sum + h.tutar, 0);

    // GÜVENLİK UYARISI: Haftalık 5000 TL üzeri şüpheli işlem
    if (haftalikToplam > 5000) {
        return `🚨 GÜVENLİK UYARISI! Bu hafta ${haftalikToplam} TL harcadınız. Bu çok yüksek! Hesabınızın güvenliğini kontrol edin!`;
    }

    if (haftalikToplam > 2000) {
        return `⚠️ Uyarı! Bu hafta ${haftalikToplam} TL harcadınız. Haftalık bütçenizi kontrol edin!`;
    }

    // Ani harcama artışı kontrolü
    const son3Gun = harcamalar.filter(h => {
        const harcamaTarihi = new Date(h.tarih);
        const bugun = new Date();
        const fark = bugun - harcamaTarihi;
        return fark <= 3 * 24 * 60 * 60 * 1000;
    });

    const son3GunToplam = son3Gun.reduce((sum, h) => sum + h.tutar, 0);
    const onceki3Gun = harcamalar.filter(h => {
        const harcamaTarihi = new Date(h.tarih);
        const bugun = new Date();
        const fark = bugun - harcamaTarihi;
        return fark > 3 * 24 * 60 * 60 * 1000 && fark <= 6 * 24 * 60 * 60 * 1000;
    });

    const onceki3GunToplam = onceki3Gun.reduce((sum, h) => sum + h.tutar, 0);

    // Ani artış kontrolü (3 katından fazla)
    if (onceki3GunToplam > 0 && son3GunToplam > onceki3GunToplam * 3) {
        return `�� ŞÜPHELİ İŞLEM! Son 3 günde harcamanız ${onceki3GunToplam} TL'den ${son3GunToplam} TL'ye çıktı. Hesabınızı kontrol edin!`;
    }

    return '';
};
export default HarcamaAnaliz;