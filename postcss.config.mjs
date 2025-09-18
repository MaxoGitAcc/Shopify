const config = {
  plugins: ["@tailwindcss/postcss"],
  screens: {
    sm: '500px',    // mobile → default was 640px
    md: '700px',    // tablet → default was 768px
    lg: '900px',    // laptop → default was 1024px
    xl: '1200px',   // desktop → default was 1280px
    '2xl': '1400px' // very large screens
  },
};

export default config;
