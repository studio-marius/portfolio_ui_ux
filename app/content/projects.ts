/*
 * All projects, in display order. The order sets the project numbers (01, 02, ...),
 * the "Next" links and the sidebar tree.
 * Adding a project only needs a new entry here plus its media files.
 *
 * This file is also imported by react-router.config.ts (to list the pages to prerender).
 * React Router loads that config through Vite but without the `@/` alias, so besides types
 * this file only imports media files, with relative paths.
 */
import langfelderBusinessCard from '../assets/projects/langfelder-bio-kartoffel/business-card.webp';
import langfelderFamily from '../assets/projects/langfelder-bio-kartoffel/family.webp';
import langfelderHeroBackground from '../assets/projects/langfelder-bio-kartoffel/langfelder-hero_bg.webp';
import langfelderHeroSubject from '../assets/projects/langfelder-bio-kartoffel/langfelder-hero_subject.webp';
import langfelderLaptopVarieties from '../assets/projects/langfelder-bio-kartoffel/laptop-varieties.webp';
import langfelderPhoneFamily from '../assets/projects/langfelder-bio-kartoffel/phone-family.webp';
import langfelderPhoneVarieties from '../assets/projects/langfelder-bio-kartoffel/langfelder-phone.webp';
import blackTieDraft1 from '../assets/projects/black-tie-clubbing-2024/draft-1.webp';
import blackTieDraft2 from '../assets/projects/black-tie-clubbing-2024/draft-2.webp';
import blackTieDraft3 from '../assets/projects/black-tie-clubbing-2024/draft-3.webp';
import blackTieDraft4 from '../assets/projects/black-tie-clubbing-2024/draft-4.webp';
import blackTieDraft5 from '../assets/projects/black-tie-clubbing-2024/draft-5.webp';
import blackTieDraft6 from '../assets/projects/black-tie-clubbing-2024/draft-6.webp';
import blackTiePoster from '../assets/projects/black-tie-clubbing-2024/poster.webp';
import blackTiePostDressCode from '../assets/projects/black-tie-clubbing-2024/post-dress-code.webp';
import blackTiePostEvent from '../assets/projects/black-tie-clubbing-2024/post-event.webp';
import blackTiePostRaffle from '../assets/projects/black-tie-clubbing-2024/post-raffle.webp';
import blackTiePostSponsors from '../assets/projects/black-tie-clubbing-2024/post-sponsors.webp';
import blackTieTickets from '../assets/projects/black-tie-clubbing-2024/tickets.webp';
import mangroveCanFront from '../assets/projects/mangrove-energy/can-front.webp';
import mangroveCanLabel from '../assets/projects/mangrove-energy/can-label.webp';
import mangroveCansOnTheRocks from '../assets/projects/mangrove-energy/cans-on-the-rocks.webp';
import mangroveShopLaptop from '../assets/projects/mangrove-energy/shop-laptop.webp';
import vellapFigma from '../assets/projects/vellap/vellap-figma.webp';
import vellapFooter from '../assets/projects/vellap/vellap-footer.webp';
import vellapHeroBackground from '../assets/projects/vellap/vellap-hero-bg.webp';
import vellapPhone from '../assets/projects/vellap/vellap-phone.webp';
import vellapShop from '../assets/projects/vellap/vellap-shop.webp';
import vellapSingleProduct from '../assets/projects/vellap/vellap-single-product.webp';
import vellapStateGuest from '../assets/projects/vellap/vellap-state1.webp';
import vellapStateNoAccess from '../assets/projects/vellap/vellap-state2.webp';
import vellapStateReview from '../assets/projects/vellap/vellap-state3.webp';
import vellapHeroShop from '../assets/projects/vellap/vellap-hero-s1.webp';
import vellapHeroFlow from '../assets/projects/vellap/vellap-hero-s2.webp';
import type { ProjectMedia } from '@/types/media';
import type { Project, ProjectCategoryInfo } from '@/types/project';

