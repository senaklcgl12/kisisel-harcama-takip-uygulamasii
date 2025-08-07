import React, { useState } from 'react';
import '../money.css';

function Profile({ user, onLogout, onUpdateProfile }) {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user.name || '');
    const [budget, setBudget] = useState(user.budget || 0);

    const handleSave = () => {
        const updatedUser = {
            ...user,
            name,
            budget: Number(budget)
        };

        // Kullanıcı bilgilerini güncelle
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.map(u =>
            u.id === user.id ? updatedUser : u
        );
        localStorage.setItem('users', JSON.stringify(updatedUsers));

        onUpdateProfile(updatedUser);
        setIsEditing(false);
    };

    return (
        <div className="profile-container">
            <div className="profile-card">
                <h2 className="profile-title">Profil Bilgileri</h2>

                <div className="profile-info">
                    <div className="info-item">
                        <label>Email:</label>
                        <span>{user.email}</span>
                    </div>

                    <div className="info-item">
                        <label>Ad Soyad:</label>
                        {isEditing ? (
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="profile-input"
                            />
                        ) : (
                            <span>{name || 'Belirtilmemiş'}</span>
                        )}
                    </div>

                    <div className="info-item">
                        <label>Aylık Bütçe:</label>
                        {isEditing ? (
                            <input
                                type="number"
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                                className="profile-input"
                            />
                        ) : (
                            <span>{budget ? `${budget} TL` : 'Belirtilmemiş'}</span>
                        )}
                    </div>

                    <div className="info-item">
                        <label>Kayıt Tarihi:</label>
                        <span>{new Date(user.createdAt).toLocaleDateString('tr-TR')}</span>
                    </div>
                </div>

                <div className="profile-actions">
                    {isEditing ? (
                        <>
                            <button onClick={handleSave} className="save-button">
                                Kaydet
                            </button>
                            <button onClick={() => setIsEditing(false)} className="cancel-button">
                                İptal
                            </button>
                        </>
                    ) : (
                        <button onClick={() => setIsEditing(true)} className="edit-button">
                            Düzenle
                        </button>
                    )}

                    <button onClick={onLogout} className="logout-button">
                        Çıkış Yap
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Profile;