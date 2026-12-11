// Copy and photos for the Walk and Talk page.
//
// PHOTOS ARE TEMPORARY: public-domain (CC0) pictures from Wikimedia Commons, the WordPress Photo
// Directory, StockSnap and rawpixel, used until the team's own walk photos arrive. To swap one,
// drop the new file in public/walk-and-talk/ and change its `src` (and `alt`) below.

export interface Photo {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
  /** Where the placeholder came from, so it's easy to find and replace */
  source?: string
}

/** WhatsApp chat for people who'd rather message than fill a form (the Nest number, as on the site footer) */
export const WHATSAPP_NUMBER = '917550096933'
export const WHATSAPP_TEXT = "Hi, I'd like to join a Walk and Talk morning."

export const HERO = {
  wide: { src: '/walk-and-talk/hero-akkarai-sunrise-wide.jpg', width: 2400, height: 1600 },
  tall: { src: '/walk-and-talk/hero-akkarai-sunrise-tall.jpg', width: 1200, height: 1600 },
  alt: 'Sunrise over the sea on a Chennai beach, a small fishing boat on the horizon and waves washing over the sand.',
  source: 'commons.wikimedia.org/wiki/File:Sunrise_In_Akkarai_Beach.jpg',
}

export const MORNING: { time: string; label: string; note: string; icon: 'sun' | 'feet' | 'cup' | 'door'; photo: Photo }[] = [
  {
    time: '6:15 am', label: 'You meet on the sand.', icon: 'sun',
    note: 'Usually before the sun is up. We say hello and introduce you to your pair.',
    photo: { src: '/walk-and-talk/meet-sand-sunrise.jpg', width: 1400, height: 1050, alt: 'A quiet beach at sunrise with a few people far down the shore.', source: 'wordpress.org/photos (Shakil Mollah)' },
  },
  {
    time: '6:30 am', label: 'You walk, side by side.', icon: 'feet',
    note: 'Forty-five minutes along the water, with a small card of three things to do together.',
    photo: { src: '/walk-and-talk/walk-two-silhouettes.jpg', width: 1400, height: 935, alt: 'Two people walking along the water at sunrise, seen as silhouettes.', source: 'wordpress.org/photos (Nilo Velez)' },
  },
  {
    time: '7:15 am', label: 'Coffee, as long as you like.', icon: 'cup',
    note: 'The walk ends. The conversation usually doesn’t.',
    photo: { src: '/walk-and-talk/coffee-brass-davara.jpg', width: 1100, height: 1467, alt: 'Filter coffee in a brass tumbler and davara.', source: 'wordpress.org/photos (Suresha N)' },
  },
  {
    time: 'Whenever', label: 'You leave. No goodbye round.', icon: 'door',
    note: 'Stay for a second coffee or head home. Nobody keeps score.',
    photo: { src: '/walk-and-talk/leave-footprints.jpg', width: 960, height: 719, alt: 'Footprints leading away along the sand towards the sea.', source: 'stocksnap.io (Sergei Gussev)' },
  },
]

export const NUMBERS: { value: string; unit?: string; label: string }[] = [
  { value: '10', label: 'People' },
  { value: '5', label: 'Pairs' },
  { value: '45', unit: 'min', label: 'Walking' },
  { value: '2', label: 'Mornings a week' },
]

export const THOUGHTS: { text: string; promise: string }[] = [
  { text: '“I go to events and spend the whole time looking for someone to talk to.”', promise: 'One person, chosen for you →' },
  { text: '“I’d meet new people if I knew they were right for me.”', promise: 'Pairs made by hand →' },
  { text: '“Weekend mornings feel heavy and I don’t know what to do with them.”', promise: 'Give one to the sea →' },
]

