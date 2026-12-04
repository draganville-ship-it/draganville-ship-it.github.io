/* Northfield Safety Supply — demo catalog data. Fictional company. */
window.NF = {
  company: {
    name: 'Northfield Safety Supply',
    legal: 'Northfield Safety Supply Inc.',
    phone: '905-555-0142', tel: '+19055550142',
    hours: 'Mon–Fri 7:00–17:00 ET',
    address: ['Unit 4 – 2280 Argentia Road', 'Mississauga, ON L5N 6H8'],
    dcs: ['Mississauga, ON', 'Laval, QC', 'Calgary, AB']
  },

  categories: [
    { id: 'head', name: 'Head Protection', blurb: 'CSA Z94.1 hard hats, suspensions and accessories.', img: 'hh-1140-orange.jpg' },
    { id: 'eye',  name: 'Eye & Face',      blurb: 'Safety glasses and face shields for impact, dust and splash.', img: 'ey-3105-clear.jpg' },
    { id: 'hand', name: 'Hand Protection', blurb: 'General-purpose and grip gloves sold by the dozen.', img: 'gl-2210-dotted.jpg' }
  ],

  products: [
    {
      sku: 'NSS-HH-1140', cat: 'head', series: 'Northfield Pro Series',
      name: 'NF-Pro Cap-Style Hard Hat, Type 1 Class E, 4-Point Ratchet Suspension',
      short: 'NF-Pro Cap-Style Hard Hat, 4-Point Ratchet',
      mfr: 'NFP-1140R',
      lede: 'General-purpose cap-style hard hat for construction, warehousing and plant maintenance. HDPE shell with a short front brim, 4-point nylon suspension and a one-hand ratchet adjustment. Universal 30 mm accessory slots accept most earmuffs and face-shield brackets.',
      images: [ { f: 'hh-1140-orange.jpg', cap: 'Front' }, { f: 'hh-1140-orange-rear.jpg', cap: 'Rear · ratchet suspension' } ],
      shownIn: 'OR',
      badges: ['CSA Z94.1-15 Type 1 Class E', 'ANSI/ISEA Z89.1-2014', '−30 °C rated'],
      standard: 'CSA Z94.1',
      unit: 'case', unitQty: 20, unitWord: 'hard hats', priceUnit: 'each',
      tiers: [ { min: 1, max: 4, each: 12.40 }, { min: 5, max: 24, each: 10.95 }, { min: 25, max: null, each: null } ],
      optLabel: 'Colour',
      options: [
        { key: 'OR', name: 'Orange', hex: '#ec6a1c', upc: '628451 11403 2', stock: [1240, 380, 610] },
        { key: 'YL', name: 'Yellow', hex: '#f2c418', upc: '628451 11402 5', stock: [960, 410, 0] },
        { key: 'WH', name: 'White',  hex: '#f4f4f2', upc: '628451 11401 8', stock: [2015, 640, 920] },
        { key: 'RD', name: 'Red',    hex: '#c62a24', upc: '628451 11404 9', stock: [85, 0, 40] },
        { key: 'BL', name: 'Blue',   hex: '#2552a6', upc: '628451 11405 6', stock: [0, 0, 0], eta: 'Jan 12, 2027' }
      ],
      features: [
        'Meets CSA Z94.1-15 Type 1 (top impact) and Class E (tested to 20,000 V).',
        '4-point nylon suspension with replaceable foam sweatband.',
        'Ratchet adjusts from 6½ to 8 (52–64 cm) with one hand, gloves on.',
        'Universal 30 mm side slots for earmuffs, face shields and cap lamps.',
        'Rain trough moulded into the brim edge.',
        'Date of manufacture moulded under the brim for service-life tracking.'
      ],
      applications: 'General construction, warehousing and distribution, utilities, manufacturing plant floors, municipal works.',
      specs: [
        ['Protection', [['Standard', 'CSA Z94.1-15 Type 1, Class E; ANSI/ISEA Z89.1-2014 Type I, Class E'], ['Electrical class', 'Class E — proof tested to 20,000 V'], ['Operating temperature', '−30 °C to +50 °C']]],
        ['Construction', [['Shell material', 'High-density polyethylene (HDPE)'], ['Style', 'Cap style, short front brim'], ['Suspension', '4-point nylon, ratchet adjustment'], ['Head size range', '6½ to 8 (52–64 cm)'], ['Accessory slots', 'Universal 30 mm, both sides'], ['Weight', '370 g (13 oz) with suspension']]],
        ['Service life', [['Shell', 'Replace 5 years from date of manufacture, or immediately after any impact'], ['Suspension', 'Replace every 12 months of regular use']]],
        ['Packaging & logistics', [['Sold by', 'Case of 20 (individually bagged)'], ['Case dimensions', '58 × 46 × 42 cm, 8.1 kg'], ['Cases per pallet', '24'], ['Country of origin', 'Taiwan'], ['HS code', '6506.10.00']]]
      ],
      dims: { type: 'hat', L: 300, W: 222, H: 152 },
      accessories: ['NSS-HH-A12', 'NSS-HH-A40', 'NSS-HH-A41', 'NSS-HH-A55', 'NSS-HP-4410'],
      related: ['NSS-EY-3105', 'NSS-GL-2210', 'NSS-HH-1210', 'NSS-HH-1100'],
      care: [['Cleaning', 'Mild soap and warm water. No solvents or paints.'], ['Storage', 'Out of direct sunlight; not on vehicle rear decks']],
      print: true
    },
    {
      sku: 'NSS-HH-1100', cat: 'head', series: 'Northfield Standard',
      name: 'NF-Std Cap-Style Hard Hat, Type 1 Class E, 4-Point Pinlock Suspension',
      short: 'NF-Std Cap-Style Hard Hat, Pinlock',
      mfr: 'NFS-1100P',
      lede: 'Economical cap-style hard hat for visitors, short-term crews and general site use. Ribbed HDPE shell with a 4-point pinlock suspension that is set once and stays put.',
      images: [ { f: 'hh-1100-yellow.jpg', cap: '3/4 view' } ],
      shownIn: 'YL',
      badges: ['CSA Z94.1-15 Type 1 Class E', 'Pinlock suspension'],
      standard: 'CSA Z94.1',
      unit: 'case', unitQty: 24, unitWord: 'hard hats', priceUnit: 'each',
      tiers: [ { min: 1, max: 4, each: 7.90 }, { min: 5, max: 24, each: 6.95 }, { min: 25, max: null, each: null } ],
      optLabel: 'Colour',
      options: [
        { key: 'YL', name: 'Yellow', hex: '#f2c418', upc: '628451 11002 7', stock: [3120, 840, 1260] },
        { key: 'WH', name: 'White',  hex: '#f4f4f2', upc: '628451 11001 0', stock: [1880, 520, 610] }
      ],
      features: [
        'Meets CSA Z94.1-15 Type 1, Class E.',
        '4-point pinlock suspension — simple, durable, no moving parts.',
        'Ribbed shell adds rigidity without extra weight.',
        'Accepts NSS-HH-A12 chin strap.',
        'Ideal for visitor stock and site orientation kits.'
      ],
      applications: 'Site visitors, general labour, warehouse floors, orientation and training kits.',
      specs: [
        ['Protection', [['Standard', 'CSA Z94.1-15 Type 1, Class E'], ['Electrical class', 'Class E — proof tested to 20,000 V'], ['Operating temperature', '−30 °C to +50 °C']]],
        ['Construction', [['Shell material', 'HDPE, ribbed'], ['Suspension', '4-point nylon, pinlock'], ['Head size range', '6½ to 7¾ (52–62 cm)'], ['Weight', '340 g (12 oz)']]],
        ['Packaging & logistics', [['Sold by', 'Case of 24'], ['Case dimensions', '60 × 48 × 44 cm, 9.0 kg'], ['Country of origin', 'Taiwan'], ['HS code', '6506.10.00']]]
      ],
      dims: { type: 'hat', L: 296, W: 220, H: 150 },
      accessories: ['NSS-HH-A12', 'NSS-HH-A41'],
      related: ['NSS-HH-1140', 'NSS-HH-1210', 'NSS-EY-3105', 'NSS-GL-2210'],
      care: [['Cleaning', 'Mild soap and warm water. No solvents or paints.'], ['Storage', 'Out of direct sunlight']]
    },
    {
      sku: 'NSS-HH-1210', cat: 'head', series: 'Northfield Pro Series',
      name: 'Vented Cap-Style Hard Hat, Type 1 Class C, 6-Point Ratchet Suspension',
      short: 'Vented Cap-Style Hard Hat, 6-Point Ratchet',
      mfr: 'NFP-1210V',
      lede: 'Vented shell for hot-weather work where electrical protection is not required. 6-point suspension spreads the load for all-day comfort. Not for electrical work — Class C.',
      images: [ { f: 'hh-1210-assort.jpg', cap: 'White, orange, red and blue' } ],
      shownIn: null,
      badges: ['CSA Z94.1-15 Type 1 Class C', 'Vented'],
      standard: 'CSA Z94.1',
      unit: 'case', unitQty: 20, unitWord: 'hard hats', priceUnit: 'each',
      tiers: [ { min: 1, max: 4, each: 14.85 }, { min: 5, max: 24, each: 13.20 }, { min: 25, max: null, each: null } ],
      optLabel: 'Colour',
      options: [
        { key: 'WH', name: 'White',  hex: '#f4f4f2', upc: '628451 12101 6', stock: [740, 210, 330] },
        { key: 'OR', name: 'Orange', hex: '#ec6a1c', upc: '628451 12103 0', stock: [410, 160, 95] },
        { key: 'RD', name: 'Red',    hex: '#c62a24', upc: '628451 12104 7', stock: [120, 0, 60] },
        { key: 'BL', name: 'Blue',   hex: '#2552a6', upc: '628451 12105 4', stock: [260, 90, 0] }
      ],
      features: [
        'Side vents for airflow in summer heat.',
        '6-point nylon suspension with ratchet adjustment.',
        'Meets CSA Z94.1-15 Type 1, Class C (no electrical protection).',
        'Universal 30 mm accessory slots.',
        'Colour-code crews and trades on site.'
      ],
      applications: 'Summer construction, roofing, landscaping, warehousing — where no electrical hazard exists.',
      specs: [
        ['Protection', [['Standard', 'CSA Z94.1-15 Type 1, Class C'], ['Electrical class', 'Class C — not for electrical work'], ['Operating temperature', '−30 °C to +50 °C']]],
        ['Construction', [['Shell material', 'HDPE, vented'], ['Suspension', '6-point nylon, ratchet'], ['Head size range', '6½ to 8 (52–64 cm)'], ['Accessory slots', 'Universal 30 mm, both sides'], ['Weight', '395 g (14 oz)']]],
        ['Packaging & logistics', [['Sold by', 'Case of 20'], ['Case dimensions', '58 × 46 × 42 cm, 8.6 kg'], ['Country of origin', 'Taiwan'], ['HS code', '6506.10.00']]]
      ],
      dims: { type: 'hat', L: 302, W: 224, H: 154 },
      accessories: ['NSS-HH-A12', 'NSS-HH-A40', 'NSS-HP-4410'],
      related: ['NSS-HH-1140', 'NSS-HH-1100', 'NSS-EY-3105', 'NSS-GL-2210'],
      care: [['Cleaning', 'Mild soap and warm water. No solvents or paints.'], ['Storage', 'Out of direct sunlight']]
    },
    {
      sku: 'NSS-EY-3105', cat: 'eye', series: 'Northfield Pro Series',
      name: 'Wraparound Safety Glasses, Anti-Fog / Anti-Scratch Lens, Adjustable Nose Pads',
      short: 'Wraparound Safety Glasses, Anti-Fog',
      mfr: 'NFP-3105',
      lede: 'Lightweight wraparound safety glasses with a polycarbonate lens and dual-coated anti-fog / anti-scratch treatment. Soft adjustable nose pads and a nylon frame for all-shift wear.',
      images: [ { f: 'ey-3105-clear.jpg', cap: 'Clear lens' } ],
      shownIn: 'CL',
      badges: ['CSA Z94.3-15', 'ANSI Z87.1+', 'Anti-fog'],
      standard: 'CSA Z94.3',
      unit: 'box', unitQty: 12, unitWord: 'pairs', priceUnit: 'pair',
      tiers: [ { min: 1, max: 9, each: 3.15 }, { min: 10, max: 49, each: 2.70 }, { min: 50, max: null, each: null } ],
      optLabel: 'Lens',
      options: [
        { key: 'CL', name: 'Clear', hex: '#e9eef2', upc: '628451 31051 2', stock: [8400, 2600, 3100] },
        { key: 'GY', name: 'Grey',  hex: '#4a4f57', upc: '628451 31052 9', stock: [2150, 640, 880] },
        { key: 'AM', name: 'Amber', hex: '#e0a43a', upc: '628451 31053 6', stock: [310, 0, 120] }
      ],
      features: [
        'Polycarbonate lens absorbs 99.9% UV.',
        'Dual-coated: anti-fog inside, anti-scratch outside.',
        'Wraparound lens for side protection without side shields.',
        'Adjustable soft nose pads.',
        'Grey for outdoor glare; amber for low light.'
      ],
      applications: 'Construction, manufacturing, warehousing, maintenance, grinding (with face shield).',
      specs: [
        ['Protection', [['Standard', 'CSA Z94.3-15; ANSI/ISEA Z87.1-2020 (Z87+)'], ['Lens material', 'Polycarbonate'], ['UV protection', '99.9% UVA/UVB']]],
        ['Construction', [['Lens coating', 'Anti-fog (inner), anti-scratch (outer)'], ['Frame', 'Black nylon'], ['Nose pads', 'Soft, adjustable'], ['Weight', '28 g']]],
        ['Packaging & logistics', [['Sold by', 'Box of 12 pairs, individually bagged'], ['Boxes per carton', '12'], ['Country of origin', 'Taiwan'], ['HS code', '9004.90.00']]]
      ],
      dims: { type: 'none' },
      accessories: ['NSS-EY-A20', 'NSS-EY-A22'],
      related: ['NSS-EY-3410', 'NSS-HH-1140', 'NSS-GL-2210', 'NSS-HH-1100'],
      care: [['Cleaning', 'Rinse, then wipe with lens tissue. No paper towels.'], ['Storage', 'In a microfibre pouch (NSS-EY-A22)']]
    },
    {
      sku: 'NSS-EY-3410', cat: 'eye', series: 'Northfield Standard',
      name: 'Clear Face Shield on Spectacle Frame, Anti-Fog, Replaceable Visor',
      short: 'Clear Face Shield on Spectacle Frame',
      mfr: 'NFS-3410',
      lede: 'Lightweight full-face shield mounted on a spectacle-style frame. For splash and droplet protection in labs, food processing and cleaning. Not impact rated — wear over safety glasses for impact hazards.',
      images: [ { f: 'ey-3410-shield.jpg', cap: '3/4 view' } ],
      shownIn: null,
      badges: ['Splash & droplet', 'Anti-fog', 'Not impact rated'],
      standard: 'Splash only',
      unit: 'pack', unitQty: 10, unitWord: 'shields', priceUnit: 'each',
      tiers: [ { min: 1, max: 9, each: 4.60 }, { min: 10, max: 49, each: 3.95 }, { min: 50, max: null, each: null } ],
      optLabel: 'Visor',
      options: [
        { key: 'ST', name: 'Standard 0.25 mm', hex: '#e9eef2', upc: '628451 34101 1', stock: [1650, 420, 380] }
      ],
      features: [
        'Full-face coverage from brow to below chin.',
        'Anti-fog treated PET visor, replaceable (NSS-EY-A34).',
        'Clear spectacle frame folds flat for storage.',
        'Weighs 42 g — comfortable for long shifts.',
        'Not rated for impact. Wear over CSA Z94.3 safety glasses where flying particles are present.'
      ],
      applications: 'Food processing, laboratories, cleaning and sanitation, healthcare support.',
      specs: [
        ['Protection', [['Intended use', 'Splash and droplet protection'], ['Impact rating', 'Not impact rated'], ['Visor', 'Clear PET, 0.25 mm, anti-fog']]],
        ['Construction', [['Frame', 'Clear polycarbonate spectacle frame'], ['Visor attachment', 'Clip-in, replaceable'], ['Weight', '42 g']]],
        ['Packaging & logistics', [['Sold by', 'Pack of 10'], ['Packs per carton', '20'], ['Country of origin', 'China'], ['HS code', '3926.20.00']]]
      ],
      dims: { type: 'none' },
      accessories: ['NSS-EY-A34'],
      related: ['NSS-EY-3105', 'NSS-GL-2210', 'NSS-HH-1140', 'NSS-HH-1210'],
      care: [['Cleaning', 'Mild soap and water or 70% alcohol wipe.'], ['Replace visor', 'When scratched, cracked or no longer clear']]
    },
    {
      sku: 'NSS-GL-2210', cat: 'hand', series: 'Northfield Standard',
      name: 'Dotted Knit Work Glove, Poly/Cotton Shell, PVC Dot Palm, Knit Wrist',
      short: 'Dotted Knit Work Glove, PVC Dots',
      mfr: 'NFS-2210',
      lede: 'Seamless 7-gauge poly/cotton knit glove with PVC dots on the palm for extra grip when handling boxes, lumber and packaging. Reversible — dots on one side, so the glove fits either hand.',
      images: [ { f: 'gl-2210-dotted.jpg', cap: 'Pair' } ],
      shownIn: null,
      badges: ['EN 388: 1X41X', 'Grip dots', 'Machine washable'],
      standard: 'EN 388',
      unit: 'dozen', unitQty: 12, unitWord: 'pairs', priceUnit: 'dozen',
      priceIsUnit: true,
      tiers: [ { min: 1, max: 9, each: 14.40 }, { min: 10, max: 49, each: 12.60 }, { min: 50, max: null, each: null } ],
      optLabel: 'Size',
      options: [
        { key: 'S',  name: 'S',  upc: '628451 22101 3', stock: [180, 60, 40] },
        { key: 'M',  name: 'M',  upc: '628451 22102 0', stock: [640, 210, 190] },
        { key: 'L',  name: 'L',  upc: '628451 22103 7', stock: [1120, 380, 410] },
        { key: 'XL', name: 'XL', upc: '628451 22104 4', stock: [420, 0, 130] }
      ],
      features: [
        'Seamless 7-gauge poly/cotton knit — no seams to rub.',
        'PVC dots on palm and fingers improve grip on cardboard and wood.',
        'Knit wrist keeps debris out.',
        'Machine washable to extend glove life.',
        'Sold by the dozen pairs; mix sizes freely.'
      ],
      applications: 'Shipping and receiving, warehouse picking, general maintenance, landscaping.',
      specs: [
        ['Protection', [['Standard', 'EN 388:2016 — 1X41X'], ['Abrasion / Cut / Tear / Puncture', '1 / X / 4 / 1'], ['Cut level', 'Not cut resistant']]],
        ['Construction', [['Shell', '7-gauge poly/cotton knit, seamless'], ['Coating', 'PVC dots, palm side'], ['Cuff', 'Knit wrist'], ['Sizes', 'S, M, L, XL']]],
        ['Packaging & logistics', [['Sold by', 'Dozen pairs'], ['Dozens per carton', '25'], ['Country of origin', 'Pakistan'], ['HS code', '6116.92.00']]]
      ],
      dims: { type: 'none' },
      accessories: [],
      related: ['NSS-EY-3105', 'NSS-HH-1140', 'NSS-HH-1100', 'NSS-EY-3410'],
      care: [['Cleaning', 'Machine wash cold, line dry.'], ['Replace', 'When dots are worn or knit is torn']]
    }
  ],

  /* Accessories and spare parts: sold from product pages and search, no photo. */
  parts: [
    { sku: 'NSS-HH-A12', name: 'Elastic chin strap, 2-point, hook attachment', pack: 'Pack of 10', price: 18.90 },
    { sku: 'NSS-HH-A40', name: 'Replacement 4-point ratchet suspension', pack: 'Each', price: 6.25 },
    { sku: 'NSS-HH-A41', name: 'Foam sweatband, replacement', pack: 'Pack of 25', price: 21.50 },
    { sku: 'NSS-HH-A55', name: 'Winter liner, fleece, fits under shell', pack: 'Each', price: 9.80 },
    { sku: 'NSS-HP-4410', name: 'Cap-mount earmuff, NRR 25 dB, 30 mm slot', pack: 'Each', price: 17.45 },
    { sku: 'NSS-EY-A20', name: 'Breakaway eyewear retainer cord', pack: 'Pack of 12', price: 8.40 },
    { sku: 'NSS-EY-A22', name: 'Microfibre eyewear pouch', pack: 'Pack of 12', price: 10.20 },
    { sku: 'NSS-EY-A34', name: 'Replacement anti-fog visor for NSS-EY-3410', pack: 'Pack of 10', price: 16.50 }
  ]
};
