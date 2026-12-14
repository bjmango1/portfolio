// =====================================================================
//  SITE CONTENT — edit the words here; you don't need to touch the rest.
//  Anything in [square brackets] or marked PLACEHOLDER is waiting for you.
//  Keep the quote marks and commas exactly as they are around your text.
// =====================================================================

export const PLAYER = {
  name: 'Brandon Mangano',
  className: 'Signs & Multi-Media Dept. Manager',
  level: 26,             // shown as "Lvl. 26" in the orange tag before your title (your age)
  bio: 'I run the signs and multi-media department at a print shop in Boone, North Carolina, taking jobs from first sketch through proofs to production and install. I\'ve designed in Adobe since 2016 (Adobe certified since 2019) and have designed and built signs since 2022. If it can be printed, cut, built or saved, it ends up on my desk.',
  email: '',             // left empty for now: the Email box is hidden until you put an address back here
  location: 'Western North Carolina',
  // Extra links for the contact section. Leave the list empty if you have none yet.
  links: [
    // { label: 'Instagram', url: 'https://instagram.com/yourname' },
    // { label: 'LinkedIn',  url: 'https://linkedin.com/in/yourname' },
  ],
  // The 3D character. With model left empty, the hand-built low-poly "me"
  // from js/avatar.js is shown. To use a sculpted/Meshy model instead, put it in
  // the models folder and set model: 'models/avatar.glb'.
  //   height : the character is scaled to this size, whatever its export size
  //   turn   : degrees to rotate it if it doesn't face the camera
  avatar: { model: '', height: 1.8, turn: 0 },
};

// Stat bars on the character sheet (0-10). Skills with a "skill" id also
// level up in the top bar as visitors scroll through that skill's animation.
// Add your own attributes too, e.g. { label: 'Blender', value: 9 }.
export const STATS = [
  { label: 'Signs',     value: 9, skill: 'signs'  },   // PLACEHOLDER values: set your own
  { label: 'Print & Design', value: 9, skill: 'print' },
  { label: '3D Fab',    value: 7, skill: 'fab'    },
  { label: 'Analog',    value: 6, skill: 'analog' },
];

// ---------- Photo wall (beside "Let's make something.") ----------
// More jobs, shown as a collage; hovering (or tapping) one blows it up.
// Add or remove lines freely; the caption shows on the enlarged photo.
// Mark upright (portrait) photos with tall: true so they take two rows instead of two columns.
// The order packs the grid with no gaps: the first two groups of six are
// tall, wide, wide, tall, wide, wide and wide, tall, wide, tall, wide, wide; the last group is six wide.
// Keep 4 tall + 14 wide (or 6 tall + 12 wide, three groups like the first), or the grid gets holes.
// note: a line about my part in the job, shown under the caption in the viewer.
// before: the old version, shown with a Before / After switch.
// more: [{ label, src }] extra shots of the same job, with switch buttons (label names the main shot).
// type: which section it belongs to on the full gallery page (signs, print, fab, analog; signs if left out).
// The LAST photo here becomes the "Full gallery →" tile.
export const WALL = [
  { src: 'images/wall-roland-stickers.jpg',     caption: 'Sticker run on the Roland', tall: true, type: 'print',
    note: 'Printed and cut on the Roland. The client asked for a parody logo.' },
  { src: 'images/wall-dewey-wright-sign.jpg',   caption: 'Dewey Wright roadside sign', before: 'images/wall-dewey-wright-before.jpg',
    note: 'Full design and layout. Swapped the rotted wood panels for aluminum.' },
  { src: 'images/wall-clean-break-van.jpg',     caption: 'Clean Break van lettering',
    note: 'Full design and layout.' },
  { src: 'images/wall-speed-limit-signs.jpg',   caption: 'Campground speed limit signs', tall: true,
    note: 'Cut in 3M reflective vinyl so they read at night.' },
  { src: 'images/wall-nissan-windows.jpg',      caption: 'Nissan dealership window graphics',
    note: 'Install.' },
  { src: 'images/wall-skin-care-window.jpg',    caption: 'The Skin Studio storefront', label: 'Windows',
    more: [{ label: 'Door', src: 'images/wall-skin-studio-door.jpg' }],
    note: 'Full layout for the windows and door, with custom iconography.' },

  { src: 'images/wall-new-castle-carpentry.jpg', caption: 'New Castle Carpentry truck topper',
    note: 'Layout and install.' },
  { src: 'images/wall-childrens-council.jpg',   caption: 'Children\'s Council cornhole boards', tall: true,
    note: 'Custom cornhole boards.' },
  { src: 'images/wall-construction-sign.jpg',   caption: 'Carolina Construction storefront sign',
    note: 'Sandblasted sign foam. I did the layout; the blasting was done by someone else.' },
  { src: 'images/wall-3d-aisle-signs.jpg',      caption: 'Fold-up 3D aisle signs', tall: true, label: 'Front',
    more: [{ label: 'Other side', src: 'images/wall-3d-aisle-signs-back.jpg' }],
    note: 'Full design and concept. I scored the coroplast along its flutes so one piece folds into a standing sign, turning what would have been a trash offcut into a product we sell.' },
  { src: 'images/wall-wcea-sign.jpg',          caption: 'Western Carolina Eye Associates fence sign',
    note: 'On .080 aluminum, like every fence sign in this gallery. They all hang at the same soccer field.' },
  { src: 'images/wall-boone-rent-all-door.jpg', caption: 'Boone Rent-All truck door',
    note: 'Layout and install.' },

  { src: 'images/wall-ameriprise-sign.jpg',     caption: 'Ameriprise sign and door', label: 'Sign',
    more: [{ label: 'Glass door', src: 'images/wall-ameriprise-door.jpg' }],
    note: 'Aluminum overlay on the post sign, plus the glass door. I did both installs, including the redo when the branch changed agents.' },
  { src: 'images/wall-quacky-art-logo.jpg',     caption: 'Quacky Art logo fix', type: 'print', before: 'images/wall-quacky-art-before.jpg',
    note: 'A free fix for an artist I found on Reddit who needed a cleaner logo. I redrew the Q as a duck head, matched the "art" lettering to the top word, and turned the duck body into a paintbrush.' },
  { src: 'images/wall-landscape-van.jpg',       caption: 'Wren\'s Nest van back glass',
    note: 'Window perf, so the driver can still see out.' },
  { src: 'images/wall-boat-after.jpg',          caption: 'RC race boat, American flag graphics', before: 'images/wall-boat-before.jpg',
    note: 'A 4th of July rush job for an RC boat race. Design and install.' },
  { src: 'images/wall-sausage-and-cheese.jpg',  caption: 'Sausage and Cheese boat graphics',
    note: 'More boat graphics, cut and ready to go on.' },
  { src: 'images/wall-hellbender-banner.jpg',   caption: 'Hellbender Fitness fence sign',
    note: 'On .080 aluminum, same soccer field as Lost Province.' },
];

