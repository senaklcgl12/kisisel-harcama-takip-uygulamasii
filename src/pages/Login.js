import React, { useState } from 'react';
import '../money.css';

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError('Lütfen tüm alanları doldurun');
            return;
        }

        if (isRegistering) {
            // Kayıt işlemi
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const existingUser = users.find(user => user.email === email);

            if (existingUser) {
                setError('Bu email zaten kayıtlı');
                return;
            }

            const newUser = {
                id: Date.now(),
                email,
                password,
                createdAt: new Date().toISOString()
            };

            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            // Otomatik giriş yap
            onLogin(newUser);
        } else {
            // Giriş işlemi
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);

            if (!user) {
                setError('Email veya şifre hatalı');
                return;
            }

            onLogin(user);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2 className="login-title">
                    {isRegistering ? 'Hesap Oluştur' : 'Giriş Yap'}
                </h2>

                <form onSubmit={handleSubmit} className="login-form">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="login-input"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Şifre"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="login-input"
                        required
                    />

                    {error && <div className="error-message">{error}</div>}

                    <button type="submit" className="login-button">
                        {isRegistering ? 'Kayıt Ol' : 'Giriş Yap'}
                    </button>
                </form>

                <div className="login-switch">
                    <button
                        onClick={() => setIsRegistering(!isRegistering)}
                        className="switch-button"
                    >
                        {isRegistering ? 'Zaten hesabınız var mı? Giriş yapın' : 'Hesabınız yok mu? Kayıt olun'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Login;