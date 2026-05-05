(function () {
  const config = window.invitationConfig;
  if (!config) {
    return;
  }

  const state = {
    introOpened: false,
    audioPlaying: false
  };

  const introScreen = document.getElementById('introScreen');
  const pageShell = document.getElementById('pageShell');
  const envelopeButton = document.getElementById('envelopeButton');
  const sealMonogram = document.getElementById('sealMonogram');
  const introEyebrow = document.getElementById('introEyebrow');
  const introPrompt = document.getElementById('introPrompt');
  const audio = document.getElementById('pageAudio');

  const heroSection = document.getElementById('heroSection');
  const storySection = document.getElementById('storySection');
  const detailsSection = document.getElementById('detailsSection');
  const gallerySection = document.getElementById('gallerySection');
  const musicSection = document.getElementById('musicSection');
  const rsvpSection = document.getElementById('rsvpSection');
  const closingSection = document.getElementById('closingSection');

  document.documentElement.lang = config.site.language || 'en';
  document.title = config.site.title;

  applyTheme();
  seedIntro();
  renderSections();
  setupIntro();
  bindRevealAnimations();
  bindScrollVideoFade();

  function applyTheme() {
    const root = document.documentElement;
    const colors = config.theme.colors;
    const fonts = config.theme.fonts;

    Object.entries(colors).forEach(function (entry) {
      root.style.setProperty('--' + entry[0], entry[1]);
    });

    root.style.setProperty('--font-display', fonts.display);
    root.style.setProperty('--font-body', fonts.body);
    root.style.setProperty('--font-accent', fonts.accent);
  }

  function seedIntro() {
    sealMonogram.textContent = config.site.monogram;
    introEyebrow.textContent = config.site.openingEyebrow;
    introPrompt.textContent = config.site.openingPrompt;
    audio.src = config.media.musicFile;
  }

  function setupIntro() {
    const introEnabled = !config.intro || config.intro.enabled !== false;

    if (!introEnabled) {
      introScreen.hidden = true;
      pageShell.classList.remove('is-hidden');
      return;
    }

    bindEnvelope();
  }

  function renderSections() {
    toggleSection(heroSection, config.hero.enabled);
    toggleSection(storySection, config.story.enabled);
    toggleSection(detailsSection, config.details.enabled);
    toggleSection(gallerySection, config.gallerySection.enabled);
    toggleSection(musicSection, config.music.enabled);
    toggleSection(rsvpSection, config.rsvp.enabled);
    toggleSection(closingSection, config.closing.enabled);

    if (config.hero.enabled) {
      heroSection.innerHTML = renderHero();
      bindHeroAnchors();
    }

    if (config.story.enabled) {
      storySection.innerHTML = renderStory();
    }

    if (config.details.enabled) {
      detailsSection.innerHTML = renderDetails();
    }

    if (config.gallerySection.enabled) {
      gallerySection.innerHTML = renderGallery();
    }

    if (config.music.enabled) {
      musicSection.innerHTML = renderMusic();
      bindMusicButton();
    }

    if (config.rsvp.enabled) {
      rsvpSection.innerHTML = renderRsvp();
    }

    if (config.closing.enabled) {
      closingSection.innerHTML = renderClosing();
    }
  }

  function renderHero() {
    const names = config.people.partnerOne + ' & ' + config.people.partnerTwo;

    return [
      '<div class="hero-video-stage reveal-block reveal-visible">',
      '  <div class="hero-video-wrap">',
      '    <video class="hero-video" autoplay muted loop playsinline poster="' + config.media.fallbackPoster + '">',
      '      <source src="' + config.media.heroVideo + '" type="video/mp4" />',
      '    </video>',
      '    <div class="hero-overlay"></div>',
      '  </div>',
      '</div>',
      '<div class="hero-copy-shell reveal-block reveal-from-bottom">',
      renderToggleText(config.hero.eyebrow, 'p', 'hero-eyebrow'),
      config.hero.headline.enabled ? '<h1 class="hero-title">' + (config.hero.headline.text || names) + '</h1>' : '',
      renderToggleText(config.hero.date, 'p', 'hero-date'),
      renderToggleText(config.hero.supportingText, 'p', 'hero-support'),
      '<div class="hero-actions">',
      config.hero.primaryButton.enabled ? '<a class="button button-primary" href="' + config.hero.primaryButton.target + '">' + config.hero.primaryButton.label + '</a>' : '',
      config.hero.secondaryButton.enabled ? '<a class="button button-secondary" href="' + config.hero.secondaryButton.target + '">' + config.hero.secondaryButton.label + '</a>' : '',
      '</div>',
      '</div>'
    ].join('');
  }

  function renderStory() {
    const timelineItems = config.story.timeline
      .filter(function (item) { return item.enabled; })
      .map(function (item, index) {
        return [
          '<article class="timeline-item reveal-block ' + getAlternatingRevealClass(index) + '">',
          '  <span class="timeline-year">' + item.year + '</span>',
          '  <div class="timeline-card">',
          '    <h3>' + item.title + '</h3>',
          '    <p>' + item.text + '</p>',
          '  </div>',
          '</article>'
        ].join('');
      })
      .join('');

    return [
      '<div class="section-shell story-shell">',
      renderSectionHeading(config.story.eyebrow, config.story.title, config.story.description),
      '<div class="timeline">' + timelineItems + '</div>',
      '</div>'
    ].join('');
  }

  function renderDetails() {
    const cards = config.details.cards
      .filter(function (card) { return card.enabled; })
      .map(function (card, index) {
        const isVenueCard = card.label.toLowerCase() === 'venue';
        const locationButton = isVenueCard && config.details.locationButton && config.details.locationButton.enabled
          ? '<a class="button button-map-secondary detail-card-button" href="' + config.details.locationButton.href + '" target="_blank" rel="noreferrer">' + config.details.locationButton.label + '</a>'
          : '';
        return [
          '<article class="detail-card reveal-block ' + getAlternatingRevealClass(index) + '">',
          '  <span class="detail-label">' + card.label + '</span>',
          '  <strong class="detail-value">' + card.value + '</strong>',
          '  ' + locationButton,
          '</article>'
        ].join('');
      })
      .join('');

    return [
      '<div class="section-shell">',
      renderSectionHeading(config.details.eyebrow, config.details.title, config.details.note),
      '<div class="details-grid">' + cards + '</div>',
      '</div>'
    ].join('');
  }

  function renderGallery() {
    const cards = config.media.gallery
      .filter(function (item) { return item.enabled; })
      .map(function (item, index) {
        return [
          '<figure class="gallery-card reveal-block ' + getAlternatingRevealClass(index) + '">',
          '  <img src="' + item.src + '" alt="' + item.alt + '" loading="lazy" />',
          '  <figcaption>' + item.caption + '</figcaption>',
          '</figure>'
        ].join('');
      })
      .join('');

    return [
      '<div class="section-shell gallery-shell">',
      renderSectionHeading(config.gallerySection.eyebrow, config.gallerySection.title, config.gallerySection.description),
      '<div class="gallery-grid ' + (cards ? '' : 'gallery-grid-empty') + '">',
      cards || '<p class="empty-copy">Add enabled photos in config.js to display the gallery.</p>',
      '</div>',
      '</div>'
    ].join('');
  }

  function renderMusic() {
    return [
      '<div class="section-shell music-shell">',
      '<div class="section-heading reveal-block reveal-from-bottom">',
      renderToggleText(config.music.eyebrow, 'p', 'section-eyebrow'),
      config.music.title.enabled ? '<h2 class="section-title section-title-wide">' + config.music.title.text + '</h2>' : '',
      '</div>',
      '<div class="music-card reveal-block reveal-from-bottom">',
      '  <div class="music-copy-wrap">',
      '    ' + renderToggleText(config.music.description, 'p', 'music-script'),
      '    <div class="music-meta">',
      '      <span class="music-song-title">' + config.music.songTitle + '</span>',
      '      <span class="music-artist-name">' + config.music.artistName + '</span>',
      '    </div>',
      '  </div>',
      '  <div class="music-controls">',
      '    <button id="musicToggle" class="music-toggle" type="button">' + config.music.buttonLabel + '</button>',
      '    <div class="music-track-wrap">',
      '      <input id="musicProgress" class="music-progress" type="range" min="0" max="100" value="0" aria-label="Music progress" />',
      '      <div class="music-times"><span id="musicCurrentTime">0:00</span><span id="musicDuration">0:00</span></div>',
      '    </div>',
      '  </div>',
      '</div>',
      '</div>'
    ].join('');
  }

  function renderRsvp() {
    return [
      '<div class="section-shell rsvp-shell">',
      '<div class="rsvp-card reveal-block reveal-from-bottom">',
      renderToggleText(config.rsvp.eyebrow, 'p', 'section-eyebrow'),
      config.rsvp.title.enabled ? '<h2 class="rsvp-title">' + config.rsvp.title.text + '</h2>' : '',
      renderToggleText(config.rsvp.secondaryLine, 'p', 'rsvp-message'),
      '<div class="rsvp-actions">',
      config.rsvp.button.enabled ? '<a class="button button-map-primary" href="' + config.rsvp.button.href + '" target="_blank" rel="noreferrer">' + config.rsvp.button.label + '</a>' : '',
      config.rsvp.locationButton && config.rsvp.locationButton.enabled ? '<a class="button button-map-secondary" href="' + config.rsvp.locationButton.href + '" target="_blank" rel="noreferrer">' + config.rsvp.locationButton.label + '</a>' : '',
      '</div>',
      '</div>',
      '</div>'
    ].join('');
  }

  function renderClosing() {
    return [
      '<div class="section-shell closing-shell reveal-block reveal-from-bottom">',
      renderSectionHeading(config.closing.eyebrow, config.closing.title, config.closing.description),
      '</div>'
    ].join('');
  }

  function renderSectionHeading(eyebrow, title, body) {
    return [
      '<div class="section-heading reveal-block reveal-from-bottom">',
      renderToggleText(eyebrow, 'p', 'section-eyebrow'),
      title.enabled ? '<h2 class="section-title">' + title.text + '</h2>' : '',
      renderToggleText(body, 'p', 'section-copy'),
      '</div>'
    ].join('');
  }

  function renderToggleText(field, tagName, className) {
    if (!field || !field.enabled) {
      return '';
    }

    return '<' + tagName + ' class="' + className + '">' + field.text + '</' + tagName + '>';
  }

  function toggleSection(node, enabled) {
    node.hidden = !enabled;
  }

  function bindEnvelope() {
    envelopeButton.addEventListener('click', function () {
      if (state.introOpened) {
        return;
      }

      state.introOpened = true;
      envelopeButton.disabled = true;
      envelopeButton.classList.add('is-opening');
      introScreen.classList.add('is-opening');
      pageShell.classList.remove('is-hidden');

      window.setTimeout(function () {
        introScreen.hidden = true;
      }, 1800);
    });
  }

  function bindHeroAnchors() {
    heroSection.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (event) {
        event.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function bindMusicButton() {
    const button = document.getElementById('musicToggle');
    const progress = document.getElementById('musicProgress');
    const currentTimeNode = document.getElementById('musicCurrentTime');
    const durationNode = document.getElementById('musicDuration');
    if (!button) {
      return;
    }

    audio.addEventListener('loadedmetadata', function () {
      if (durationNode) {
        durationNode.textContent = formatTime(audio.duration);
      }
    });

    audio.addEventListener('timeupdate', function () {
      if (progress && audio.duration) {
        progress.value = String((audio.currentTime / audio.duration) * 100);
      }

      if (currentTimeNode) {
        currentTimeNode.textContent = formatTime(audio.currentTime);
      }
    });

    if (progress) {
      progress.addEventListener('input', function () {
        if (!audio.duration) {
          return;
        }

        audio.currentTime = (Number(progress.value) / 100) * audio.duration;
      });
    }

    button.addEventListener('click', async function () {
      try {
        if (state.audioPlaying) {
          audio.pause();
          state.audioPlaying = false;
          button.textContent = config.music.buttonLabel;
        } else {
          await audio.play();
          state.audioPlaying = true;
          button.textContent = config.music.pausedLabel;
        }
      } catch (error) {
        button.textContent = 'Audio unavailable';
      }
    });
  }

  function formatTime(value) {
    if (!Number.isFinite(value)) {
      return '0:00';
    }

    const minutes = Math.floor(value / 60);
    const seconds = Math.floor(value % 60);
    return minutes + ':' + String(seconds).padStart(2, '0');
  }

  function bindRevealAnimations() {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.14,
      rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal-block').forEach(function (node) {
      observer.observe(node);
    });
  }

  function bindScrollVideoFade() {
    if (!config.site.smoothScrollFade) {
      return;
    }

    window.addEventListener('scroll', function () {
      const offset = Math.min(window.scrollY / 700, 1);
      heroSection.style.setProperty('--video-fade', String(1 - offset * 0.5));
    });
  }

  function getAlternatingRevealClass(index) {
    return index % 2 === 0 ? 'reveal-from-left' : 'reveal-from-right';
  }
})();
