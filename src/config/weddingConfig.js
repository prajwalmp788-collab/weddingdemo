/**
 * -----------------------------------------------------------------------------
 *  CENTRAL WEDDING CONFIGURATION
 * -----------------------------------------------------------------------------
 *  Customize all wedding details, dates, venues, event cards, photographs,
 *  background textures, music, and RSVP integration from this single file.
 *
 *  To use your own photographs:
 *    1. Place your JPG/PNG/WebP images inside `public/images/`
 *    2. Update the `src` paths below (e.g., `/images/our-couple-photo.jpg`)
 *
 *  To use your own background music MP3:
 *    1. Place your audio file inside `public/audio/`
 *    2. Set `music.src` below (e.g., `/audio/romantic-shehnai.mp3`)
 *       Leave `music.src` empty ("") to use the built-in soothing Web Audio
 *       Indian raga & tanpura instrumental ambient soundtrack.
 * -----------------------------------------------------------------------------
 */

export const weddingConfig = {
  // Couple identity & hero copy
  couple: {
    brideFirst: 'Ananya',
    brideFull: 'Ananya Sharma',
    brideParents: 'Daughter of Mrs. Meera & Mr. Rajesh Sharma',
    groomFirst: 'Vikram',
    groomFull: 'Vikram Deshmukh',
    groomParents: 'Son of Mrs. Kavita & Mr. Arvind Deshmukh',
    monogram: 'A & V',
    hashtag: '#AnanyaWedsVikram',
  },

  hero: {
    eyebrow: 'Together Forever',
    tagline: 'Two Hearts, One Beautiful Journey',
    ctaLabel: 'Open Invitation',
    dateLabel: '14 February 2027 • Udaipur, Rajasthan',
    // Replace with your own couple portrait path (e.g. '/images/couple-hero.jpg')
    couplePhoto: {
      src: '/images/hero-couple.svg',
      alt: 'Ananya and Vikram portrait framed in watercolor brush strokes',
      objectPosition: 'center 25%',
    },
    // Optional custom watercolor background texture image.
    // Leave empty ("") to use the built-in procedural cold-press watercolor paper.
    backgroundImage: '',
  },

  // Main wedding details (used in Invitation, Countdown, Venue, Footer)
  wedding: {
    // ISO date string with timezone offset for accurate live countdown
    isoDate: '2027-02-14T19:30:00+05:30',
    dateDisplay: 'Sunday, 14th February 2027',
    timeDisplay: '7:30 PM Onwards (Muhurtham)',
    venueName: 'The Heritage Courtyard, Lake Pichola',
    venueShort: 'Lake Pichola, Udaipur',
    address: 'Palace Road, Old City, Near Jagdish Chowk, Udaipur, Rajasthan 313001',
    mapsQuery: 'The Heritage Courtyard Lake Pichola Udaipur Rajasthan',
    mapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Lake+Pichola+Udaipur+Rajasthan+313001',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Lake+Pichola,Udaipur,Rajasthan&output=embed',
  },

  // Invitation section copy
  invitation: {
    invocation: '॥ श्री गणेशाय नमः ॥',
    heading: 'With the Blessings of Our Families',
    message:
      'Together with our families, we joyfully invite you to celebrate the beginning of our forever. Your presence, laughter, and heartfelt blessings will make our sacred union truly unforgettable.',
    closingNote: 'With love and warm regards from both families.',
  },

  // Four ceremonial events
  events: [
    {
      id: 'haldi',
      number: '01',
      title: 'Haldi',
      subtitle: 'Sunlit Blessings & Turmeric Ritual',
      date: '13 February 2027',
      time: '10:00 AM – 1:00 PM',
      venue: 'Marigold Lawn, Heritage Courtyard',
      attire: 'Shades of Mustard, Ivory & Sunshine Yellow',
      accent: 'haldi',
      description:
        'A joyful morning drenched in golden turmeric, fragrant marigold showers, and warm family laughter.',
    },
    {
      id: 'mehendi',
      number: '02',
      title: 'Mehendi',
      subtitle: 'Intricate Henna & Folk Melodies',
      date: '13 February 2027',
      time: '4:00 PM – 8:00 PM',
      venue: 'The Lotus Verandah, Lake Pichola',
      attire: 'Emerald Green, Sage & Floral Pastels',
      accent: 'mehendi',
      description:
        'An enchanting afternoon of delicate henna artistry, acoustic dholak rhythms, and floral tea beneath mango trees.',
    },
    {
      id: 'wedding',
      number: '03',
      title: 'Wedding',
      subtitle: 'Sacred Pheras & Vows of Forever',
      date: '14 February 2027',
      time: '7:30 PM Onwards',
      venue: 'Royal Mandap Pavilion, Lake Pichola',
      attire: 'Traditional Silk, Antique Gold & Cream',
      accent: 'wedding',
      description:
        'Beneath a canopy of jasmine and soft candlelight, two souls unite in sacred vows surrounded by loved ones.',
    },
    {
      id: 'reception',
      number: '04',
      title: 'Reception',
      subtitle: 'Candlelight Dinner & Evening Toast',
      date: '15 February 2027',
      time: '7:00 PM – 11:30 PM',
      venue: 'Grand Darbar Hall, Heritage Courtyard',
      attire: 'Royal Evening Wear & Champagne Gold',
      accent: 'reception',
      description:
        'Raise a toast under glowing brass lanterns as we celebrate our first evening together with music and feasts.',
    },
  ],

  // Gallery photos (masonry layout). Swap src values with your real photos.
  gallery: [
    {
      id: 'g1',
      src: '/images/gallery-palace.svg',
      alt: 'Arched heritage courtyard portrait at golden hour',
      caption: 'Golden Hour at the Palace Arches',
      aspect: 'tall',
    },
    {
      id: 'g2',
      src: '/images/gallery-hands.svg',
      alt: 'Bridal henna hands and gold bangles close-up',
      caption: 'Whispers of Henna & Gold',
      aspect: 'square',
    },
    {
      id: 'g3',
      src: '/images/gallery-haldi.svg',
      alt: 'Sunlit haldi marigolds and brass kalash',
      caption: 'Sunkissed Marigold Mornings',
      aspect: 'portrait',
    },
    {
      id: 'g4',
      src: '/images/gallery-garden.svg',
      alt: 'Quiet moment beneath lush emerald botanical canopy',
      caption: 'Beneath the Emerald Canopy',
      aspect: 'portrait',
    },
    {
      id: 'g5',
      src: '/images/gallery-floral.svg',
      alt: 'Jasmine mogra garlands and antique gold keepsakes',
      caption: 'Jasmine, Silk & Sacred Keepsakes',
      aspect: 'square',
    },
    {
      id: 'g6',
      src: '/images/gallery-reception.svg',
      alt: 'Warm brass lanterns and lakefront twilight',
      caption: 'Twilight Lanterns by the Lake',
      aspect: 'wide',
    },
  ],

  // RSVP backend configuration
  // Leave `endpoint` as empty string "" for honest preview mode (no fake saving).
  // Set to your Google Apps Script Web App URL or REST endpoint to persist responses.
  rsvp: {
    endpoint: '',
    endpointMethod: 'POST',
    maxGuests: 10,
    heading: 'Kindly Respond',
    subheading:
      'We would be honored to celebrate with you. Please share your presence and blessings below.',
    buttonLabel: 'Confirm Attendance',
    deadlineLabel: 'Kindly RSVP by 25 January 2027',
  },

  // Optional romantic instrumental music
  music: {
    // Leave empty to use built-in soothing Web Audio Indian raga instrumental.
    // Or drop an MP3 into `public/audio/` and set e.g. '/audio/wedding-theme.mp3'
    src: '',
    title: 'Raga Yaman • Instrumental',
    defaultVolume: 0.42,
  },

  // Subtle navigation links (shown after invitation is opened)
  navigation: [
    { id: 'invitation', label: 'Invitation' },
    { id: 'events', label: 'Events' },
    { id: 'countdown', label: 'Countdown' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'venue', label: 'Venue' },
    { id: 'rsvp', label: 'RSVP' },
  ],
};

export default weddingConfig;
