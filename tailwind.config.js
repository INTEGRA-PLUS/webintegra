import themeColors from './resources/theme.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./resources/**/*.{js,jsx,ts,tsx,blade.php}",
  ],
  theme: {
    extend: {
      colors: {
        tevesat: {
          // COLOR_PRINCIPAL - Se usa para acentos, botones y secciones destacadas
          primary: themeColors.COLOR_PRINCIPAL,
          // COLOR_SECUNDARIO (Negro/Gris) - Se usa para fondos oscuros y contrastes elegantes
          secondary: themeColors.COLOR_SECUNDARIO,
          // COLOR_TERCIARIO (Blanco) - Base para textos y fondos claros
          tertiary: themeColors.COLOR_TERCIARIO,
          
          'primary-light': themeColors.COLOR_PRINCIPAL_LIGHT,
          'tertiary-dark': themeColors.COLOR_TERCIARIO_DARK,
          // COLOR_PRINCIPAL_DEEP - Para texto sobre fondo claro.
          'primary-deep': themeColors.COLOR_PRINCIPAL_DEEP,
          // COLOR_ACENTO - Solo decorativo (puntos, degradados), nunca como texto.
          accent: themeColors.COLOR_ACENTO,
          // Diseño tecnológico: fondo oscuro y brillo cian.
          ink: themeColors.COLOR_TINTA,
          glow: themeColors.COLOR_BRILLO,
        },
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      animation: {
        bounce: 'bounce 2s infinite',
        marquee: 'marquee 40s linear infinite',
        'ping-slow': 'ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite',
        'spin-slow': 'spin 24s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
