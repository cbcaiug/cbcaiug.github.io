/**
 * Reusable Holiday Card Configuration
 * -----------------------------------
 * To switch holidays (Christmas -> Valentine's -> Easter -> Independence Day):
 * 1. Update the fields below (or copy the folder to e.g. /easter/).
 * 2. Optional: drop a transparent .svg or .png into this folder and set artworkUrl.
 * 3. Update the static <title> and <meta property="og:*"> tags in index.html.
 *
 * Ready-to-use theme palettes:
 * - Christmas / New Year: { primary: '#0f4c3a', secondary: '#b42336', accent: '#d49b27' }
 * - Valentine's Day:      { primary: '#9f1239', secondary: '#e11d48', accent: '#f472b6' }
 * - Easter:               { primary: '#0f766e', secondary: '#7c3aed', accent: '#eab308' }
 * - Independence Day:     { primary: '#111827', secondary: '#b91c1c', accent: '#eab308' }
 */

window.HOLIDAY_CONFIG = {
  id: 'christmas-new-year-2027',
  ribbon: 'Merry Christmas & Happy New Year',
  year: '2027',
  // Set to a transparent PNG/SVG path (e.g. '/2027/artwork.png' or '/2027/easter.svg')
  // to display custom artwork above the headline instead of the animated tree / emoji row.
  artworkUrl: '',
  artworkAlt: '',
  // Built-in animated inline SVG art when artworkUrl is empty: 'christmas-tree' | 'none'
  animatedArt: 'christmas-tree',
  emojis: '🎄 ✨ 🥂',
  theme: {
    primary: '#0f4c3a',
    secondary: '#b42336',
    accent: '#d49b27'
  },
  defaultSender: 'The CBC AI Tool',
  headlineSuffix: 'wishes you a joyful season!',
  signaturePrefix: 'With warm wishes from',
  shareLead: 'sent you a Merry Christmas & Happy New Year 2027 card!',
  sharePrompt: 'Open your wish & send yours:',
  particleMode: 'snow', // 'snow' | 'confetti' | 'hearts' | 'none'
  particleColors: ['#ffffff', '#f7c948', '#e63946', '#2a9d8f', '#c8762a'],
  presets: [
    {
      id: '1',
      label: 'Warm Teacher Wish',
      text: 'May this Christmas fill your home with peace and joy, and may 2027 bring you great health, fresh energy, and inspiring wins inside and outside the classroom.'
    },
    {
      id: '2',
      label: 'Short & Festive',
      text: 'Wishing you laughter, good rest, and bright memories this Christmas — and an amazing, prosperous Happy New Year 2027!'
    },
    {
      id: '3',
      label: 'Prosperous 2027',
      text: 'Thank you for being part of an incredible year. Here is to bold goals, open doors, and abundant blessings for you and your family throughout 2027.'
    },
    {
      id: '4',
      label: 'Colleagues & Friends',
      text: 'Grateful for your teamwork, kindness, and support this year. Wishing you a restful festive holiday and a joyful, successful 2027 ahead!'
    }
  ]
};
