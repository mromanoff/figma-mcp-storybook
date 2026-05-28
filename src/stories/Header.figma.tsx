import figma from '@figma/code-connect';

import { Header } from './Header';

/**
 * Second Code Connect mapping — use this as the pattern to copy for new
 * components.
 *
 * Two things this example demonstrates that Button didn't:
 *
 *  1. DESIGN props map; BEHAVIOR props are stubbed. Figma has no concept of an
 *     onClick handler, so callback props like onLogin/onLogout get harmless
 *     stubs (() => {}). Only map props that correspond to something visible in
 *     the design.
 *
 *  2. figma.boolean's VALUE-MAPPING form. A Figma boolean ("Logged In") can
 *     drive a richer code value than plain true/false — here it maps to the
 *     presence of a `user` object vs. undefined.
 *
 * Replace the URL and confirm the Figma property names ('Logged In',
 * 'User name') match your component. Validate with: npm run figma:parse
 */
figma.connect(
  Header,
  'https://www.figma.com/design/FILE_KEY/Your-File?node-id=NODE_ID',
  {
    props: {
      user: figma.boolean('Logged In', {
        true: { name: figma.string('User name') },
        false: undefined,
      }),
    },
    example: ({ user }) => (
      <Header
        user={user}
        onLogin={() => {}}
        onLogout={() => {}}
        onCreateAccount={() => {}}
      />
    ),
  },
);