// ---------- Extra work for the full gallery page only (gallery.html) ----------
// Extra photos and PDFs. A title that matches a card or photo-wall job adds its photos to that job;
// any other title becomes its own job. type: signs, print, fab or analog.
// items: photos or .mp4 clips, e.g. ['images/a.jpg', { src: 'video/b.mp4', label: 'Cutting' }]
export const EXTRA_WORK = [
  { type: 'signs', title: 'Laser cutting', meta: 'Sanville Elementary', text: 'Cutting printed name tags on the laser.',
    items: ['video/signs-laser-cutting.mp4'] },
  { type: 'signs', title: 'District Attorney\'s office',
    items: ['images/gallery/district-attorney-s-office-1.jpg', 'images/gallery/district-attorney-s-office-2.jpg'] },
  { type: 'signs', title: 'App State communications wall',
    items: ['images/gallery/app-state-communications-wall-1.jpg', 'images/gallery/app-state-communications-wall-2.jpg'] },
  { type: 'signs', title: 'Foothills Refrigeration',
    items: ['images/gallery/foothills-refrigeration-1.jpg', 'images/gallery/foothills-refrigeration-2.jpg', 'images/gallery/foothills-refrigeration-3.jpg', 'images/gallery/foothills-refrigeration-4.jpg', 'images/gallery/foothills-refrigeration-5.jpg', 'images/gallery/foothills-refrigeration-6.jpg', 'images/gallery/foothills-refrigeration-7.jpg', 'images/gallery/foothills-refrigeration-8.jpg', 'images/gallery/foothills-refrigeration-9.jpg'] },
  { type: 'signs', title: 'Chick-fil-A catering van',
    items: ['images/gallery/chick-fil-a-catering-van-1.jpg'] },
  { type: 'signs', title: 'Boone Rent-All truck door',
    items: ['images/gallery/boone-rent-all-truck-door-1.jpg', 'images/gallery/boone-rent-all-truck-door-2.jpg', 'images/gallery/boone-rent-all-truck-door-3.jpg', 'images/gallery/boone-rent-all-truck-door-4.jpg', 'images/gallery/boone-rent-all-truck-door-5.jpg'] },
  { type: 'signs', title: 'Clean Break van lettering',
    items: ['images/gallery/clean-break-van-lettering-1.jpg', 'images/gallery/clean-break-van-lettering-2.jpg', 'images/gallery/clean-break-van-lettering-3.jpg'] },
  { type: 'signs', title: 'Nissan dealership window graphics',
    items: ['images/gallery/nissan-dealership-window-graphic-1.jpg', 'images/gallery/nissan-dealership-window-graphic-2.jpg', 'images/gallery/nissan-dealership-window-graphic-3.jpg'] },
  { type: 'signs', title: 'The Skin Studio storefront',
    items: ['images/gallery/the-skin-studio-storefront-1.jpg', 'images/gallery/the-skin-studio-storefront-2.jpg', 'images/gallery/the-skin-studio-storefront-3.jpg'] },
  { type: 'signs', title: 'New Castle Carpentry truck topper',
    items: ['images/gallery/new-castle-carpentry-truck-toppe-1.jpg', 'images/gallery/new-castle-carpentry-truck-toppe-2.jpg', 'images/gallery/new-castle-carpentry-truck-toppe-3.jpg', 'images/gallery/new-castle-carpentry-truck-toppe-4.jpg', 'images/gallery/new-castle-carpentry-truck-toppe-5.jpg', 'images/gallery/new-castle-carpentry-truck-toppe-6.jpg'] },
  { type: 'signs', title: 'Carolina Construction storefront sign',
    items: ['images/gallery/carolina-construction-storefront-1.jpg', 'images/gallery/carolina-construction-storefront-2.jpg', 'images/gallery/carolina-construction-storefront-3.jpg'] },
  { type: 'signs', title: 'Fold-up 3D aisle signs',
    items: ['images/gallery/fold-up-3d-aisle-signs-1.jpg', 'images/gallery/fold-up-3d-aisle-signs-2.jpg'] },
  { type: 'signs', title: 'Western Carolina Eye Associates fence sign',
    items: ['images/gallery/western-carolina-eye-associates--1.jpg', 'images/gallery/western-carolina-eye-associates--2.jpg'] },
  { type: 'signs', title: 'Ameriprise sign and door',
    items: ['images/gallery/ameriprise-sign-and-door-1.jpg', 'images/gallery/ameriprise-sign-and-door-2.jpg', 'images/gallery/ameriprise-sign-and-door-3.jpg', 'images/gallery/ameriprise-sign-and-door-4.jpg'] },
  { type: 'signs', title: 'Wren\'s Nest van back glass',
    items: ['images/gallery/wren-s-nest-van-back-glass-1.jpg', 'images/gallery/wren-s-nest-van-back-glass-2.jpg', 'images/gallery/wren-s-nest-van-back-glass-3.jpg', 'images/gallery/wren-s-nest-van-back-glass-4.jpg'] },
  { type: 'signs', title: 'Dewey Wright roadside sign',
    items: ['images/gallery/dewey-wright-roadside-sign-1.jpg'] },
  { type: 'signs', title: 'RC race boat, American flag graphics',
    items: ['images/gallery/rc-race-boat-american-flag-graph-1.jpg', 'images/gallery/rc-race-boat-american-flag-graph-2.jpg', 'images/gallery/rc-race-boat-american-flag-graph-3.jpg', 'images/gallery/rc-race-boat-american-flag-graph-4.jpg', 'images/gallery/rc-race-boat-american-flag-graph-5.jpg', 'images/gallery/rc-race-boat-american-flag-graph-6.jpg'] },
  { type: 'signs', title: 'Sausage and Cheese boat graphics',
    items: ['images/gallery/sausage-and-cheese-boat-graphics-1.jpg', 'images/gallery/sausage-and-cheese-boat-graphics-2.jpg', 'images/gallery/sausage-and-cheese-boat-graphics-3.jpg', 'images/gallery/sausage-and-cheese-boat-graphics-4.jpg', 'images/gallery/sausage-and-cheese-boat-graphics-5.jpg', 'images/gallery/sausage-and-cheese-boat-graphics-6.jpg'] },
  { type: 'signs', title: 'Children\'s Council cornhole boards',
    items: ['images/gallery/children-s-council-cornhole-boar-1.jpg', 'images/gallery/children-s-council-cornhole-boar-2.jpg'] },
  { type: 'signs', title: 'Ballfield sponsor banners', text: 'Fence banners for the sponsors at the local fields.',
    items: ['images/gallery/ballfield-sponsor-banners-1.jpg', 'images/gallery/ballfield-sponsor-banners-2.jpg', 'images/gallery/ballfield-sponsor-banners-3.jpg', 'images/gallery/ballfield-sponsor-banners-4.jpg', 'images/gallery/ballfield-sponsor-banners-5.jpg', 'images/gallery/ballfield-sponsor-banners-6.jpg', 'images/gallery/ballfield-sponsor-banners-7.jpg', 'images/gallery/ballfield-sponsor-banners-8.jpg', 'images/gallery/ballfield-sponsor-banners-9.jpg', 'images/gallery/ballfield-sponsor-banners-10.jpg', 'images/gallery/ballfield-sponsor-banners-11.jpg', 'images/gallery/ballfield-sponsor-banners-12.jpg'] },
  { type: 'signs', title: 'Boone Heating & Air trucks', text: 'Door, tailgate and topper lettering across the fleet.',
    items: ['images/gallery/boone-heating-air-trucks-1.jpg', 'images/gallery/boone-heating-air-trucks-2.jpg', 'images/gallery/boone-heating-air-trucks-3.jpg', 'images/gallery/boone-heating-air-trucks-4.jpg', 'images/gallery/boone-heating-air-trucks-5.jpg', 'images/gallery/boone-heating-air-trucks-6.jpg', 'images/gallery/boone-heating-air-trucks-7.jpg', 'images/gallery/boone-heating-air-trucks-8.jpg', 'images/gallery/boone-heating-air-trucks-9.jpg'] },
  { type: 'signs', title: 'Franklin Electric service truck',
    items: ['images/gallery/franklin-electric-service-truck-1.jpg', 'images/gallery/franklin-electric-service-truck-2.jpg', 'images/gallery/franklin-electric-service-truck-3.jpg', 'images/gallery/franklin-electric-service-truck-4.jpg', 'images/gallery/franklin-electric-service-truck-5.jpg', 'images/gallery/franklin-electric-service-truck-6.jpg'] },
  { type: 'signs', title: 'Pristine Plumbing service truck',
    items: ['images/gallery/pristine-plumbing-service-truck-1.jpg', 'images/gallery/pristine-plumbing-service-truck-2.jpg', 'images/gallery/pristine-plumbing-service-truck-3.jpg'] },
  { type: 'signs', title: 'Western Youth Network van',
    items: ['images/gallery/western-youth-network-van-1.jpg', 'images/gallery/western-youth-network-van-2.jpg', 'images/gallery/western-youth-network-van-3.jpg'] },
  { type: 'signs', title: 'Avery Rent-All truck door',
    items: ['images/gallery/avery-rent-all-truck-door-1.jpg', 'images/gallery/avery-rent-all-truck-door-2.jpg'] },
  { type: 'signs', title: 'A-Team Construction & Landscaping trucks',
    items: ['images/gallery/a-team-construction-landscaping--1.jpg', 'images/gallery/a-team-construction-landscaping--2.jpg', 'images/gallery/a-team-construction-landscaping--3.jpg', 'images/gallery/a-team-construction-landscaping--4.jpg', 'images/gallery/a-team-construction-landscaping--5.jpg'] },
  { type: 'signs', title: 'Craftsmen truck doors',
    items: ['images/gallery/craftsmen-truck-doors-1.jpg', 'images/gallery/craftsmen-truck-doors-2.jpg'] },
  { type: 'signs', title: 'Vote Eller for Judge', text: 'Cut vinyl for car windows.',
    items: ['images/gallery/vote-eller-for-judge-1.jpg', 'images/gallery/vote-eller-for-judge-2.jpg', 'images/gallery/vote-eller-for-judge-3.jpg'] },
  { type: 'signs', title: 'Red cargo trailer',
    items: ['images/gallery/red-cargo-trailer-1.jpg', 'images/gallery/red-cargo-trailer-2.jpg', 'images/gallery/red-cargo-trailer-3.jpg', 'images/gallery/red-cargo-trailer-4.jpg', 'images/gallery/red-cargo-trailer-5.jpg'] },
  { type: 'signs', title: 'McDonald\'s window graphics',
    items: ['images/gallery/mcdonald-s-window-graphics-1.jpg', 'images/gallery/mcdonald-s-window-graphics-2.jpg', 'images/gallery/mcdonald-s-window-graphics-3.jpg', 'images/gallery/mcdonald-s-window-graphics-4.jpg'] },
  { type: 'signs', title: 'Baxter Mountain Properties door',
    items: ['images/gallery/baxter-mountain-properties-door-1.jpg', 'images/gallery/baxter-mountain-properties-door-2.jpg'] },
  { type: 'signs', title: 'Restaurant door hours',
    items: ['images/gallery/restaurant-door-hours-1.jpg', 'images/gallery/restaurant-door-hours-2.jpg', 'images/gallery/restaurant-door-hours-3.jpg', 'images/gallery/restaurant-door-hours-4.jpg'] },
  { type: 'signs', title: 'Mint storefront door',
    items: ['images/gallery/mint-storefront-door-1.jpg'] },
  { type: 'signs', title: 'Solving yard sign',
    items: ['images/gallery/solving-yard-sign-1.jpg', 'images/gallery/solving-yard-sign-2.jpg'] },
  { type: 'signs', title: 'Blowing Rock storefront glass',
    items: ['images/gallery/blowing-rock-storefront-glass-1.jpg', 'images/gallery/blowing-rock-storefront-glass-2.jpg'] },
  { type: 'signs', title: 'Dragon\'s Den storefront sign',
    items: ['images/gallery/dragon-s-den-storefront-sign-1.jpg'] },
  { type: 'signs', title: 'A Highland Massage back glass',
    items: ['images/gallery/a-highland-massage-back-glass-1.jpg', 'images/gallery/a-highland-massage-back-glass-2.jpg'] },
  { type: 'signs', title: 'Village Thrift window',
    items: ['images/gallery/village-thrift-window-1.jpg'] },
  { type: 'signs', title: 'FJ Roofing decals',
    items: ['images/gallery/fj-roofing-decals-1.jpg', 'images/gallery/fj-roofing-decals-2.jpg', 'images/gallery/fj-roofing-decals-3.jpg'] },
  { type: 'signs', title: 'Burton ski shop graphics',
    items: ['images/gallery/burton-ski-shop-graphics-1.jpg', 'images/gallery/burton-ski-shop-graphics-2.jpg', 'images/gallery/burton-ski-shop-graphics-3.jpg'] },
  { type: 'signs', title: 'Shop banners and signs', text: 'Banners and signs for the shop I work at.',
    items: ['images/gallery/shop-banners-and-signs-1.jpg', 'images/gallery/shop-banners-and-signs-2.jpg', 'images/gallery/shop-banners-and-signs-3.jpg', 'images/gallery/shop-banners-and-signs-4.jpg', 'images/gallery/shop-banners-and-signs-5.jpg', 'images/gallery/shop-banners-and-signs-6.jpg'] },
  { type: 'print', title: 'Within Sight of Neiman\'s',
    items: ['images/gallery/within-sight-of-neiman-s-1.jpg', 'images/gallery/within-sight-of-neiman-s-2.jpg', 'images/gallery/within-sight-of-neiman-s-3.jpg', 'images/gallery/within-sight-of-neiman-s-4.jpg'] },
  { type: 'print', title: 'Die-cut stickers',
    items: ['images/gallery/die-cut-stickers-1.jpg', 'images/gallery/die-cut-stickers-2.jpg', 'images/gallery/die-cut-stickers-3.jpg', 'images/gallery/die-cut-stickers-4.jpg', 'images/gallery/die-cut-stickers-5.jpg', 'images/gallery/die-cut-stickers-6.jpg'] },
  { type: 'print', title: 'RUGG',
    items: ['images/gallery/rugg-1.jpg', 'images/gallery/rugg-2.jpg', 'images/gallery/rugg-3.jpg', 'images/gallery/rugg-4.jpg', 'images/gallery/rugg-5.jpg', 'images/gallery/rugg-6.jpg', 'images/gallery/rugg-7.jpg', 'images/gallery/rugg-8.jpg', 'images/gallery/rugg-9.jpg', 'images/gallery/rugg-10.jpg', 'images/gallery/rugg-11.jpg', 'images/gallery/rugg-12.jpg', 'images/gallery/rugg-13.jpg', 'images/gallery/rugg-14.jpg', 'images/gallery/rugg-15.jpg', 'images/gallery/rugg-16.jpg', 'images/gallery/rugg-17.jpg', 'images/gallery/rugg-18.jpg'] },
  { type: 'print', title: 'Show posters', text: 'Gig posters, plus a couple out in the wild.',
    items: ['images/gallery/show-posters-1.jpg', 'images/gallery/show-posters-2.jpg', 'images/gallery/show-posters-3.jpg', 'images/gallery/show-posters-4.jpg', 'images/gallery/show-posters-5.jpg', 'images/gallery/show-posters-6.jpg', 'images/gallery/show-posters-7.jpg', 'images/gallery/show-posters-8.jpg', 'images/gallery/show-posters-9.jpg', 'images/gallery/show-posters-10.jpg', 'images/gallery/show-posters-11.jpg', 'images/gallery/show-posters-12.jpg', 'images/gallery/show-posters-13.jpg', 'images/gallery/show-posters-14.jpg'] },
  { type: 'print', title: 'Creative Printing brand and social posts', text: 'Brand guide and seasonal social posts for the shop.',
    items: ['images/gallery/creative-printing-brand-and-soci-1.jpg', 'images/gallery/creative-printing-brand-and-soci-2.jpg', 'images/gallery/creative-printing-brand-and-soci-3.jpg', 'images/gallery/creative-printing-brand-and-soci-4.jpg', 'images/gallery/creative-printing-brand-and-soci-5.jpg', 'images/gallery/creative-printing-brand-and-soci-6.jpg', 'images/gallery/creative-printing-brand-and-soci-7.jpg'] },
  { type: 'print', title: 'Hurricane Helene relief stickers', text: 'Fundraiser stickers and signage after the storm.',
    items: ['images/gallery/hurricane-helene-relief-stickers-1.jpg', 'images/gallery/hurricane-helene-relief-stickers-2.jpg', 'images/gallery/hurricane-helene-relief-stickers-3.jpg'] },
  { type: 'print', title: 'Sweet Dream wordmark',
    items: ['images/gallery/sweet-dream-wordmark-1.jpg', 'images/gallery/sweet-dream-wordmark-2.jpg'] },
  { type: 'print', title: 'NC Studebaker Drivers Club',
    items: ['images/gallery/nc-studebaker-drivers-club-1.jpg'] },
  { type: 'print', title: 'Invitation suite',
    items: ['images/gallery/invitation-suite-1.jpg'] },
  { type: 'print', title: 'Roland SP-404 skin',
    items: ['images/gallery/roland-sp-404-skin-1.jpg', 'images/gallery/roland-sp-404-skin-2.jpg'] },
  { type: 'fab', title: 'Cabinet trim replica',
    items: ['images/gallery/cabinet-trim-replica-1.jpg', 'images/gallery/cabinet-trim-replica-2.jpg', 'images/gallery/cabinet-trim-replica-3.jpg', 'images/gallery/cabinet-trim-replica-4.jpg'] },
  { type: 'fab', title: 'RUGG cabinet badge',
    items: ['images/gallery/rugg-cabinet-badge-1.jpg', 'images/gallery/rugg-cabinet-badge-2.jpg', 'images/gallery/rugg-cabinet-badge-3.jpg'] },
  { type: 'analog', title: 'Sony reel-to-reel repair',
    items: ['images/gallery/sony-reel-to-reel-repair-1.jpg', 'images/gallery/sony-reel-to-reel-repair-2.jpg', 'images/gallery/sony-reel-to-reel-repair-3.jpg'] },
  { type: 'analog', title: 'Seismic Sutra CD and J-card',
    items: ['images/gallery/seismic-sutra-cd-and-j-card-1.jpg', 'images/gallery/seismic-sutra-cd-and-j-card-2.jpg', 'images/gallery/seismic-sutra-cd-and-j-card-3.jpg', 'images/gallery/seismic-sutra-cd-and-j-card-4.jpg', 'images/gallery/seismic-sutra-cd-and-j-card-5.jpg', 'images/gallery/seismic-sutra-cd-and-j-card-6.jpg', 'images/gallery/seismic-sutra-cd-and-j-card-7.jpg'] },
  { type: 'analog', title: 'Impending Joy tape and CD', text: 'Cassette J-card, CD art and show poster.',
    items: ['images/gallery/impending-joy-tape-and-cd-1.jpg', 'images/gallery/impending-joy-tape-and-cd-2.jpg', 'images/gallery/impending-joy-tape-and-cd-3.jpg', 'images/gallery/impending-joy-tape-and-cd-4.jpg', 'images/gallery/impending-joy-tape-and-cd-5.jpg', 'images/gallery/impending-joy-tape-and-cd-6.jpg', 'images/gallery/impending-joy-tape-and-cd-7.jpg'] },
];