/* Hero: a laptop on a concrete block in front of a soft blue and cream background. Both
   images are 5:4 (the background at twice the size). */
const LANGFELDER_HERO: ProjectMedia = {
  type: 'layered',
  background: { src: langfelderHeroBackground, width: 4836, height: 3868 },
  subject: { src: langfelderHeroSubject, width: 2418, height: 1934 },
  alt: 'A laptop on a concrete block showing the home page of langfelder-biokartoffel.at, with the headline "Langfelder Bio Erdäpfel" over a pond and fields.',
};

/* Hero: the V-Flow page behind and the shop in front, tilted against each other on a blue to
   cream gradient (5:4), placed like the wireframe hero. */
const VELLAP_HERO: ProjectMedia = {
  type: 'pages',
  background: { src: vellapHeroBackground, width: 2418, height: 1934 },
  pages: [
    { src: vellapHeroFlow, width: 1114, height: 1460 },
    { src: vellapHeroShop, width: 1118, height: 1678 },
  ],
  alt: 'Two pages of vellap.de on a blue gradient: the dark V-Flow page headed "Don\'t fight complexity. Just flow.", and in front of it the shop with its grid of rapid tests.',
};

/* Graphic design projects, taken over from the previous portfolio site. */
const MANGROVE_HERO: ProjectMedia = {
  type: 'image',
  src: mangroveCansOnTheRocks,
  width: 2400,
  height: 1769,
  alt: 'Two MANGROVE energy drink cans standing on a rock by the water, beside someone sitting in jeans.',
};

const MANGROVE_SHOP_LAPTOP = { src: mangroveShopLaptop, width: 2000, height: 1278 };
const MANGROVE_CAN_FRONT = { src: mangroveCanFront, width: 753, height: 1400 };
const BLACK_TIE_HERO: ProjectMedia = {
  type: 'image',
  src: blackTieTickets,
  width: 2400,
  height: 1622,
  alt: 'Two Black Tie Clubbing tickets lying on grey concrete.',
};

/* Social posts are 1:1, poster drafts A-format. */
const SQUARE_POST = { width: 1080, height: 1080 };
const POSTER_DRAFT = { width: 849, height: 1200 };

export const PROJECT_CATEGORIES: ProjectCategoryInfo[] = [
  { id: 'product', label: 'Product', pluralLabel: 'Product' },
  { id: 'web', label: 'Web', pluralLabel: 'Web' },
  { id: 'graphic', label: 'Graphic design', pluralLabel: 'Graphic design' },
  { id: 'experiment', label: 'Experiment', pluralLabel: 'Experiments' },
];

