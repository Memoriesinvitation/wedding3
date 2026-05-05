window.invitationConfig = {
  site: {
    title: 'Amina & Kareem | Memories Invitation',
    language: 'en',
    openingEyebrow: 'A keepsake invitation',
    openingPrompt: 'Tap the envelope to open',
    monogram: 'A & K',
    smoothScrollFade: true
  },
  intro: {
    enabled: true
  },
  theme: {
    colors: {
      coral: '#7D2826',
      candle: '#EFE9D7',
      leaf: '#898861',
      juniper: '#343723',
      rose: '#C69688',
      mist: '#F7F1E7',
      gold: '#D0B07A'
    },
    fonts: {
      display: "'Cormorant Garamond', serif",
      body: "'Nunito', sans-serif",
      accent: "'Cormorant Garamond', serif"
    },
    buttonStyle: 'pill'
  },
  media: {
    heroVideo: 'assets/videos/background.mp4',
    fallbackPoster: 'assets/images/hero-poster.jpg',
    musicFile: 'assets/audio/song.mp3',
    gallery: [
      {
        enabled: true,
        src: 'assets/images/gallery-1.jpg',
        alt: 'Couple memory one',
        caption: 'A golden-hour memory'
      },
      {
        enabled: true,
        src: 'assets/images/gallery-2.jpg',
        alt: 'Couple memory two',
        caption: 'A soft celebration detail'
      },
      {
        enabled: true,
        src: 'assets/images/gallery-3.jpg',
        alt: 'Couple memory three',
        caption: 'One more scene from the story'
      }
    ]
  },
  people: {
    partnerOne: 'Amina',
    partnerTwo: 'Kareem',
    hostLine: 'Together with their families',
    eventType: 'Wedding Celebration'
  },
  hero: {
    enabled: true,
    eyebrow: {
      enabled: true,
      text: 'You are warmly invited'
    },
    headline: {
      enabled: true,
      text: 'Amina & Kareem'
    },
    date: {
      enabled: true,
      text: '22 November 2026'
    },
    supportingText: {
      enabled: true,
      text: 'A soft invitation made to be opened, remembered, and shared with the people we love most.'
    },
    primaryButton: {
      enabled: true,
      label: 'See the day',
      target: '#detailsSection'
    },
    secondaryButton: {
      enabled: false,
      label: 'Our story',
      target: '#storySection'
    }
  },
  story: {
    enabled: false,
    eyebrow: {
      enabled: true,
      text: 'Our journey'
    },
    title: {
      enabled: true,
      text: 'Memories that led us here'
    },
    description: {
      enabled: true,
      text: 'This space can hold a short love story, birthday reflection, engagement note, or any memory-driven introduction for the event.'
    },
    timeline: [
      {
        enabled: true,
        year: '2020',
        title: 'The first hello',
        text: 'A quick summary of the moment everything quietly began.'
      },
      {
        enabled: true,
        year: '2022',
        title: 'A promise grew',
        text: 'A chapter about growth, travel, family, or shared milestones.'
      },
      {
        enabled: true,
        year: '2026',
        title: 'The celebration',
        text: 'The joyful chapter that brings everyone together for this invitation.'
      }
    ]
  },
  details: {
    enabled: true,
    eyebrow: {
      enabled: true,
      text: 'Important details'
    },
    title: {
      enabled: true,
      text: 'Plan your visit'
    },
    cards: [
      {
        enabled: true,
        label: 'Date',
        value: 'Sunday, 22 November 2026'
      },
      {
        enabled: true,
        label: 'Time',
        value: '7:00 PM onwards'
      },
      {
        enabled: true,
        label: 'Venue',
        value: 'Garden Pavilion, Cairo'
        
      },
      {
        enabled: true,
        label: 'Dress code',
        value: 'Soft formal in warm tones'
      }
    ],
    note: {
      enabled: true,
      text: 'You can replace these cards for birthdays, engagements, Valentine dinners, anniversaries, or any other occasion.'
    },
    locationButton: {
      enabled: true,
      label: 'Location',
      href: 'https://maps.google.com/?q=Garden+Pavilion+Cairo'
    }
  },
  gallerySection: {
    enabled: true,
    eyebrow: {
      enabled: true,
      text: 'Gallery'
    },
    title: {
      enabled: true,
      text: 'A few frames from the memory book'
    },
    description: {
      enabled: true,
      text: 'Each image can be turned on or off individually. If you only have two photos, disable the third one and the layout stays clean.'
    }
  },
  music: {
    enabled: true,
    eyebrow: {
      enabled: true,
      text: 'Soundtrack'
    },
    title: {
      enabled: true,
      text: 'Play the song of the moment'
    },
    description: {
      enabled: true,
      text: 'Press play and step into the feeling of the day before you arrive.'
    },
    songTitle: 'Add your song title',
    artistName: 'Add artist name',
    buttonLabel: 'Play music',
    pausedLabel: 'Pause music',
    badge: 'Now playing'
  },
  rsvp: {
    enabled: true,
    eyebrow: {
      enabled: true,
      text: 'RSVP'
    },
    title: {
      enabled: true,
      text: 'We would love to celebrate with you'
    },
    description: {
      enabled: true,
      text: 'Swap this with WhatsApp, phone, maps, a form link, or remove the block entirely from the config.'
    },
    button: {
      enabled: true,
      label: 'RSVP Now',
      href: 'https://wa.me/201000000000'
    },
    locationButton: {
      enabled: true,
      label: 'Open Map',
      href: 'https://maps.google.com/?q=Garden+Pavilion+Cairo'
    },
    secondaryLine: {
      enabled: true,
      text: 'Kindly send your RSVP before 1 November 2026 so we can prepare everything with care.'
    }
  },
  closing: {
    enabled: true,
    eyebrow: {
      enabled: true,
      text: 'With love'
    },
    title: {
      enabled: true,
      text: 'We cannot wait to share this moment with you'
    },
    description: {
      enabled: true,
      text: 'Use this final section for a blessing, thank-you note, event quote, or a sweet last message before guests leave the page.'
    }
  }
};
