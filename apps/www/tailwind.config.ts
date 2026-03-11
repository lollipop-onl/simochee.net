import { addDynamicIconSelectors } from '@iconify/tailwind';
import type { Config } from 'tailwindcss';

export default {
  plugins: [addDynamicIconSelectors()],
} satisfies Config;