export const PROJECTS: Project[] = [
  {
    slug: 'vellap',
    title: 'VELLAP',
    category: 'web',
    year: 2026,
    summary:
      'One shop for private buyers and three verified professional shops. Management asked for three more sites.',
    media: VELLAP_HERO,
    caseStudy: {
      intro:
        'One shop for private and professional customers of a diagnostics manufacturer, where only verified professionals can order professional products.',
      heroMedia: VELLAP_HERO,
      achievements: [
        { text: 'Three more websites requested by VELLAP after launch', isEmphasized: true },
        'One B2C shop plus three verified professional shops',
        'Flows tested with the client before the build',
      ],
      roles: ['Strategy and design lead', 'Technical lead'],
      scope: ['4 shop areas, 2 account groups', '4 account states'],
      tools: ['Figma', 'WordPress, WooCommerce, Bricks'],
      problem:
        'VELLAP sells rapid tests to private people, practices, pharmacies, labs and resellers. The old shop was open to professionals only. It had to welcome private customers too, without letting anyone unverified order professional products or see B2B terms.',
      solution:
        'Everyone can browse everything. What you can order depends on one thing, your account status. The shop explains that status at every step, so nobody hits a dead end.',
      sections: [
        {
          label: 'Access model',
          heading: 'Two groups instead of a role for everyone.',
          paragraphs: [
            'New professional customers start with a private account, so they can log in and buy home tests on day one. Their proof is checked in the background, then the account moves to the professional group.',
            'After approval the original role no longer matters. Only private or professional does.',
          ],
          decision: {
            considered: 'One role per customer type, each with its own shop access.',
            chosen: 'Two groups. Private and professional.',
            why: 'One rule a customer can understand and staff can maintain.',
          },
          media: { type: 'wire', kind: 'flow' },
        },
        {
          label: 'States',
          heading: 'Every state has its own message.',
          paragraphs: [
            'A guest is led to the login. A logged-in customer without professional access is told what is missing. During the review the customer sees that the check is running and what still works in the meantime.',
            'The notice sits where the order button would be, and never looks like one.',
          ],
          media: {
            type: 'stack',
            images: [
              { src: vellapStateGuest, width: 1860, height: 432 },
              { src: vellapStateNoAccess, width: 1860, height: 428 },
              { src: vellapStateReview, width: 1862, height: 412 },
            ],
            alt: 'Three shop notices: "Bestellen kannst du nach der Anmeldung" for guests, "Bestellen nur mit B2B-Konto" for customers without professional access, and "Dein B2B-Zugang wird gerade geprüft" while the access is reviewed.',
          },
        },
        {
          label: 'Shop structure',
          heading: 'Four shops, one account.',
          paragraphs: [
            'Home tests, tests for practices and pharmacies, components and reagents, and products for resellers each have their own shop with its own overview.',
            'Prices are visible to everyone. That was a deliberate change, because hidden prices made the shop feel closed.',
          ],
          media: {
            type: 'cutout',
            image: { src: vellapShop, width: 2020, height: 1374 },
            alt: 'A MacBook showing a VELLAP shop overview: rapid tests with their prices in a grid, under the notice "Bestellen kannst du nach der Anmeldung".',
          },
        },
        {
          label: 'Product pages',
          heading: 'One page per test.',
          paragraphs: [
            'Every test has its own page: photo, price and pack size first, the details folded into description, more information and shipping.',
            'The page is the same for every visitor. Only whether the test can be ordered depends on the account.',
          ],
          media: {
            type: 'cutout',
            image: { src: vellapSingleProduct, width: 2020, height: 1374 },
            alt: 'A MacBook showing the product page of the Streptokokken A rapid test, with its price of 23,80 euros, article details and tabs for description, more information and shipping.',
          },
        },
        {
          label: 'Prototypes',
          heading: 'Decided in Figma, not in code.',
          paragraphs: [
            'Registration, login, account and checkout were designed with every state, hover and error message before development started.',
            'The verification flow went through several clickable variants that were tested together with VELLAP.',
          ],
          media: {
            type: 'image',
            src: vellapFigma,
            width: 2228,
            height: 1810,
            alt: 'Figma board with three rows of screens: login and registration, the account page and the checkout process.',
          },
        },
        {
          label: 'Service pages',
          heading: 'Three services, three pages.',
          paragraphs: [
            'Beyond the shop, the whole website was redesigned. The three core service areas of VELLAP were worked out, and each got its own page that explains it in more detail.',
          ],
          media: {
            type: 'image',
            src: vellapPhone,
            width: 2000,
            height: 1500,
            alt: 'A phone on a concrete step showing a dark VELLAP page with the claim "Don\'t fight complexity. Just flow." and the button "Jetzt Projekt starten".',
          },
        },
        {
          label: 'Visual language',
          heading: 'One look for the whole platform.',
          paragraphs: [
            'The existing brand identity was developed further into one visual language for the shop and the website alike.',
            'Every page ends in the same footer, with a large slanted headline and the invitation to get in touch.',
          ],
          media: {
            type: 'cutout',
            image: { src: vellapFooter, width: 1633, height: 1652 },
            alt: 'A laptop, tilted in the air, showing the VELLAP footer: the large slanted headline "Du entscheidest" over a blue circle, next to "Neugierig? Lass uns sprechen."',
          },
        },
      ],
      outcome: [
        { label: 'Shipped', value: 'Live at vellap.de' },
        {
          label: 'Result',
          value:
            'After the launch, management asked for the websites of three more companies in the network.',
        },
        { label: 'Worked with', value: 'Management, graphics and marketing at VELLAP' },
      ],
      liveUrl: 'https://vellap.de',
    },
  },
  {
    // The Freelancing row in skills.ts links here.
    slug: 'langfelder-bio-kartoffel',
    title: 'Langfelder Bio Kartoffel',
    category: 'web',
    year: 2025,
    summary:
      'An organic family farm with no online presence now gets enquiries from several Austrian states, not just its region.',
    media: LANGFELDER_HERO,
    caseStudy: {
      intro:
        'The first website for an organic potato farm in the Waldviertel, run by one family since 1992. Brand identity, photography, design and build.',
      heroMedia: LANGFELDER_HERO,
      achievements: [
        'The farm now gets enquiries from several Austrian states, not only from its own region',
      ],
      roles: ['Design and development', 'Brand identity and photography'],
      scope: [
        'Logo, colour and type concept',
        'Responsive website, SEO',
        'Photos of farm, family, potatoes',
      ],
      tools: ['Figma', 'React, Vite, Tailwind CSS, GSAP', 'Photoshop, Illustrator'],
      problem:
        'The Semper family has grown organic potatoes in Langfeld since 1992 and sells them from a self-service stand on the farm. They had no website and no other online presence, so nobody outside the region could find them.',
      solution:
        'A complete visual identity with logo, colours and type, and a responsive website built on it. Photos of the farm, the family and the potatoes do most of the talking, so the farm comes across as close, trustworthy and proud of its quality.',
      sections: [
        {
          label: 'Varieties',
          heading: 'Regional. Organic. Fresh from the field.',
          paragraphs: [
            'The potatoes got their own product photos that show their quality and freshness. The arch from the logo sits behind each variety and ties the site to the brand.',
            'Each variety lists how it cooks and which dishes it suits, from salads to mash and chips.',
          ],
          media: {
            type: 'cutout',
            image: { src: langfelderLaptopVarieties, width: 2000, height: 1278 },
            alt: 'A laptop showing the varieties Ditta and Agria, each on a wooden board in front of a yellow arch.',
          },
        },
        {
          label: 'The family business',
          heading: 'Real people, real quality.',
          paragraphs: [
            'Handwritten accents and a bright potato yellow are used sparingly, to bring out the family character of the farm.',
            'Photos of the farm and the family, taken for the project, make the site feel personal and honest.',
          ],
          media: {
            type: 'image',
            src: langfelderFamily,
            width: 1600,
            height: 880,
            alt: 'The Semper family, three generations, standing together in a field with cows grazing behind them.',
          },
        },
        {
          label: 'The logo',
          heading: 'A mark that tells where it comes from.',
          paragraphs: [
            'The mark combines three symbols: the village chapel of Langfeld for the bond with home, three waves for the river Lainsitz that runs past the village, and the fields where the potatoes grow.',
            'An arched frame holds them together and stands for openness, trust and a family that works side by side.',
          ],
          media: {
            type: 'image',
            src: langfelderBusinessCard,
            width: 1600,
            height: 1200,
            alt: 'Business card with the Langfelder logo, the chapel, waves and fields inside an arched frame, lying on a wooden chair.',
          },
        },
        {
          label: 'Concept and build',
          heading: 'From Figma prototype to React.',
          paragraphs: [
            'I planned the site in Figma with wireframes and prototypes, then built it with React and Tailwind CSS.',
            'The focus was a clear page structure that works on every screen size, and an atmosphere that reflects the family farm and its region.',
          ],
          media: {
            type: 'mockups',
            images: [
              { src: langfelderPhoneFamily, width: 1046, height: 2159 },
              { src: langfelderPhoneVarieties, width: 1046, height: 2159 },
            ],
            alt: 'The site on two phones: two children with a sack of potatoes above the heading "Wir sind die Familie Semper", and the Ditta variety on a wooden board, with the dishes it suits highlighted in yellow.',
          },
        },
      ],
      outcome: [
        { label: 'Shipped', value: 'Live at langfelder-biokartoffel.at' },
        {
          label: 'Result',
          value:
            'Since the launch, enquiries come not only from the region but from several Austrian states.',
        },
        { label: 'Delivered', value: 'Logo, colour and type concept, photography, website' },
        { label: 'Worked with', value: 'The Semper family' },
      ],
      liveUrl: 'https://langfelder-biokartoffel.at',
    },
  },
  {
    slug: 'black-tie-clubbing-2024',
    title: 'Black Tie Clubbing 2024',
    category: 'graphic',
    year: 2024,
    summary:
      'One look from poster to Instagram, for a graduation party the regional paper called a full success.',
    media: BLACK_TIE_HERO,
    caseStudy: {
      intro:
        'The advertising for the graduation clubbing of HTL Krems in Zwettl: posters, flyers, tickets and Instagram posts in one look.',
      heroMedia: BLACK_TIE_HERO,
      achievements: [
        'One look across posters, tickets and Instagram',
        'Called a full success by the regional paper NÖN',
      ],
      roles: ['Event marketing', 'Print design'],
      scope: ['Poster, flyer and tickets', 'Four Instagram posts', 'Several design rounds'],
      tools: ['Photoshop, InDesign'],
      problem:
        'The graduation clubbing of HTL Krems at its Zwettl site needed effective advertising, to reach as many guests as possible and make the event visible across the region.',
      solution:
        'An advertising concept with posters, flyers, tickets and four targeted Instagram posts about the event, the sponsors, the dress code and the raffle prizes.',
      sections: [
        {
          label: 'Print',
          heading: 'Poster. Flyer. Tickets.',
          paragraphs: [
            'At the heart of the Black Tie Clubbing identity is a portrait that is deliberately cut off. The missing head makes the poster stand out from the crowd and draws the eye straight to the title.',
            'Minimal type keeps everything legible, while a signal red picks out the most important information.',
          ],
          media: {
            type: 'gallery',
            look: 'print',
            images: [{ src: blackTiePoster, width: 1076, height: 1600 }],
            alt: "The Black Tie Clubbing poster in a black frame: a suit and tie without a head under the title, the date 16 November in red, and the sponsors' logos below.",
          },
        },
        {
          label: 'Social media',
          heading: 'The print style on Instagram.',
          paragraphs: [
            'Ticket sales were promoted on Instagram. Four posts on the event, the sponsors, the dress code and the raffle carry the style of the print media straight through.',
          ],
          media: {
            type: 'gallery',
            look: 'print',
            images: [
              { src: blackTiePostEvent, ...SQUARE_POST },
              { src: blackTiePostSponsors, ...SQUARE_POST },
              { src: blackTiePostRaffle, ...SQUARE_POST },
              { src: blackTiePostDressCode, ...SQUARE_POST },
            ],
            alt: 'Four square Instagram posts: the event with date and entry, a thank-you to the sponsors, raffle prizes worth 1,500 euros, and the dress code.',
          },
        },
        {
          label: 'Design process',
          heading: 'Experimenting until it fits.',
          paragraphs: [
            'Several design rounds with different compositions, lettering and image ideas show how much experimenting matters in graphic design to arrive at the final design.',
            'The project shows how a consistent design holds an event together, from the posters to Instagram.',
          ],
          media: {
            type: 'gallery',
            look: 'print',
            images: [
              { src: blackTieDraft1, ...POSTER_DRAFT },
              { src: blackTieDraft2, ...POSTER_DRAFT },
              { src: blackTieDraft3, ...POSTER_DRAFT },
              { src: blackTieDraft4, ...POSTER_DRAFT },
              { src: blackTieDraft5, width: 900, height: 1200 },
              { src: blackTieDraft6, ...POSTER_DRAFT },
            ],
            alt: 'Six earlier poster drafts: the headless suit, a couple in wedding clothes, a dancing figure, a man with a television for a head and a seated couple, some titled Black and White Clubbing.',
          },
        },
      ],
      outcome: [
        { label: 'Delivered', value: 'Poster, flyer, tickets, four Instagram posts' },
        { label: 'Event', value: 'Graduation clubbing of HTL Krems, Zwettl, 16 November 2024' },
        { label: 'Press', value: 'NÖN: "Maturaevent der HTL in Zwettl ein voller Erfolg"' },
      ],
    },
  },
  {
    slug: 'mangrove-energy',
    title: 'MANGROVE Energy',
    category: 'graphic',
    year: 2022,
    summary:
      'An energy drink brand that is recognisable at a glance, from the can to its own online shop.',
    media: MANGROVE_HERO,
    caseStudy: {
      intro:
        'An energetic brand for people with big goals: logo, mission statement, can design and online shop.',
      heroMedia: MANGROVE_HERO,
      achievements: ['A brand recognisable at a glance', 'From logo to a working online shop'],
      roles: ['Brand and packaging design', 'Web design and build'],
      scope: ['Logo and mission statement', 'Can design', 'Online shop with blog'],
      tools: ['Adobe XD', 'Photoshop, Illustrator', 'WordPress, WooCommerce'],
      problem:
        'As project work, the task was to develop a consistent and recognisable brand identity with a logo, a mission statement and a website.',
      solution:
        'MANGROVE Energy became an energetic brand for people with big goals. The hand-illustrated snake, strong yellows and a wood-like background texture make a bold impression, completed by a WordPress shop with WooCommerce.',
      sections: [
        {
          label: 'Packaging design',
          heading: 'Recognisable. Striking. Ambitious.',
          paragraphs: [
            'Together with the snake, the yellow, wood-like background texture makes the cans easy to recognise. The type is deliberately plain, a modern sans serif that keeps the design from getting crowded.',
            'The mangrove snake (Boiga dendrophila) gives MANGROVE its name and winds around every can. It stands for strength, stamina and presence, values the brand stands for too, and its home in the mangrove trees returns in the wood-like texture.',
          ],
          media: {
            type: 'gallery',
            look: 'cutout',
            images: [MANGROVE_CAN_FRONT, { src: mangroveCanLabel, width: 1287, height: 1400 }],
            alt: 'The MANGROVE can from the front and its unrolled label: a black and yellow snake on a yellow wood texture, with the nutrition facts on the back.',
          },
        },
        {
          label: 'Online shop',
          heading: 'WordPress with WooCommerce.',
          paragraphs: [
            'The highlight of the MANGROVE website is its built-in shop, where the products can be ordered simply and intuitively.',
            'A blog completes the site with regular insights into the brand and its products.',
          ],
          media: {
            type: 'cutout',
            image: MANGROVE_SHOP_LAPTOP,
            alt: 'The MANGROVE shop on a laptop: the product page of a yellow MANGROVE T-shirt with the snake.',
          },
        },
      ],
      outcome: [
        { label: 'Delivered', value: 'Logo, mission statement, can design, online shop with blog' },
        { label: 'Context', value: 'Project work' },
      ],
    },
  },
  {
    slug: 'foyer',
    title: 'FOYER',
    category: 'product',
    status: 'coming-soon',
    // TODO(content): the real year.
    year: 2026,
    // TODO(content): a sentence on what the app does and what you designed, like the others.
    summary: 'Concept for an event planning app.',
    // TODO(content): replace the placeholder with real screens. No case study yet, so the
    // card is not a link.
    media: { type: 'mock', kind: 'app' },
  },
  {
    slug: 'easel-weasel',
    title: 'Easel Weasel',
    category: 'product',
    status: 'coming-soon',
    // TODO(content): the real year.
    year: 2026,
    // TODO(content): a sentence on what the editor does and what you designed.
    summary: 'A visual editor.',
    // TODO(content): replace the placeholder with real screens. No case study yet, so the
    // card is not a link.
    media: { type: 'mock', kind: 'web' },
  },
];
