import { preview, setup } from '@aerogel/storybook';
import a11y from '@storybook/addon-a11y';
import docs from '@storybook/addon-docs';
import { definePreview } from '@storybook/vue3-vite';

import app from '@/main';

import './main.css';

setup(app);

export default definePreview({
    ...preview,
    addons: [docs(), a11y()],
    tags: ['autodocs'],
});