// One entry per skill section, in page order.
//   model / markers : files in the models folder (export from Blender with these names)
//   scrollLength    : how far you scroll through the animation, in screen-heights
//   autoplay        : when a visitor reaches the animation it plays by itself, then
//                     glides down to the projects. seconds = total play time;
//                     pace = speed at each moment ([marker name or 0..1, speed]),
//                     1 = normal, 0.5 = half speed, 2 = double. Speeds blend smoothly.
//                     Marker names come from the Blender timeline (without the SIGN_/PRINT_ prefix).
//   shots           : camera positions (see the note at the bottom of this file)
//   glow            : when the bloom glow gets turned up
//   projects        : showcase cards. Put photos in the images folder and set image: 'images/your-photo.jpg'.
//                     The first card is the big one. Add fit: 'whole' to show a poster/cover uncropped.
//                     hover: 'images/second.jpg' + hoverLabel: 'Close-up' swaps to a second photo on hover (tap on phones).
//                     hoverVideo: 'video/clip.mp4' + hoverLabel plays a short silent loop on hover instead (keep clips ~1-2 MB).
//                     hoverTall: true marks a portrait (2:3) clip, so it fits inside the box instead of being cropped.
//                     wide: true makes a card take a full row (photo left, text right), for band / feature work.
//                     slides: ['images/a.jpg', 'images/b.jpg', ...] instead of image = a slow cross-fading slideshow.
// The scroll-through 3D process animations (laser, page, extrude, tape).
// Switched off for now: set to true to bring them back between each title and
// its work. Everything they need (models, camera shots, autoplay) is still below.
export const SHOW_ANIMATIONS = false;

