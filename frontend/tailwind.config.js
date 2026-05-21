/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                amazon: {
                    light: '#232F3E',
                    DEFAULT: '#131921',
                    yellow: '#f0c14b',
                    orange: '#ff9900'
                }
            }
        },
    },
    plugins: [],
}