export const WALL: (Photo & { tilt: number })[] = [
  { src: '/walk-and-talk/wall-walk-aerial.jpg', width: 1024, height: 773, tilt: -2.5, caption: 'Walking where the water reaches.', alt: 'Two people walking along the edge of the waves, seen from above.', source: 'rawpixel.com (CC0)' },
  { src: '/walk-and-talk/wall-two-walking.jpg', width: 1400, height: 933, tilt: 1.8, caption: 'Side by side, no hurry.', alt: 'Two people walking barefoot along a sandy beach.', source: 'wordpress.org/photos (Nilo Velez)' },
  { src: '/walk-and-talk/wall-pair-sunset.jpg', width: 1024, height: 683, tilt: -1.2, caption: 'Two figures, first light.', alt: 'Two people walking on a beach as the sky turns gold.', source: 'rawpixel.com (CC0)' },
  { src: '/walk-and-talk/wall-steel-coffee.jpg', width: 1100, height: 1467, tilt: 2.4, caption: 'Coffee, after.', alt: 'Filter coffee in a steel tumbler and davara.', source: 'wordpress.org/photos (Vishnu Chandra)' },
  { src: '/walk-and-talk/wall-footprints.jpg', width: 960, height: 566, tilt: 1.5, caption: 'The way you came.', alt: 'Footprints leading across smooth sand.', source: 'stocksnap.io (Bernard Spragg)' },
  { src: '/walk-and-talk/wall-besant-nagar.jpg', width: 1600, height: 720, tilt: -2, caption: 'Besant Nagar, later in the morning.', alt: 'Besant Nagar beach in Chennai, people on the sand under a blue sky.', source: 'commons.wikimedia.org/wiki/File:Besant_nagar_beach.jpg' },
  { src: '/walk-and-talk/wall-lone-walker.jpg', width: 960, height: 640, tilt: 2.2, caption: 'Someone already out walking.', alt: 'A person walking along the shore under a cloudy sunrise.', source: 'stocksnap.io (Sergei Akulich)' },
  { src: '/walk-and-talk/wall-shoreline.jpg', width: 1400, height: 1050, tilt: -1.6, caption: 'Low tide.', alt: 'Calm, shallow waves washing over a sandy shore.', source: 'wordpress.org/photos (Bigul Malayi)' },
]

export const INTERLUDE: Photo = {
  src: '/walk-and-talk/sea-fishing-boat.jpg', width: 2400, height: 1800,
  alt: 'A small fishing boat on a glittering morning sea.', source: 'commons.wikimedia.org/wiki/File:Fishermen_in_sea.jpg',
}

export const COMPARE = {
  usual: ['Trading business cards', 'Guessing if you’ll click', 'A room of thirty', 'A stage, a mic, a pitch'],
  walk: ['A card of three real things', 'A pair chosen for you', 'A beach, five pairs', 'A walk, a coffee, leave when you want'],
}

export const STEPS: { title: string; text: string }[] = [
  { title: 'Tell us a little.', text: 'Two minutes on the form below, or a hello on WhatsApp.' },
  { title: 'A short call.', text: 'Ten quiet minutes, so we can pair you well. Not an interview.' },
  { title: 'Your morning.', text: 'A message by Thursday with your day and the exact meeting spot.' },
]

export const FAQS: { q: string; a: string }[] = [
  { q: 'Who are these walks for?', a: 'Adults in Chennai, mostly between twenty-five and forty-five, who are tired of networking events and dating apps. No specific profession or background needed.' },
  { q: 'Where in Chennai do the walks happen?', a: 'Along quieter stretches of the Chennai coast, usually Besant Nagar. You’re told the exact meeting spot by the Thursday before your walk.' },
  { q: 'What time does it start, and how long is it?', a: 'You meet at 6:15 am on Saturday or Sunday. The walk is about forty-five minutes, then coffee for as long as you like.' },
  { q: 'Is it really free?', a: 'Yes, Walk and Talk is free. We keep it small so every pair is chosen with care.' },
  { q: 'What if I don’t click with my pair?', a: 'Use the card we hand you, walk at your pace, and leave after coffee without explaining. Pairs are made by hand, so this rarely happens.' },
  { q: 'Is Walk and Talk a dating thing?', a: 'No. We pair people for a human morning, not a romance. Pairs are not matched by gender preference.' },
  { q: 'How are the pairings made?', a: 'By hand, by Sanjay or Dhinesh at The Nest Social, based on what you told us in our short call. Never by an algorithm.' },
  { q: 'Can I come more than once?', a: 'Yes, though we space it out. Most people come once every four to six weeks.' },
]