export const SKILLS = [
  {
    id: 'signs',
    num: '01',
    title: 'Signs',
    short: 'Signs',
    accent: '#00AEEF',          // process cyan
    blurb: 'In signs since 2022, and now I run the sign department: I take each job from the first conversation through design, production and the install.',
    tools: ['Laser cutting', 'Aluminum panels', 'Large-format print', 'Installation'],
    model: 'models/signs.glb',
    markers: 'models/signs.json',
    prefix: 'SIGN_',
    scrollLength: 9,
    closeup: 0.55,          // < 1 = closer than 'just fits'; the scene overflows the screen
    autoplay: {
      seconds: 15,
      // Hurry through the repetitive hole cutting, linger on the print and the hang.
      pace: [['start', 0.5], ['Laser_starts', 0.9], [0.3, 1.8], ['Holes_done', 1.1], ['Corners_done', 0.8],
             ['Print_done', 0.7], ['Wall_in_place', 1.0], ['Installed', 0.6], ['end', 0.4]],
    },
    // The sign's printed face looks toward -Z in the exported file, so the
    // camera angles here are measured around from that side (180 = straight on).
    shots: [
      { at: 'start',          focus: /^Plane|Laser/,        az: 208, el: 22, zoom: 1.0 },
      // follow: the camera rides along with the laser head while it cuts
      { at: 'Laser_starts',   focus: /^Laser_Head$/, follow: true, radius: 0.3, az: 198, el: 32, zoom: 1.3 },
      { at: 'Holes_done',     focus: /^Laser_Head$/, follow: true, radius: 0.3, az: 160, el: 26, zoom: 1.3 },
      { at: 'Corners_done',   focus: /^Laser_Head$/, follow: true, radius: 0.3, az: 170, el: 24, zoom: 1.3 },
      { at: 'Print_done',     focus: /^Plane|Print_Layer/,  az: 184, el: 10, zoom: 0.9 },
      { at: 'Wall_in_place',  focus: /^Plane|Brick/,        az: 210, el: 14, zoom: 1.0 },
      { at: 'Installed',      focus: /^Plane|Screw/,        az: 188, el: 6,  zoom: 1.2 },
      { at: 'end',            focus: /^Plane|Screw/,        az: 180, el: 4,  zoom: 1.3 },
    ],
    glow: { base: 0.35, boosts: [{ from: 'Laser_starts', to: 'Corners_done', strength: 1.2 }] },
    projects: [
      { title: 'District Attorney\'s office', meta: 'Watauga County · 2024',
        text: 'Printed vinyl combined with two-color cut vinyl. I traced the NC state seal as vector art for the print, then matched the fonts and built clean cut paths for the lettering.',
        tags: ['Printed vinyl', 'Cut vinyl', 'Vector redraw', 'Font matching'],
        image: 'images/signs-district-attorney-door.jpg', hover: 'images/signs-district-attorney-seal.jpg', hoverLabel: 'Seal close-up',
        badge: 'vector', hoverBadge: 'vector' },
      { title: 'App State communications wall', meta: 'Appalachian State · 2026',
        text: 'Wall vinyl for App State\'s Enrollment Communications & CRM Solutions office. I did the layout, matched the university\'s fonts, color-matched the "A" logo to App State\'s brand colors, then printed and installed it.',
        tags: ['Wall vinyl', 'Layout', 'Font matching', 'Color matching', 'Install'],
        image: 'images/signs-app-state-wall.jpg', hover: 'images/signs-app-state-wall-closeup.jpg', hoverLabel: 'Close-up' },
      { title: 'Foothills Refrigeration', meta: 'Fleet lettering · 2026',
        text: 'Three-color cut vinyl combo. The client\'s logo was AI-generated; I converted it to clean vector art so it could be cut.',
        tags: ['Cut vinyl', 'Vector conversion', 'Vehicle'],
        image: 'images/signs-foothills-truck.jpg', hover: 'images/signs-foothills-van-closeup.jpg', hoverLabel: 'Close-up',
        badge: 'vector', hoverBadge: 'vector' },
      { title: 'Chick-fil-A catering van', meta: 'Vehicle repair · 2025',
        text: 'A damaged panel on a branded catering van. I matched new vinyl to the existing graphics and installed it so the repair disappears into the wrap. See the before.',
        tags: ['Color match', 'Vehicle'],
        image: 'images/signs-chick-fil-a-after.jpg', hover: 'images/signs-chick-fil-a-before.jpg', hoverLabel: 'Before' },
      { title: 'Lost Province field sign', meta: 'Boone soccer fields · 2026',
        text: '.080 aluminum with gloss-laminated vinyl. I went with .080 because it gets battered by soccer balls all day.',
        tags: ['Aluminum', 'Laminated vinyl'],
        image: 'images/signs-lost-province-sign.jpg' },
    ],
  },
  {
    id: 'print',
    num: '02',
    title: 'Print & Design',
    short: 'Print & Design',
    accent: '#EC008C',          // process magenta
    blurb: 'Design and print run through everything I do at the shop: logos, layout and type, then prepress, proofing and finishing for labels, books, stickers and band merch.',
    tools: ['Layout & prepress', 'Proofing', 'Trimming', 'Finishing'],
    model: 'models/print.glb',
    markers: 'models/print.json',
    prefix: 'PRINT_',
    scrollLength: 9,
    closeup: 0.55,          // < 1 = closer than 'just fits'; the scene overflows the screen
    autoplay: {
      seconds: 15,
      // Slow down for the page coming off the screen (flat -> 3D) and the wrap.
      pace: [['start', 0.5], ['Design_in', 0.9], ['Design_done', 0.8], ['Page_slides_out', 0.55], ['Page_flat', 0.8],
             ['Trim_start', 1.2], ['Trim_done', 1.0], ['Stacked', 0.9], ['Wrap_start', 0.7], ['Wrapped', 0.55], ['end', 0.4]],
    },
    shots: [
      // Flat (straight on, narrow lens) while it's on the screen...
      { at: 'start',           focus: /^Win_/,                         az: 0,  el: 0,  zoom: 1.0, fov: 10 },
      { at: 'Design_done',     focus: /^Win_/,                         az: 0,  el: 0,  zoom: 1.0, fov: 10 },
      { at: 'Page_slides_out', focus: /^Win_/,                         az: 0,  el: 2,  zoom: 1.15, fov: 12 },
      // ...3D once the page comes off it, pulled back to see the whole thing...
      { at: 'Page_flat',       focus: /^Page|^Win_Body/,               az: 18, el: 34, zoom: 1.7, fov: 32 },
      { at: 'Trim_start',      focus: /^Page_Core|Trim/,               az: 22, el: 46, zoom: 1.75, fov: 32 },
      { at: 'Stacked',         focus: /^Paper_Stack/,                  az: 30, el: 40, zoom: 2.4, fov: 32 },
      { at: 'Wrap_start',      focus: /^Paper_Stack|Heat_Gun/,         az: 26, el: 52, zoom: 2.5, fov: 32 },
      // ...ending straight down on the wrapped stack.
      { at: 'end',             focus: /^Paper_Stack|Shrink_Film/,      az: 0,  el: 89.5, zoom: 2.2, fov: 30 },
    ],
    glow: { base: 0.3, boosts: [{ from: 'Wrap_start', to: 'Wrapped', strength: 1.0 }] },
    projects: [
      { title: 'Bloody Mary Mix label', meta: 'Storie Street Grille · 2025',
        text: 'A full redesign around the client\'s rebrand, with their circle logo as my only reference. The "SSG" in it read like Bookmania glyphs, so I set the label in Bookmania, reworked every graphic and built a new nutrition label. Printed on a roll to the bottler\'s specs.',
        tags: ['Label design', 'Rebrand', 'Roll labels'],
        fit: 'whole',
        slides: ['images/print-bloody-mary-front.jpg', 'images/print-bloody-mary-nutrition.jpg', 'images/print-bloody-mary-back.jpg'],
        hoverVideo: 'video/print-bloody-mary-bottle.mp4', hoverTall: true, hoverLabel: 'Turn the bottle',
        badge: 'design', hoverBadge: 'design' },
      { title: 'Within Sight of Neiman\'s', meta: 'Book cover · 2026',
        text: 'The client\'s brief, out loud: "A woman in a dark graveyard with a Neiman Marcus storefront in the background, a Cessna plane overhead and a gun with a laser." I composited it in Photoshop from stock images, drew the laser by hand with shapes, shading and texture, and laid out the full cover, front to back. The back credits the shop; the design is mine.',
        tags: ['Cover design', 'Photoshop compositing', 'Layout'], fit: 'whole', badge: 'design',
        slides: [
          'images/print-neimans-book-front.jpg',
          'images/print-neimans-book-spine.jpg',
          'images/print-neimans-book-back.jpg',
        ] },
      { title: 'Die-cut stickers', meta: '2024–2026',
        text: 'Client logos are rarely print-ready, so I build cut lines around their bitmaps or rebuild them as clean vectors, ready to print and contour-cut on our Roland VG3-540. Uh Erik was all mine: a custom font based on Ingles grocery store lettering, with royalty-free black-and-white fruit vectors I colored and arranged. I also designed the Ross Auto wrench and WNC "Standing Tall." Motorcycle Medic came designed; I reused its art for their Burnouts & BBQ sticker.',
        tags: ['Vector conversion', 'Custom die-cut', 'Sticker design', 'Roland VG3-540'], fit: 'whole',
        slides: [
          { src: 'images/print-stickers-uh-erik.jpg', badge: 'design' },
          { src: 'images/print-stickers-ross-auto.jpg', badge: 'design' },
          { src: 'images/print-stickers-wnc.jpg', badge: 'design' },
          'images/print-stickers-motorcycle-medic.jpg',
          { src: 'images/print-stickers-burnouts-bbq.jpg', badge: 'design' },
          { src: 'images/print-stickers-knights.jpg', badge: 'vector' },
          { src: 'images/print-stickers-highshine.jpg', badge: 'vector' },
        ] },
      { title: 'Tanner Hide Leatherworks', meta: 'Brand suite · Vilas, NC',
        text: 'A leatherworks shop\'s whole look. I designed the logo, a hide shape with a script "H" between TANNER and HIDE, then everything that carries it: a leather-texture business card with a QR back, a hide balm care card, and round balm labels in three sizes.',
        tags: ['Logo design', 'Brand identity', 'Business cards', 'Labels'], fit: 'whole', badge: 'design',
        slides: [
          'images/print-tanner-hide-card-front.jpg',
          'images/print-tanner-hide-card-back.jpg',
          'images/print-tanner-hide-balm-card.jpg',
          'images/print-tanner-hide-label-l.jpg',
          'images/print-tanner-hide-labels.jpg',
        ] },
      { title: 'Business cards', meta: 'Local businesses · 2024–2026',
        text: 'Business cards for local businesses and an alderman campaign. Every logo and wordmark here is mine, down to the Linville Falls trout; that card\'s background is a lake photo I posterized and ran through Illustrator\'s Image Trace. Two exceptions: Fresh Powder brought their logo and wanted brushed aluminum on paper, so I built that finish around it, and J & A Painting came designed but as a poor-quality file, so I matched the fonts and rebuilt the logo from vector shapes, a royalty-free painter vector and a metal-look gradient.',
        tags: ['Business cards', 'Logo design', 'Wordmarks', 'Vector rebuild', 'Layout'], fit: 'whole', badge: 'design',
        slides: [
          'images/print-bc-linville.jpg',
          'images/print-bc-evergreen.jpg',
          'images/print-bc-alterations.jpg',
          'images/print-bc-fresh-powder.jpg',
          'images/print-bc-appalachian-roofing.jpg',
          { src: 'images/print-bc-ja-painting.jpg', badge: 'vector' },
          'images/print-bc-faithful.jpg',
          'images/print-bc-tracie.jpg',
        ] },
      { title: 'RUGG', meta: 'My band · 2021–2025', wide: true,
        text: 'RUGG is my band, and I do almost all of our design: logos, posters, stickers, merch and our CD, skull artwork and all. Working at print shops means I can produce everything we hand out myself, and I do the same for other local bands.',
        tags: ['My band', 'Logo', 'Album art', 'Posters', 'Stickers'], fit: 'whole', badge: 'design',
        slides: [
          'images/print-rugg-cd-front.jpg',
          'images/print-rugg-cd-back.jpg',
          'images/print-rugg-cd-jacket.jpg',
          'images/print-rugg-tinnitus-stack.jpg',
          'images/print-rugg-metal-stickers.jpg',
          'images/print-rugg-tinnitus-fan.jpg',
          'images/print-rugg-logo.jpg',
        ],
        hover: 'images/print-rugg-sketch-final.webp', hoverLabel: 'Road Rage poster, sketch to final' },
    ],
  },
  {
    id: 'fab',
    num: '03',
    title: '3D & Dimensional Fabrication',
    short: '3D Fab',
    accent: '#FF4F00',          // safety orange
    blurb: 'A growing part of my work. I take on 3D and dimensional jobs as they come in, from modeled replacement parts to engraved hardware.',
    tools: ['3D modeling', '3D printing', 'Prototyping', 'Engraving'],
    model: 'models/fab.glb',
    markers: 'models/fab.json',
    prefix: 'FAB_',
    scrollLength: 8,
    closeup: 0.55,          // < 1 = closer than 'just fits'; the scene overflows the screen
    autoplay: {
      seconds: 13,
      // Slow down as the drawing rises off the page into 3D.
      pace: [['start', 0.5], ['Dimensions', 1.1], ['To_3D', 0.55], ['Extrude', 0.6], ['Wireframe_done', 0.9],
             ['Wipe_start', 1.0], ['Wipe_done', 0.8], ['end', 0.4]],
    },
    shots: [
      // Flat, straight down on the drawing...
      { at: 'start',          focus: /^Sheet$/,                  az: 0,  el: 89.5, zoom: 1.0, fov: 10 },
      { at: 'Dimensions',     focus: /^Sheet$/,                  az: 0,  el: 89.5, zoom: 1.0, fov: 10 },
      { at: 'To_3D',          focus: /^Sheet$/,                  az: 0,  el: 89.5, zoom: 1.1, fov: 12 },
      // ...3D as the part rises off the page, pulled back to see all of it.
      { at: 'Extrude',        focus: /^Sheet$|^Wire/,            az: 18, el: 46, zoom: 1.6, fov: 32 },
      { at: 'Wireframe_done', focus: /^Wire/,                    az: 30, el: 28, zoom: 1.9, fov: 32 },
      { at: 'Wipe_done',      focus: /^Print_Layer/,             az: 40, el: 26, zoom: 2.0, fov: 32 },
      { at: 'end',            focus: /^Print_Layer/,             az: 30, el: 22, zoom: 1.9, fov: 32 },
    ],
    glow: { base: 0.1, boosts: [{ from: 'Wipe_start', to: 'Wipe_done', strength: 0.3 }] },
    projects: [
      { title: 'Cabinet trim replica', meta: 'Handmade cabinet · 2025',
        text: 'Carved trim on a handmade cabinet was damaged, and the craftsman who built it can no longer carve a new piece. Working from his drawings, I modeled the profile in 3D, printed a test section to check against the original, then printed the full-length replacement.',
        tags: ['3D modeling', '3D printing', 'Restoration'], fit: 'whole',
        slides: [
          'images/fab-cabinet-trim-original.jpg',
          'images/fab-cabinet-trim-model.jpg',
          'images/fab-cabinet-trim-test.jpg',
          'images/fab-cabinet-trim-finished.jpg',
          'images/fab-cabinet-trim-finished-2.jpg',
        ],
        hoverVideo: 'video/fab-cabinet-trim-printing.mp4', hoverLabel: 'On the printer' },
      { title: 'RUGG cabinet badge', meta: 'My band · 2023',
        text: 'An engraved badge for our speaker cab. I set the RUGG logo up as an engraving file and cut through the black top layer of two-tone stock to the brushed aluminum underneath, leaving the logo black on silver and the RUGG lettering silver on black. Then I mounted the plate on the cab.',
        tags: ['Engraving', 'Logo', 'Hardware'], fit: 'whole', badge: 'design',
        slides: [
          'images/fab-rugg-badge-mounted.jpg',
          'images/fab-rugg-badge-design.jpg',
          'images/fab-rugg-badge-engraving.jpg',
          'images/fab-rugg-badge-finished.jpg',
        ],
        hoverVideo: 'video/fab-rugg-badge-engraving.mp4', hoverLabel: 'On the engraver', hoverBadge: 'design' },
      // hidden for now: { title: 'Equipment mount',  meta: '[Client or employer] · [Year]', text: 'PLACEHOLDER — describe the project here.', tags: ['Functional'], image: '' },
    ],
  },
  {
    id: 'analog',
    num: '04',
    title: 'Analog Media',
    short: 'Analog',
    accent: '#FFE600',          // process yellow
    blurb: 'Where my love of physical media lives: bringing old decks back to life and making discs and cases for local bands.',
    tools: ['Reel-to-reel', 'Cassette', 'VHS & camcorder', 'Audio cleanup'],
    model: 'models/analog.glb',
    markers: 'models/analog.json',
    prefix: 'ANALOG_',
    scrollLength: 8,
    closeup: 0.55,          // < 1 = closer than 'just fits'; the scene overflows the screen
    autoplay: {
      seconds: 12,
      // Ease in on the reels, move along the tape path, settle on the waveform.
      pace: [['start', 0.5], ['Reel_spins', 0.7], ['Tape_feeds', 1.0], ['Enters_screen', 0.8], ['Feed_done', 1.0],
             ['Waveform_done', 0.6], ['end', 0.4]],
    },
    shots: [
      { at: 'start',         focus: /^Reel|^Tape_Pack/,   az: 0,  el: 6,  zoom: 1.1 },
      { at: 'Tape_feeds',    focus: /^Reel|Guide_Post/,   az: 14, el: 10, zoom: 1.15 },
      { at: 'Enters_screen', focus: null,                 az: 12, el: 10, zoom: 1.1 },
      { at: 'Feed_done',     focus: /^DAW|^Wave/,         az: 6,  el: 8,  zoom: 0.95 },
      { at: 'end',           focus: /^DAW|^Wave/,         az: 0,  el: 4,  zoom: 0.9 },
    ],
    glow: { base: 0.25, boosts: [] },
    projects: [
      { title: 'Photo restoration', meta: 'Hurricane Helene · 2026',
        text: 'After Hurricane Helene, a lot of local families brought us water-damaged photos. Peeling them out of their frames had torn the ink off many, so I left these two stuck to the glass and scanned them through it; you can see the broken pane across the group photo. Then I rebuilt the missing corner, cleaned out the water spots and stains, and brought the color back.',
        tags: ['Restoration', 'Water damage', 'Retouching', 'Color correction'], fit: 'whole',
        slides: [
          { src: 'images/analog-restore-cast-before.jpg', badge: 'before' },
          { src: 'images/analog-restore-cast-after.jpg', badge: 'after' },
          { src: 'images/analog-restore-portrait-before.jpg', badge: 'before' },
          { src: 'images/analog-restore-portrait-after.jpg', badge: 'after' },
        ] },
      { title: 'Sony reel-to-reel repair', meta: 'Sony TC-730 · 2024',
        text: 'It came in with a broken capstan, the spinning shaft that pulls tape past the heads, so it couldn\'t play. I opened it up, got the capstan working and had it playing tape again.',
        tags: ['Repair', 'Reel-to-reel'], fit: 'whole',
        slides: ['images/analog-sony-deck-front.jpg', 'images/analog-sony-deck-open.jpg'],
        hoverVideo: 'video/analog-sony-deck-playing.mp4', hoverLabel: 'Playing again' },
      { title: 'Seismic Sutra CD and J-card', meta: 'Album release · 2024',
        text: 'Disc art and a 3-panel J-card for Seismic Sutra\'s album, laid out from the band\'s cover art. The disc is a cut file with bleed and cut lines for the rim and center hole; the J-card went to press six-up on 11×17, front and back, with bleed, crop marks and fold lines.',
        tags: ['CD layout', 'Cut file', 'J-card', 'Imposition'], fit: 'whole',
        slides: [
          'images/print-seismic-jcard-front.jpg',
          'images/print-seismic-jcard-back.jpg',
          'images/print-seismic-jcard-sheets.jpg',
          'images/print-seismic-jcard-marks.jpg',
          'images/print-seismic-cd-cutfile.jpg',
          'images/print-seismic-cd-case.jpg',
          'images/print-seismic-jcard-hand.jpg',
        ] },
      // hidden for now: { title: 'Wedding VHS',            meta: '[Client or employer] · [Year]', text: 'PLACEHOLDER — describe the project here.', tags: ['VHS'], image: '' },
    ],
  },
];

// Camera "shots": at each marker the camera eases to a new view.
//   focus : which objects to frame (by Blender object name; null = everything)
//   az    : degrees around the object (0 = straight on from the Blender front view)
//   el    : degrees above (0 = eye level, 90 = straight down)
//   zoom  : 1 = fits the focus objects; smaller = closer, bigger = farther
//           (a section's `closeup` multiplies every zoom: 0.55 = full-screen close-ups)
//   follow: true = keep tracking the focus objects as they move
//   radius: frame this much space (scene units) instead of the focus objects' size
