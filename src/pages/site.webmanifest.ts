import { target } from '../lib/locales.mjs';
import { homes } from '../lib/site';
export const GET = () => {
  const d = homes.find((h) => h.id === (target.id === 'ru' ? 'ru' : 'en'))!.data as any;
  return new Response(JSON.stringify({ name: d.title, short_name: 'Anymetric', description: d.orgDescription, icons: [192, 512].map((s) => ({ src: `/android-chrome-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })), theme_color: '#fafafa', background_color: '#fafafa', display: 'standalone', start_url: '/' }, null, 2));
};
