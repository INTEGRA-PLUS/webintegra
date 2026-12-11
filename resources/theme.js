export default {
    /**
     * CONFIGURACIÓN DE COLORES DE LA EMPRESA (PLATILLA)
     * =================================================
     * Al estar creado como un archivo separado que Git rastrea, al cambiar
     * de rama de Git para la otra empresa, se cargarán sus propios colores 
     * en lugar de requerir cambios en el archivo .env (que Git ignora).
     */
    // Azul petróleo del isotipo de Belcom it. Lleva texto blanco encima (8.9:1)
    // y también sirve como color de texto sobre fondo claro.
    COLOR_PRINCIPAL: "#1e4f63",
    COLOR_SECUNDARIO: "#567784",
    COLOR_TERCIARIO: "#ffffff",
    // Mismo azul: se mantiene el token para los textos que lo usan.
    COLOR_PRINCIPAL_DEEP: "#1e4f63",
    // Azul grisáceo claro del logo: solo decorativo, nunca como texto.
    COLOR_ACENTO: "#a1b9c3",

    // Variantes calibradas para tener excelentes contrastes (Modo oscuro sofisticado)
    COLOR_PRINCIPAL_LIGHT: "#2f6479", // Azul medio para hovers y brillos
    COLOR_TERCIARIO_DARK: "#12323f",  // Azul petróleo profundo para textos y fondos oscuros

    // Diseño tecnológico (home oscuro, globo y partículas)
    COLOR_TINTA: "#061a22",   // Fondo casi negro con matiz petróleo
    COLOR_BRILLO: "#5fd0e2",  // Cian del logo aclarado: brillos, puntos y texto sobre fondo oscuro (11:1)
};
