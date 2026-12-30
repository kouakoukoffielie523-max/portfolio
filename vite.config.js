import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        react(),
        laravel({
            input: ['resources/css/dashboard.css', 'resources/js/dashboard-liquid-ether.jsx', 'resources/css/login.css', 'resources/css/project-create.css', 'resources/css/portfolio-entry.css', 'resources/css/app.css', 'resources/js/app.js', 'resources/css/contact.css', 'resources/css/contact-scene.css', 'resources/css/contact-lightfall.css', 'resources/js/contact-sling.jsx', 'resources/js/contact-aero.jsx', 'resources/js/contact-lightfall.jsx'],
            refresh: true,
            fonts: [
                bunny('Instrument Sans', {
                    weights: [400, 500, 600],
                }),
            ],
        }),
        tailwindcss(),
    ],
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});


