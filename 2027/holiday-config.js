/**
 * Reusable Multi-Holiday Card Templates
 * -------------------------------------
 * Switch the active holiday in ONE line at the bottom:
 *   window.ACTIVE_HOLIDAY = 'christmas-new-year-2027';
 *
 * Preview ANY template right in your browser using ?t=<template-id>:
 *   /2027/?t=new-year-2027&from=Derrick
 *   /2027/?t=liberation-day-uganda&from=Derrick
 *   /2027/?t=valentines-day&from=Derrick
 *
 * Custom transparent SVG/PNG:
 *   Set artworkUrl: '/2027/my-art.png' on any template to use your own image
 *   instead of the built-in animated inline SVG.
 */

window.HOLIDAY_TEMPLATES = {
  'christmas-new-year-2027': {
    id: 'christmas-new-year-2027',
    ribbon: 'Merry Christmas & Happy New Year',
    year: '2027',
    artworkUrl: '',
    artworkAlt: '',
    animatedArt: 'christmas-tree', // 'christmas-tree' | 'fireworks' | 'uganda-ribbon' | 'hearts' | 'none'
    emojis: '🎄 ✨ 🥂',
    theme: {
      primary: '#0f4c3a',
      secondary: '#b42336',
      accent: '#d49b27'
    },
    defaultSender: 'The CBC AI Tool',
    headlineSuffix: 'wishes you a joyful season!',
    signaturePrefix: 'With warm wishes from',
    shareLead: 'sent you a special card!',
    sharePrompt: 'Tap to open your card:',
    particleMode: 'snow',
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
  },

  'new-year-2027': {
    id: 'new-year-2027',
    ribbon: 'Happy New Year',
    year: '2027',
    artworkUrl: '',
    artworkAlt: '',
    animatedArt: 'fireworks',
    emojis: '🎆 ✨ 🥂',
    theme: {
      primary: '#1d3557',
      secondary: '#c8762a',
      accent: '#f5c451'
    },
    defaultSender: 'The CBC AI Tool',
    headlineSuffix: 'wishes you a bright 2027!',
    signaturePrefix: 'Cheers to the new year from',
    shareLead: 'sent you a New Year 2027 card!',
    sharePrompt: 'Tap to open your card:',
    particleMode: 'confetti',
    particleColors: ['#f5c451', '#ffffff', '#e63946', '#2ca57d', '#3b82f6'],
    presets: [
      {
        id: '1',
        label: 'Fresh Start & Growth',
        text: 'Welcome to 2027! May this new chapter bring you strong health, clarity of purpose, exciting opportunities, and quiet joy in every season.'
      },
      {
        id: '2',
        label: 'For Educators',
        text: 'Happy New Year 2027! Wishing you a rewarding academic year filled with curious learners, smooth planning, and proud milestones.'
      },
      {
        id: '3',
        label: 'Short & Cheerful',
        text: 'Here is to big dreams, good company, and wonderful surprises all year long. Happy New Year 2027!'
      },
      {
        id: '4',
        label: 'Gratitude & Blessings',
        text: 'Thank you for walking with me through the past year. Wishing you and your loved ones peace, favor, and overflowing blessings in 2027.'
      }
    ]
  },

  'liberation-day-uganda': {
    id: 'liberation-day-uganda',
    ribbon: 'Happy Liberation Day · Uganda',
    year: '26 Jan',
    artworkUrl: '',
    artworkAlt: '',
    animatedArt: 'uganda-ribbon',
    emojis: '🇺🇬 ✨ 🕊️',
    theme: {
      primary: '#111827',
      secondary: '#b91c1c',
      accent: '#eab308'
    },
    defaultSender: 'The CBC AI Tool',
    headlineSuffix: 'wishes you a peaceful Liberation Day!',
    signaturePrefix: 'With pride and unity from',
    shareLead: 'sent you a Liberation Day card!',
    sharePrompt: 'Tap to open your card:',
    particleMode: 'confetti',
    particleColors: ['#111827', '#eab308', '#dc2626', '#ffffff'],
    presets: [
      {
        id: '1',
        label: 'Peace & Unity',
        text: 'Happy Liberation Day, Uganda! Today we celebrate peace, resilience, and unity. May our Pearl of Africa keep rising in progress and harmony.'
      },
      {
        id: '2',
        label: 'For Educators & Builders',
        text: 'True liberation begins in the classroom. Thank you for shaping minds and building Uganda’s future every single day. Happy Liberation Day!'
      },
      {
        id: '3',
        label: 'Short & Patriotic',
        text: 'Wishing you and your family a restful, proud, and joyful 26th January — Happy Liberation Day, Uganda!'
      },
      {
        id: '4',
        label: 'Hope & Progress',
        text: 'May the spirit of peace, hard work, and togetherness guide our homes, schools, and nation forward this year and beyond.'
      }
    ]
  },

  'valentines-day': {
    id: 'valentines-day',
    ribbon: "Happy Valentine's Day",
    year: '14 Feb',
    artworkUrl: '',
    artworkAlt: '',
    animatedArt: 'hearts',
    emojis: '❤️ 🌹 ✨',
    theme: {
      primary: '#9f1239',
      secondary: '#e11d48',
      accent: '#f472b6'
    },
    defaultSender: 'The CBC AI Tool',
    headlineSuffix: "wishes you a lovely Valentine's Day!",
    signaturePrefix: 'With love and appreciation from',
    shareLead: "sent you a special Valentine's card!",
    sharePrompt: 'Tap to open your card:',
    particleMode: 'hearts',
    particleColors: ['#e11d48', '#f472b6', '#fb7185', '#ffd166', '#ffffff'],
    presets: [
      {
        id: '1',
        label: 'Warm & Heartfelt',
        text: 'Wishing you a day wrapped in warmth, genuine smiles, and people who remind you how deeply appreciated you are. Happy Valentine’s Day!'
      },
      {
        id: '2',
        label: 'For Friends & Family',
        text: 'Love shows up in kindness, laughter, and loyalty — thank you for being such a wonderful part of my life. Happy Valentine’s Day!'
      },
      {
        id: '3',
        label: 'Short & Sweet',
        text: 'Sending you sunshine, chocolates, and a big smile today. Wishing you a very Happy Valentine’s Day!'
      },
      {
        id: '4',
        label: 'Appreciation Note',
        text: 'May your heart feel full today and every day. Grateful for your light, support, and good energy. Happy Valentine’s Day!'
      }
    ]
  }
};

// Default active holiday (controlled from admin.html -> Announcements -> Active Holiday Card Template):
window.ACTIVE_HOLIDAY = 'christmas-new-year-2027';

// Resolve active holiday from admin config cached in localStorage (0 extra reads; Save Locally works instantly)
(function () {
  var id = window.ACTIVE_HOLIDAY;
  try {
    var raw = localStorage.getItem('cbc_ecosystem_config');
    if (raw) {
      var parsed = JSON.parse(raw);
      var adminTemplate = parsed && parsed.announcement && parsed.announcement.holidayTemplate;
      if (adminTemplate && window.HOLIDAY_TEMPLATES[adminTemplate]) {
        id = adminTemplate;
      }
    }
  } catch (_) {}
  window.ACTIVE_HOLIDAY = id;
  window.HOLIDAY_CONFIG = window.HOLIDAY_TEMPLATES[id] || window.HOLIDAY_TEMPLATES['christmas-new-year-2027'];
})();
