import figma from '@figma/code-connect';

import { Button } from './Button';

/**
 * Code Connect mapping for the Figma Button Component Set.
 * Node: https://www.figma.com/design/IYosXrs8laZGjx2lGiafkw/mcp-poc?node-id=24-14
 *
 * Variant property 'Variant' (Primary | Secondary) maps to `variant`.
 * State (Default | Hover) is a CSS :hover state, not a React prop.
 *
 * To publish:  npx figma connect publish  (requires FIGMA_ACCESS_TOKEN in .env)
 * To validate: npx figma connect parse
 */
figma.connect(
  Button,
  'https://www.figma.com/design/IYosXrs8laZGjx2lGiafkw/mcp-poc?node-id=24-14',
  {
    props: {
      variant: figma.enum('Variant', {
        Primary: 'primary',
        Secondary: 'secondary',
      }),
      label: figma.string('label'),
    },
    example: ({ variant, label }) => (
      <Button variant={variant} label={label ?? 'Submit'} />
    ),
  },
);
