// =====================================================================
//  SITE CONTENT — edit the words here; you don't need to touch the rest.
//  Anything in [square brackets] or marked PLACEHOLDER is waiting for you.
//  Keep the quote marks and commas exactly as they are around your text.
// =====================================================================

export const PLAYER = {
  name: 'Brandon Mangano',
  className: 'Signs & Multi-Media Dept. Manager',
  level: 26,             // shown as "Lvl. 26" in the orange tag before your title (your age)
  bio: 'I run the signs and multi-media department at a print shop in Boone, North Carolina, taking jobs from first sketch through proofs to production and install. I\'ve designed in Adobe since 2016, was certified in 2019, and have designed and built signs since 2022. If it can be printed, cut, built or saved, it ends up on my desk.',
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
export const WALL = [
  { src: 'images/wall-roland-stickers.jpg',     caption: 'Sticker run on the Roland', tall: true,
    note: 'Printed and cut on the Roland. The client asked for a parody logo.' },
  { src: 'images/wall-dewey-wright-sign.jpg',   caption: 'Dewey Wright roadside sign', before: 'images/wall-dewey-wright-before.jpg',
    note: 'Full design and layout. Swapped the rotted wood panels for aluminum.' },
  { src: 'images/wall-clean-break-van.jpg',     caption: 'Clean Break van lettering',
    note: 'Full design and layout.' },
  { src: 'images/wall-speed-limit-signs.jpg',   caption: 'Campground speed limit signs', tall: true,
    note: 'Cut in 3M reflective vinyl so they read at night.' },
  { src: 'images/wall-nissan-windows.jpg',      caption: 'Nissan dealership window graphics',
    note: 'Install.' },
  { src: 'images/wall-skin-care-window.jpg',    caption: 'The Skin Studio storefront',
    note: 'Full layout for the windows and door, with custom iconography.' },

  { src: 'images/wall-new-castle-carpentry.jpg', caption: 'New Castle Carpentry truck topper',
    note: 'Layout and install.' },
  { src: 'images/wall-childrens-council.jpg',   caption: 'Children\'s Council cornhole boards', tall: true,
    note: 'Custom cornhole boards.' },
  { src: 'images/wall-construction-sign.jpg',   caption: 'Carolina Construction storefront sign',
    note: 'Sandblasted sign foam. I did the layout; the blasting was done by someone else.' },
  { src: 'images/wall-3d-aisle-signs.jpg',      caption: 'Fold-up 3D aisle signs', tall: true,
    note: 'Full design and concept. I scored the coroplast along its flutes so one piece folds into a standing sign, turning what would have been a trash offcut into a product we sell.' },
  { src: 'images/wall-wcea-sign.jpg',          caption: 'Western Carolina Eye Associates fence sign',
    note: 'On .080 aluminum, like every fence sign in this gallery. They all hang at the same soccer field.' },
  { src: 'images/wall-boone-rent-all-door.jpg', caption: 'Boone Rent-All truck door',
    note: 'Layout and install.' },

  { src: 'images/wall-ameriprise-sign.jpg',     caption: 'Ameriprise sign and door', label: 'Sign',
    more: [{ label: 'Glass door', src: 'images/wall-ameriprise-door.jpg' }],
    note: 'Aluminum overlay on the post sign, plus the glass door. I did both installs, including the redo when the branch changed agents.' },
  { src: 'images/wall-quacky-art-logo.jpg',     caption: 'Quacky Art logo fix', before: 'images/wall-quacky-art-before.jpg',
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
        text: 'Full-color printed vinyl combined with two-color cut vinyl. I traced the center NC state seal as vector art for the printed portion, then matched the fonts and built clean vector paths for the cut vinyl.',
        tags: ['Printed vinyl', 'Cut vinyl', 'Vector redraw', 'Font matching'],
        image: 'images/signs-district-attorney-door.jpg', hover: 'images/signs-district-attorney-seal.jpg', hoverLabel: 'Seal close-up',
        badge: 'vector', hoverBadge: 'vector' },
      { title: 'App State communications wall', meta: 'Appalachian State · 2026',
        text: 'Wall vinyl for the Enrollment Communications & CRM Solutions office at Appalachian State. I did the layout and matched the university\'s fonts, printed the vinyl with the "A" logo color-matched to App State\'s brand colors, and installed it.',
        tags: ['Wall vinyl', 'Layout', 'Font matching', 'Color matching', 'Install'],
        image: 'images/signs-app-state-wall.jpg', hover: 'images/signs-app-state-wall-closeup.jpg', hoverLabel: 'Close-up' },
      { title: 'Foothills Refrigeration', meta: 'Fleet lettering · 2026',
        text: 'Three-color cut vinyl combo. The client\'s logo was AI-generated; I converted it to clean vector art so it could be cut.',
        tags: ['Cut vinyl', 'Vector conversion', 'Vehicle'],
        image: 'images/signs-foothills-truck.jpg', hover: 'images/signs-foothills-van-closeup.jpg', hoverLabel: 'Close-up',
        badge: 'vector', hoverBadge: 'vector' },
      { title: 'Chick-fil-A catering van', meta: 'Vehicle repair · 2025',
        text: 'A damaged panel on a branded catering van. I matched the replacement vinyl to the existing graphics and installed it so the repair disappears into the rest of the wrap. See the before.',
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
        text: 'A full redesign built around the client\'s rebrand. Their circle logo was the only reference they gave me. The "SSG" in it read like Bookmania glyphs to me, so I made Bookmania the label\'s typeface, then reworked every graphic and built a new nutrition label. The labels were printed on a roll to the bottling company\'s specs.',
        tags: ['Label design', 'Rebrand', 'Roll labels'],
        fit: 'whole',
        slides: ['images/print-bloody-mary-front.jpg', 'images/print-bloody-mary-nutrition.jpg', 'images/print-bloody-mary-back.jpg'],
        hoverVideo: 'video/print-bloody-mary-bottle.mp4', hoverTall: true, hoverLabel: 'Turn the bottle',
        badge: 'design', hoverBadge: 'design' },
      { title: 'Within Sight of Neiman\'s', meta: 'Book cover · 2026',
        text: 'The client described it to me out loud: "A woman in a dark graveyard with a Neiman Marcus storefront in the background, a Cessna plane overhead and a gun with a laser." I built it in Photoshop as a composite of stock images, drew the laser by hand with shapes, shading and texture, and laid out the full cover, front to back. Bindery was done by another department.',
        tags: ['Cover design', 'Photoshop compositing', 'Layout'], fit: 'whole', badge: 'design',
        slides: [
          'images/print-neimans-book-front.jpg',
          'images/print-neimans-book-spine.jpg',
          'images/print-neimans-book-back.jpg',
        ] },
      { title: 'Die-cut stickers', meta: '2024–2026',
        text: 'Clients usually hand me a logo, and it\'s rarely print-ready. I build vector cut lines around their bitmaps, or rebuild rough logos as clean vector art, so they can be printed and contour-cut in one pass on our Roland VG3-540. The Uh Erik "Flavor Meets Desire" sticker was a full design: I drew a custom font based on the lettering of Ingles grocery stores, then took royalty-free black-and-white fruit vectors, colored them and arranged them around it. I also designed the Ross Auto Repair wrench and the WNC "Standing Tall" sticker. Motorcycle Medic came to me already designed; I reused its artwork to build their Burnouts & BBQ event sticker.',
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
        text: 'A leatherworks shop\'s whole look, start to finish. I designed the logo, a shield with a script "H" between TANNER and HIDE, then laid out everything that carries it: a business card on a leather texture with a QR back, a complimentary hide balm card with care directions, and round hide balm labels in three sizes.',
        tags: ['Logo design', 'Brand identity', 'Business cards', 'Labels'], fit: 'whole', badge: 'design',
        slides: [
          'images/print-tanner-hide-card-front.jpg',
          'images/print-tanner-hide-card-back.jpg',
          'images/print-tanner-hide-balm-card.jpg',
          'images/print-tanner-hide-label-l.jpg',
          'images/print-tanner-hide-labels.jpg',
        ] },
      { title: 'Business cards', meta: 'Local businesses · 2024–2026',
        text: 'Business cards for local businesses and a campaign card for a town alderman race. I designed every logo and wordmark on these cards, down to the trout on the Linville Falls card, with two exceptions. Fresh Powder brought their logo and asked for a card that looked like brushed aluminum, printed on paper, so I built that metal finish around it. J & A Painting came already designed but only as a poor-quality file, so I matched the fonts and rebuilt the logo from simple vector shapes and a royalty-free stock vector of a painter, along with the metal-look gradient.',
        tags: ['Business cards', 'Logo design', 'Wordmarks', 'Vector rebuild', 'Layout'], fit: 'whole', badge: 'design',
        slides: [
          'images/print-bc-linville.jpg',
          'images/print-bc-evergreen.jpg',
          'images/print-bc-bobbys.jpg',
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
    tools: ['CAD & modeling', '3D printing', 'Prototyping', 'Dimensional letters'],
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
        text: 'A piece of carved trim on a handmade cabinet was damaged, and the craftsman who built it has since lost the fine motor skills to carve a new one. Working from his drawings, I modeled the profile in 3D, printed a test section to check it against the original, then printed the full-length replacement.',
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
        text: 'An engraved badge for our speaker cabinet. I set the RUGG logo up as an engraving file, cut it into two-tone engraving stock on the shop\'s rotary engraver so the logo shows through the brushed silver, and mounted the finished plate on the cab.',
        tags: ['Engraving', 'Logo', 'Hardware'], fit: 'whole', badge: 'design',
        slides: [
          'images/fab-rugg-badge-design.jpg',
          'images/fab-rugg-badge-engraving.jpg',
          'images/fab-rugg-badge-finished.jpg',
          'images/fab-rugg-badge-mounted.jpg',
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
        text: 'Hurricane Helene left a lot of local families with water-damaged photos, and many came to us. Most had been pulled out of their frames, and peeling them off the glass tore the ink away. With these two I left the photo stuck to the glass to keep as much of the image intact as I could, and scanned it through the glass. You can see the broken pane across the group photo. Then I rebuilt the missing corner, cleaned out the water spots and stains, and brought the color back.',
        tags: ['Restoration', 'Water damage', 'Retouching', 'Color correction'], fit: 'whole',
        slides: [
          { src: 'images/analog-restore-cast-before.jpg', badge: 'before' },
          { src: 'images/analog-restore-cast-after.jpg', badge: 'after' },
          { src: 'images/analog-restore-portrait-before.jpg', badge: 'before' },
          { src: 'images/analog-restore-portrait-after.jpg', badge: 'after' },
        ] },
      { title: 'Sony reel-to-reel repair', meta: 'Sony TC-730 · 2024',
        text: 'The deck came to me with a broken capstan, the spinning shaft that pulls tape past the heads at a steady speed, so it couldn\'t play. I opened it up, got the capstan working again and had the deck back to playing tape.',
        tags: ['Repair', 'Reel-to-reel'], fit: 'whole',
        slides: ['images/analog-sony-deck-front.jpg', 'images/analog-sony-deck-open.jpg'],
        hoverVideo: 'video/analog-sony-deck-playing.mp4', hoverLabel: 'Playing again' },
      { title: 'Seismic Sutra CD', meta: 'Album release · 2024',
        text: 'Disc art and a 3-panel J-card for Seismic Sutra\'s album. I laid out both from the band\'s cover art and set the disc up as a cut file, with bleed past the edge and cut lines for the outer rim and center hole, so it printed and trimmed clean. The J-card went to press six-up on 11×17, front and back, with bleed, crop marks and fold lines.',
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
