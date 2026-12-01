/*
 * Copy shown inside the CSS-drawn media placeholders.
 * TODO(content): all of this disappears once real images and video loops replace the placeholders.
 */
import type { WireKind } from '@/types/media';

export const MOCK_MEDIA_LABEL = 'Placeholder for a looping screen recording';

export const WIRE_MEDIA_LABELS: Record<WireKind, string> = {
  hero: 'Wireframe of the home page and the shop',
  shop: 'Wireframe of a shop overview with a login notice',
  notice: 'Wireframes of the three access notices',
  flow: 'Diagram of the four account states',
  flows: 'Overview of the designed login, account and checkout screens',
};

export const WIRE_SHOP_NOTICE = {
  chip: 'Professionals only',
  title: 'Order after login',
};

export const WIRE_NOTICES = [
  { chip: 'Guest', title: 'Order after login', link: 'Log in | Create account' },
  { chip: 'No access', title: 'Order with a B2B account only', link: 'Contact us' },
  { chip: 'In review', title: 'Your B2B access is being checked', link: 'Questions? Contact' },
];

export const WIRE_FLOW_STATES = [
  { step: 'State 1', title: 'Guest', text: 'Sees every product and price.' },
  { step: 'State 2', title: 'Private account', text: 'Orders home tests right away.' },
  { step: 'State 3', title: 'In review', text: 'Staff check the proof.' },
  { step: 'State 4', title: 'B2B account', text: 'Orders in all three professional shops.' },
];

export const WIRE_FLOW_LANES = ['Login and registration', 'Account', 'Checkout'];
