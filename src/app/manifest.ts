import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Amrut Gawade',
    short_name: 'Amrut',
    description: 'Portfolio of Amrut Gawade, software engineer in Mumbai.',
    start_url: '/',
    display: 'browser',
    background_color: '#D6D7D6',
    theme_color: '#D6D7D6',
    icons: [
      { src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
