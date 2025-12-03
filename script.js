
const VIDEO_CONFIG = {
  main: {
    youtubeId: 'ioxGTfr241U',
    placeholder: 'video-placeholder',
    iframe: 'youtube-embed'
  },
  team: {
    youtubeId: 'mhkfPRqeAp0', 
    placeholder: 'team-video-placeholder',
    iframe: 'team-youtube-embed',
    fallback: 'no-video-message'
  }
};

function playVideo(videoType) {
  const config = VIDEO_CONFIG[videoType];
  if (!config) return;

  const placeholder = document.getElementById(config.placeholder);
  const iframeWrap = document.getElementById(config.iframe);

  if (!placeholder || !iframeWrap) return;

  if (!config.youtubeId) {
    if (videoType === 'team' && config.fallback) {
      const fallback = document.getElementById(config.fallback);
      if (fallback) {
        placeholder.classList.add('hidden');
        fallback.classList.remove('hidden');
      }
    }
    return;
  }

  placeholder.classList.add('video-loading');

  const embedUrl = `https://www.youtube-nocookie.com/embed/${config.youtubeId}?autoplay=1&rel=0`;
  const iframe = iframeWrap.querySelector('iframe');
  if (iframe) {
    iframe.src = embedUrl;
    setTimeout(() => {
      placeholder.classList.add('hidden');
      iframeWrap.classList.remove('hidden');
      iframeWrap.setAttribute('aria-hidden', 'false');
      placeholder.classList.remove('video-loading');
    }, 500);
  }
}

function resetTeamVideo() {
  const config = VIDEO_CONFIG.team;
  const placeholder = document.getElementById(config.placeholder);
  const iframeWrap = document.getElementById(config.iframe);
  const fallback = document.getElementById(config.fallback);

  if (placeholder) placeholder.classList.remove('hidden');
  if (iframeWrap) {
    iframeWrap.classList.add('hidden');
    iframeWrap.setAttribute('aria-hidden', 'true');
    const iframe = iframeWrap.querySelector('iframe');
    if (iframe) iframe.src = '';
  }
  if (fallback) fallback.classList.add('hidden');
}
window.resetTeamVideo = resetTeamVideo;

document.addEventListener('DOMContentLoaded', () => {
  const mainPlaceholder = document.getElementById(VIDEO_CONFIG.main.placeholder);
  if (mainPlaceholder) {
    const playBtn = mainPlaceholder.querySelector('.play-button');
    if (playBtn) {
      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playVideo('main');
      });
    }
    mainPlaceholder.addEventListener('click', () => playVideo('main'));
  }

  const teamPlaceholder = document.getElementById(VIDEO_CONFIG.team.placeholder);
  if (teamPlaceholder) {
    const teamBtn = teamPlaceholder.querySelector('.team-play-btn');
    if (teamBtn) {
      teamBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playVideo('team');
      });
    }
    teamPlaceholder.addEventListener('click', () => playVideo('team'));
  }

  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      const opened = navMenu.classList.toggle('active');
      this.setAttribute('aria-expanded', opened ? 'true' : 'false');

      const spans = this.querySelectorAll('span');
      if (opened) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('active') &&
          !e.target.closest('#nav-menu') &&
          !e.target.closest('.mobile-menu-btn')) {
        navMenu.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
  }

  function wireTabs(container) {
    const header = container.querySelector('.tabs-header');
    if (!header) return;

    const tabs = header.querySelectorAll('[role="tab"], .tab-btn');
    const panels = container.querySelectorAll('[role="tabpanel"], .tab-content');

    function activate(tab) {
      tabs.forEach(t => {
        const isSel = t === tab;
        t.classList.toggle('active', isSel);
        t.setAttribute('aria-selected', isSel ? 'true' : 'false');
        t.tabIndex = isSel ? 0 : -1;

        const panelId = t.getAttribute('aria-controls') || t.dataset.target;
        const panel = container.querySelector(`#${panelId}`);
        if (panel) {
          if (isSel) {
            panel.classList.add('active');
            panel.removeAttribute('hidden');
          } else {
            panel.classList.remove('active');
            panel.setAttribute('hidden', '');
          }
        }
      });
      tab.focus();
    }

    tabs.forEach(t => {
      t.addEventListener('click', () => activate(t));
      t.addEventListener('keydown', (e) => {
        const list = Array.from(tabs);
        const i = list.indexOf(t);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          activate(list[(i + 1) % list.length]);
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          activate(list[(i - 1 + list.length) % list.length]);
        }
      });
    });
  }

  document.querySelectorAll('.benefits-tabs, .pricing-tabs').forEach(wireTabs);

  const testimonials = document.querySelectorAll('.testimonial');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  let currentIndex = 0;

  function showTestimonial(index) {
    testimonials.forEach(el => el.classList.remove('active'));
    dots.forEach(d => {
      d.classList.remove('active');
      d.setAttribute('aria-selected', 'false');
      d.tabIndex = -1;
    });

    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    dots[index].setAttribute('aria-selected', 'true');
    dots[index].tabIndex = 0;
    currentIndex = index;
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => showTestimonial(parseInt(dot.dataset.index, 10)));
    dot.addEventListener('keydown', (e) => {
      const i = parseInt(dot.dataset.index, 10);
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showTestimonial(i);
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => showTestimonial((currentIndex - 1 + testimonials.length) % testimonials.length));
  if (nextBtn) nextBtn.addEventListener('click', () => showTestimonial((currentIndex + 1) % testimonials.length));

  setInterval(() => {
    if (testimonials.length > 1) showTestimonial((currentIndex + 1) % testimonials.length);
  }, 8000);

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const demoForm = document.getElementById('demo-form');
  const formSuccess = document.getElementById('form-success');
  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');

      document.querySelectorAll('.form-error').forEach(el => el.textContent = '');

      if (!name.value.trim()) {
        document.getElementById('name-error').textContent = 'Please enter your name';
        valid = false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value)) {
        document.getElementById('email-error').textContent = 'Please enter a valid email';
        valid = false;
      }
      if (!phone.value.trim()) {
        document.getElementById('phone-error').textContent = 'Please enter your phone number';
        valid = false;
      }

      if (valid) {
        demoForm.style.display = 'none';
        formSuccess.classList.remove('hidden');
      }
    });
  }

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) backToTopBtn.classList.add('visible');
      else backToTopBtn.classList.remove('visible');
    });
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const cookieConsent = document.getElementById('cookie-consent');
  const cookieAccept = document.getElementById('cookie-accept');
  const cookieDecline = document.getElementById('cookie-decline');
  const cookieChoice = localStorage.getItem('cookieChoice');
  if (!cookieChoice && cookieConsent) {
    setTimeout(() => { cookieConsent.style.display = 'block'; }, 2000);
    if (cookieAccept) cookieAccept.addEventListener('click', () => {
      localStorage.setItem('cookieChoice', 'accepted');
      cookieConsent.style.display = 'none';
    });
    if (cookieDecline) cookieDecline.addEventListener('click', () => {
      localStorage.setItem('cookieChoice', 'declined');
      cookieConsent.style.display = 'none';
    });
  }

  document.querySelectorAll('img').forEach(img => {
    if (!img.getAttribute('src')) {
      const w = img.width || 300, h = img.height || 200;
      img.src = `https://via.placeholder.com/${w}x${h}/0078d7/FFFFFF?text=CoolGym`;
    }
  });
});
