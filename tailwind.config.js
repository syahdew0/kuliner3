/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./public/**/*.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#6F4E37', // Espresso Brown
                    50: '#FFF8F0',
                    100: '#F5E6D3',
                    200: '#E6D4B8',
                    300: '#C9A876',
                    400: '#A07856',
                    500: '#6F4E37',
                    600: '#5A3E2B',
                    700: '#462F21',
                    800: '#2C1810',
                    900: '#1A0E09',
                },
                secondary: {
                    DEFAULT: '#F5E6D3', // Cream/Latte
                    50: '#FFFAF0',
                    100: '#FFF8E1',
                    200: '#F5E6D3',
                    300: '#E6D4B8',
                    400: '#D7C4A3',
                    500: '#C8B48E',
                    600: '#B9A479',
                    700: '#9A8A67',
                    800: '#7B7055',
                    900: '#5C5643',
                },
                accent: {
                    DEFAULT: '#C17817', // Rich Caramel
                    50: '#FFF4E6',
                    100: '#FFE9CC',
                    200: '#FFD699',
                    300: '#FFC366',
                    400: '#FFB033',
                    500: '#C17817',
                    600: '#9A6012',
                    700: '#73480E',
                    800: '#4D3009',
                    900: '#261805',
                },
                dark: '#2C1810',
                light: '#FFFAF0',
                'coffee-dark': '#3E2723',
                'coffee-medium': '#8D6E63',
                'coffee-light': '#D7CCC8',
                cream: '#FFF8E1',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in',
                'slide-up': 'slideUp 0.6s ease-out',
                'slide-in-right': 'slideInRight 0.6s ease-out',
                'float': 'float 3s ease-in-out infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideInRight: {
                    '0%': { transform: 'translateX(20px)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '112': '28rem',
                '128': '32rem',
            },
            borderRadius: {
                '4xl': '2rem',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
