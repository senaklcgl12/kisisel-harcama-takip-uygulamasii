import React, { useState } from 'react';
import '../money.css';

function HarcamaEkle({ harcamaEkle }) {
    const [tutar, setTutar] = useState('');
    const [tarih, setTarih] = useState('');
    const [sebep, setSebep] = useState('');
    const [kategori, setKategori] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!tutar || !tarih || !sebep) return;
        harcamaEkle({
            id: Date.now(),
            tutar: Number(tutar),
            tarih,
            kategori,
            sebep
        });
        setTutar('');
        setTarih('');
        setSebep('');
        setKategori('');
    };

    return (
        <div className="harcama-container">
            <h2 className="harcama-header">Harcama Ekle</h2>
            <form onSubmit={handleSubmit} className="harcama-form">
                <input
                    type="number"
                    placeholder="Tutar"
                    value={tutar}
                    onChange={(e) => setTutar(e.target.value)}
                    required
                />
                <input
                    type="date"
                    value={tarih}
                    onChange={(e) => setTarih(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Sebep"
                    value={sebep}
                    onChange={(e) => setSebep(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Kategori (isteğe bağlı)"
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                />
                <button type="submit">Ekle</button>
            </form>
        </div>
    );
}

export default HarcamaEkle;