import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState('dark');
    const [accentColor, setAccentColor] = useState('#667eea');

    // Tema tanımları
    const themes = {
        dark: {
            name: 'dark',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            text: '#ffffff',
            cardBackground: 'rgba(255, 255, 255, 0.1)',
            borderColor: 'rgba(255, 255, 255, 0.2)'
        },
        light: {
            name: 'light',
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            text: '#ffffff',
            cardBackground: 'rgba(255, 255, 255, 0.1)',
            borderColor: 'rgba(255, 255, 255, 0.2)'
        },
        ocean: {
            name: 'ocean',
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            text: '#ffffff',
            cardBackground: 'rgba(255, 255, 255, 0.1)',
            borderColor: 'rgba(255, 255, 255, 0.2)'
        },
        sunset: {
            name: 'sunset',
            background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            text: '#ffffff',
            cardBackground: 'rgba(255, 255, 255, 0.1)',
            borderColor: 'rgba(255, 255, 255, 0.2)'
        }
    };

    // Vurgu renkleri
    const accentColors = [
        '#667eea',
        '#f093fb',
        '#f5576c',
        '#4facfe',
        '#43e97b',
        '#fa709a',
        '#ffecd2',
        '#a8edea'
    ];

    const changeTheme = (themeName) => {
        setCurrentTheme(themeName);
        localStorage.setItem('selectedTheme', themeName);
    };

    const changeAccentColor = (color) => {
        setAccentColor(color);
        localStorage.setItem('selectedAccentColor', color);
    };

    useEffect(() => {
        const savedTheme = localStorage.getItem('selectedTheme');
        const savedAccentColor = localStorage.getItem('selectedAccentColor');

        if (savedTheme && themes[savedTheme]) {
            setCurrentTheme(savedTheme);
        }

        if (savedAccentColor) {
            setAccentColor(savedAccentColor);
        }
    }, []);

    const value = {
        currentTheme: themes[currentTheme],
        themes,
        changeTheme,
        accentColor,
        accentColors,
        changeAccentColor
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};