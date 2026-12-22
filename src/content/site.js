/* ==========================================================
   VEE_FX — ALL EDITABLE CONTENT LIVES IN THIS FILE
   ----------------------------------------------------------
   • Change text, links, projects and images here; components read from it.
   • Anything marked [PLACEHOLDER] still needs your real content.
   • Images: put files in /public/work/ (or /public/experiments/ …) and reference
     them as '/work/my-file.jpg'. Use `video` for .mp4/.webm loops.
     Leave `image: null` to show a labelled placeholder box.
   • Capitalization: headings, nav, buttons, bold phrases and labels use
     Title Case (a, an, the, and, or, but, by, to, of, in, on, at, for stay
     lowercase unless first). Body paragraphs use Sentence case. Keep brand
     forms: VEE_FX, VFX, AI, 3D, GSAP, Blender, Adobe After Effects.
   ========================================================== */

export const site = {
  brand: 'VEE_FX',
  navName: 'Dumebi Awogu', // shown top-left in the nav (and the mobile menu bar)
  fullName: 'VEE_FX', // [PLACEHOLDER] your full name, if you'd like it shown anywhere
  // AI video comes first: it's the role this portfolio targets; the rest are strengths on top
  roles: ['AI Video Artist', 'VFX Artist', 'Motion Graphics Artist', 'Creative Designer', '3D Enthusiast'],

  seo: {
    title: 'Dumebi Awogu — AI Video Artist',
    description:
      'VEE_FX is the portfolio of Dumebi Awogu, an AI video artist working across AI video, VFX, motion graphics, 3D and design.',
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Designs', href: '#designs' },
    { label: 'Capabilities', href: '#capabilities' },
  ],

  cta: { label: 'Start a Project', href: '#contact' },

  hero: {
    // The "Dumebi Awogu / AI Video" headline screen. Hidden (user, 2026-12-21):
    // the cover leads straight into About. Set to true to bring it back.
    show: false,
    // The headline lockup, top to bottom: a blue script line, then a heavy word. Capitalization follows the design.
    // Keep the script line ≤ ~18 characters and the heavy word to one short word.
    headline: {
      // 'AI' is hard to read in the script font, so it sits in the heavy line
      script: 'Dumebi Awogu',
      bold: 'AI Video',
    },
    // the "Portfolio 2026" cover: a full-screen first page before the headline
    // (original file, unmodified). Set to null to open straight on the headline.
    cover: { image: '/cover/portfolio-cover-2026.png', alt: 'Portfolio 2026 cover' },
    tags: ['AI Video', 'VFX', 'Motion Graphics', '3D', 'Creative Design'],
    intro:
      'A visual artist creating AI video, effects and motion that make brands impossible to scroll past.',
    scrollLabel: 'Scroll',
  },

  about: {
    label: 'About',
    // statement = the large text; body = the smaller paragraphs beside it
    statement:
      'I’m Dumebi Awogu, an AI video artist and creative designer. I create video with AI, VFX, motion and 3D, and I enjoy trying out new tools and exploring different aspects of creativity.',
    body: [
      'My work involves using AI videos, designs and technology to create engaging visuals for brands, campaigns and digital content. Beyond aesthetics, I believe good design should communicate effectively, connect with the right audience and contribute to business goals, especially driving engagement and conversions.',
    ],
    portrait: '/about/profile.png', // original file, unmodified (1086×1448 headshot)
  },

  works: {
    // AI video showcase, placed right after About (the main focus of the portfolio).
    // Files live in public/work/. For each video:
    //   video    a light, silent loop that plays on the page (made from the original)
    //   image    still frame shown until the loop starts
    //   film     the full-quality original(s), opened with sound in a pop-up player.
    //            Browsers play the first source they support.
    //   aspect   frame shape: '16 / 9' wide, '9 / 16' vertical, '1 / 1' square
    //   featured true = runs the full width on its own row
    show: true,
    heading: 'AI Video Work',
    // one line under the heading: how the work is made (user, 2026-12-21)
    intro: 'Made with Higgsfield and Google Veo.',
    hoverLabel: 'Play With Sound',
    // 40s reel cut to the beat of "Bad Influences" by Infraction (No Copyright Music) from the
    // five videos below (originals untouched); plays with sound on click. Rebuild: node scripts/build-showreel.cjs
    // What you did on each video. Shown under every card; an item can set its own role to override it.
    role: 'AI generation, editing, sound design and VFX, as part of a team',
    showreel: {
      title: 'Showreel',
      credit: 'Music: “Bad Influences” by Infraction', // the track's free-use terms ask for a credit
      image: '/work/showreel-poster.jpg',
      video: '/work/showreel-preview.mp4',
      film: [{ src: '/work/showreel.mp4', type: 'video/mp4' }],
      aspect: '16 / 9',
    },
    items: [
      {
        id: 'konga-yakata-tv-ad',
        title: 'Konga Yakata TV Ad',
        category: 'AI Video, TV Ad',
        client: 'Konga',
        description: 'A TV ad for Konga Yakata, Konga’s biggest sale of the year. A billboard, a phone alert, fast deliveries and a live shopping stream build up to the reveal: up to 80% off, November 1st–30th.',
        image: '/work/konga-yakata-tv-ad-poster.jpg',
        video: '/work/konga-yakata-tv-ad-preview.mp4',
        // web copy (H.264 CRF 17, VMAF 98.4 vs original); the 64 MB original stays in UPLOADS/AI VIDEO WORK/YAKATA
        film: [{ src: '/work/konga-yakata-tv-ad-web.mp4', type: 'video/mp4' }],
        aspect: '16 / 9',
        featured: true,
      },
      {
        id: 'shark-ninja-product-ad',
        title: 'Shark Ninja Product Ad',
        category: 'AI Video, Product Ad',
        client: 'Konga × Shark Ninja',
        description: 'A festive product ad for Shark and Ninja. Beauty tools and kitchen appliances, from an LED face mask to blenders and an air fryer, move through warm holiday scenes and end at the family Christmas table.',
        image: '/work/shark-ninja-product-ad-poster.jpg',
        video: '/work/shark-ninja-product-ad-preview.mp4',
        // web copy (H.264 CRF 17, VMAF 97.8 vs original); the 62 MB original stays in UPLOADS/AI VIDEO WORK/SHARK NINJA PRODUCT AD
        film: [{ src: '/work/shark-ninja-product-ad-web.mp4', type: 'video/mp4' }],
        aspect: '16 / 9',
      },
      {
        id: 'naija-shopping-festival-ad',
        title: 'Naija Shopping Festival Ad',
        category: 'AI Video, Campaign Ad',
        client: 'Konga',
        description: 'A Christmas campaign ad for the Naija Shopping Festival on Konga. A festive shopper finds the deals on her phone, and her Konga order arrives at the door in time for the holidays.',
        image: '/work/naija-shopping-festival-ad-poster.jpg',
        video: '/work/naija-shopping-festival-ad-preview.mp4',
        film: [{ src: '/work/naija-shopping-festival-ad.mp4', type: 'video/mp4' }], // original, unmodified
        aspect: '16 / 9',
      },
      {
        id: 'mikano-video-ad',
        title: 'Mikano Video Ad',
        category: 'AI Video, Automotive Ad',
        client: 'Konga × Mikano',
        description: 'A car campaign ad for a Mikano partnership. Changan and Maxus vehicles are shown in detail, from grilles to interiors, ending with an invitation to win a car.',
        image: '/work/mikano-video-ad-poster.jpg',
        video: '/work/mikano-video-ad-preview.mp4',
        film: [{ src: '/work/mikano-video-ad.mp4', type: 'video/mp4' }], // original, unmodified
        aspect: '16 / 9',
      },
      {
        id: 'itec-video-ad',
        title: 'iTEC Video Ad',
        category: 'AI Video, Product Ad',
        client: 'Konga × iTEC',
        description: 'A vertical product ad for an iTEC microwave. Slow close-ups of the finish and dials lead to the door opening on a freshly roasted chicken.',
        image: '/work/itec-video-ad-poster.jpg',
        video: '/work/itec-video-ad-preview.mp4',
        film: [
          // the original is HEVC, which Safari plays; other browsers get a high-quality H.264 copy
          { src: '/work/itec-video-ad.mp4', type: 'video/mp4; codecs="hvc1"' },
          { src: '/work/itec-video-ad-h264.mp4', type: 'video/mp4' },
        ],
        aspect: '9 / 16',
      },
    ],
  },

  capabilities: {
    heading: 'Capabilities',
    // optional paragraph under the heading: introLead in dark medium weight, intro in grey.
    // Removed (user, 2026-12-21); set either to text to bring the paragraph back.
    introLead: null,
    intro: null,
    items: [
      { title: 'AI Video', description: 'Original video made with AI tools, from concept and prompting to the final cut.' },
      { title: 'Visual Effects', description: 'Compositing, cleanup, simulations and invisible fixes.' },
      { title: 'Motion Graphics', description: 'Kinetic type, explainers, title sequences and social motion.' },
      { title: '3D Visualisation', description: 'Product renders, look-dev, lighting and scene building.' },
      { title: 'Animation', description: '2D and 3D animation with timing that feels alive.' },
      { title: 'Graphic Design', description: 'Brand visuals, campaigns, key art, print and social.' },
    ],
    marquee: [
      'Stop the Scroll',
      'Tell the Story',
      'Move With Intent',
      'Frame by Frame',
      'Make It Feel Real',
      'Design That Moves',
      'Built to Be Remembered',
    ],
  },

  experience: {
    // Hidden for now (user, 2026-12-21). Set to true to show the section and its menu link.
    // Its Konga verticals still feed the Graphic Designs section.
    show: false,
    heading: 'Experience',
    viewLabel: 'View Designs ↗', // shown on cards that open their own page
    items: [
      {
        label: '01',
        company: 'Konga Group',
        role: 'Creative Designer',
        period: '2025 — Present',
        // short version for the Experience card (about three lines)
        description:
          'As a Creative Designer at Konga, I work with different business verticals to create visual content for marketing campaigns, product promotions and brand communications.',
        // full text at the top of the Konga page, one string per paragraph
        pageIntro: [
          'As a Creative Designer at Konga, I work with different business verticals to create visual content for marketing campaigns, product promotions and brand communications. My work spans Konga Retail, Logistics, KongaPay, Travel & Tours and other business units.',
          'From promotional graphics to campaign creatives, I focus on creating designs that communicate clearly, capture attention, strengthen brand visibility and support marketing goals, including customer engagement and conversions.',
        ],
        // cover image on the Experience card (one of the Konga designs, original file)
        image: '/konga/corporate-mid-year-shopping-festival.png',
        // which part of the image stays visible when the card crops it ('left center', 'center', …)
        imagePosition: 'center',
        // ── Konga page (/konga), opened by clicking this card ─────────────────
        // Work is grouped by business vertical. To add a project, copy one
        // { … } block into the right vertical's projects list:
        //   title        project name
        //   image        file in public/konga/, e.g. '/konga/black-friday.jpg'
        //   video        optional .mp4 instead of an image (plays muted, looping)
        //   description  one or two sentences
        //   fit          optional 'contain' shows the whole design without cropping
        //   wide         optional true spans the full width (give it its own aspect, e.g. '16 / 9')
        // aspect (per vertical) keeps every frame in that vertical the same shape;
        // aspect: 'natural' instead keeps each project's own aspect (set per project).
        // layout: 'carousel' shows a vertical's projects as swipeable slides
        // (add as many as you like); without it they sit in a grid.
        // A vertical with no projects is hidden. social: [{ label, url }] adds
        // links to that vertical's social pages after its work.
        slug: 'konga',
        // Design titles and captions were written from what each design shows;
        // edit any wording you'd like changed.
        verticals: [
          {
            id: 'konga-retail',
            name: 'Konga Retail',
            intro: 'Promotional campaigns, product creatives, sales campaigns and brand communications.',
            aspect: '4 / 5',
            layout: 'carousel', // swipeable row of slides; remove this line for a grid
            projects: [
              {
                title: 'The Christmas-Ready Home',
                image: '/konga/retail-christmas-ready-home.png', // original file, unmodified
                description: 'Christmas season product creative featuring home appliances: fridge, air conditioner, microwave and washing machine.',
              },
              {
                title: 'Black Friday of Black Fridays',
                image: '/konga/retail-black-friday.png', // original file, unmodified
                description: 'Konga Yakata Black Friday announcement with bold 3D type, promoting up to 80% off across Konga Retail stores.',
              },
              {
                title: 'ASUS Back-to-Savings',
                image: '/konga/retail-asus-back-to-savings.png', // original file, unmodified
                description: 'In-store sales promotion offering the first 10 customers ₦40,000 off ASUS laptops at the Ikeja flagship store.',
              },
              {
                title: 'More Than Meets the Eye',
                image: '/konga/retail-more-than-meets-the-eye.png', // original file, unmodified
                description: 'Lifestyle social creative for Samsung earbuds and smartphones, built around the playful line “You said you were only looking”.',
              },
              {
                title: 'Everything in One Place',
                image: '/konga/retail-everything-in-one-place.png', // original file, unmodified
                description: 'Brand communication for Konga Retail stores, showing phones, laptops and accessories under Work, Connect and Play.',
              },
            ],
            // social page(s) shown after this vertical's work; replace '#' with the real URL
            social: [{ label: 'Instagram', url: 'https://www.instagram.com/kongaretail/' }],
          },
          {
            id: 'konga-corporate',
            name: 'Konga Corporate & Other Verticals',
            intro: null,
            aspect: 'natural', // mixed banner and poster shapes: keep each design's own shape
            layout: 'carousel',
            projects: [
              {
                title: 'Mid-Year Shopping Festival',
                image: '/konga/corporate-mid-year-shopping-festival.png', // original file, unmodified
                aspect: '2 / 1', // the design's own shape
                description: 'Site banner for the June Mid-Year Shopping Festival, up to 70% off groceries, electronics and essentials with same-day KongaNow delivery.',
              },
              {
                title: 'Freedom Sales',
                image: '/konga/corporate-freedom-sales.png', // original file, unmodified
                aspect: '2 / 1', // the design's own shape
                description: 'October Freedom Sales banner, up to 50% off, combining appliances, groceries and fashion around the Konga app and the Lagos skyline.',
              },
              {
                title: 'Brand Day: La Roche-Posay',
                image: '/konga/corporate-brand-day-la-roche-posay.png', // original file, unmodified
                aspect: '2 / 1', // the design's own shape
                description: 'Brand Day partner banner for La Roche-Posay skincare, “Feel at home in your own skin”, up to 40% off.',
              },
              {
                title: 'Cars & Power Solutions',
                image: '/konga/corporate-mikano-cars-power.png', // original file, unmodified
                aspect: '2 / 1', // the design's own shape
                description: 'Partnership banner with Mikano International presenting Deepal, Changan and Maxus vehicles and power solutions on Konga.',
              },
              {
                title: 'First-Ever ASUS Flagship Store',
                image: '/konga/corporate-asus-flagship-store-launch.png', // original file, unmodified
                aspect: '1410 / 2000', // the design's own shape
                description: 'Launch poster for the first ASUS flagship store in Nigeria, run with Konga in Ikeja, Lagos.',
              },
            ],
            social: [{ label: 'Instagram', url: 'https://www.instagram.com/shopkonga/' }],
          },
          {
            id: 'konga-asus',
            name: 'Konga ASUS Flagship Store',
            intro: null,
            aspect: '4 / 5',
            layout: 'carousel',
            projects: [
              {
                title: 'Which ASUS Is Right for You?',
                image: '/konga/asus-which-asus-is-right.png', // original file, unmodified
                description: 'Lifestyle campaign visual for ASUS powered by Konga, placing a student and her laptop in a stylised campus world.',
              },
              {
                title: 'Find Your ASUS',
                image: '/konga/asus-find-your-asus.png', // original file, unmodified
                description: 'Konga Yakata campaign creative inviting customers to “Find Your Fit” across the ASUS laptop range.',
              },
              {
                title: 'Swap, Upgrade, Save',
                image: '/konga/asus-swap-upgrade-save.png', // original file, unmodified
                description: 'Trade-in promotion offering up to ₦145,000 off a new ASUS laptop, with clear eligibility criteria for old laptops.',
              },
              {
                title: 'ASUS Vivobook S14',
                image: '/konga/asus-vivobook-s14.png', // original file, unmodified
                description: 'Product creative for the Vivobook S14 (3K OLED, 120Hz), pairing a lifestyle portrait with the discounted price.',
              },
              {
                title: 'Shop ASUS This Christmas',
                image: '/konga/asus-christmas-more-for-less.png', // original file, unmodified
                description: 'Christmas promotion at the Ikeja flagship store, bundling free gifts with ASUS laptop purchases by price tier.',
              },
            ],
            social: [{ label: 'Instagram', url: 'https://www.instagram.com/asusflagshipstore.ng/' }],
          },
        ],
        // "Explore the Brands" at the bottom of the Konga page.
        // Replace each '#' with the official page URL. Links still set to '#'
        // show as a muted placeholder and are not clickable.
        brands: {
          heading: 'Explore the Brands',
          groups: [
            {
              name: 'Konga Retail',
              links: [
                { label: 'Instagram', url: 'https://www.instagram.com/kongaretail/' },
              ],
            },
            {
              name: 'Konga Corporate',
              links: [{ label: 'Instagram', url: 'https://www.instagram.com/shopkonga/' }],
            },
            {
              name: 'Konga ASUS Flagship Store',
              links: [{ label: 'Instagram', url: 'https://www.instagram.com/asusflagshipstore.ng/' }],
            },
          ],
        },
      },
      {
        label: '02',
        company: 'ESCC Education',
        hidden: true, // not shown yet (user, 2026-12-21); set to false to show this card
        role: 'Graphic Designer & Student Counsellor',
        period: '[PLACEHOLDER] 20XX — 20XX',
        description: '[PLACEHOLDER] Your design and counselling responsibilities and impact.',
        image: null,
      },
      {
        label: '03',
        company: 'Freelance',
        hidden: true, // not shown yet (user, 2026-12-21); set to false to show this card
        role: 'Graphic Design & Creative Projects',
        period: '[PLACEHOLDER] 20XX — Present',
        description: '[PLACEHOLDER] Types of clients and projects you take on.',
        image: null,
      },
    ],
  },

  // Konga designs shown on the home page, after Experience (user, 2026-12-21).
  // from = the role whose verticals are shown (its slug). Set show to false to
  // keep them only on that role's own page.
  designs: {
    show: true,
    from: 'konga',
    heading: 'Graphic Designs',
    intro: 'Campaign and product creatives across three Konga business verticals.',
  },

  experiments: {
    // Hidden for now (user, 2026-12-21). Set to true to bring the section back.
    show: false,
    heading: ['AI', 'Experiments'],
    // short AI tests and loops; 6–8 images or clips work best. [PLACEHOLDER] until supplied.
    items: Array.from({ length: 8 }, (_, i) => ({ image: null, alt: `Experiment ${i + 1}` })),
  },

  contact: {
    heading: 'Let’s Create Together',
    email: 'dumebiawogu32@gmail.com',
    phone: '+234 806 349 9886',
    links: [
      { label: 'Start a Project', href: 'mailto:dumebiawogu32@gmail.com' },
      { label: 'Email', href: 'mailto:dumebiawogu32@gmail.com' },
      // the button reads "Phone Number"; tapping it calls the real number
      { label: 'Phone Number', href: 'tel:+2348063499886', title: 'Call +234 806 349 9886' },
    ],
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dumebi-awogu-5b386b222' },
    ],
  },

  footer: {
    city: 'Lagos', // [PLACEHOLDER] confirm
    timeZone: 'Africa/Lagos', // IANA zone for the live clock
    gmtLabel: '[GMT +1]',
    availability: ['Open to collaborations worldwide ♥︎', 'Booking projects for 2027'],
    copyright: `${new Date().getFullYear()}. VEE_FX`,
  },
};
