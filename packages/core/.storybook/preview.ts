import '../dist/stencil-storybook-boilerplate/themes/light.css';
import '../dist/stencil-storybook-boilerplate/themes/dark.css';

import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview } from '@stencil/storybook-plugin';

const preview: Preview = {
  tags: ['autodocs'],
  decorators: [
    withThemeByClassName({
      themes: { Light: 'ssb-theme--light', Dark: 'ssb-theme--dark' },
      defaultTheme: 'Light',
      parentSelector: 'html',
    }),
  ],
};

export default preview;
