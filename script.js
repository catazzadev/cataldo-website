/* ─────────────────────────────────────────────
   Nav — scroll state & mobile toggle
───────────────────────────────────────────── */
const nav     = document.querySelector('.nav');
const toggle  = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

toggle?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  });
});

/* ─────────────────────────────────────────────
   Flip Cards
───────────────────────────────────────────── */
document.querySelectorAll('.flip-card').forEach(card => {
  const back = card.querySelector('.flip-card-back');

  // Inject scroll-fade overlay
  const wrap = document.createElement('div');
  wrap.className = 'flip-card-back-wrap';
  card.querySelector('.flip-card-inner').appendChild(wrap);

  // Update fade when scrolling the back
  const updateFade = () => {
    const atEnd = back.scrollTop + back.clientHeight >= back.scrollHeight - 4;
    wrap.classList.toggle('scrolled-end', atEnd);
  };

  back.addEventListener('scroll', updateFade);

  // Reset scroll & fade each time card is flipped
  const flip = () => {
    card.classList.toggle('flipped');
    if (card.classList.contains('flipped')) {
      back.scrollTop = 0;
      // Small delay to let the flip animate before checking overflow
      setTimeout(() => {
        const overflows = back.scrollHeight > back.clientHeight;
        wrap.classList.toggle('scrolled-end', !overflows);
      }, 100);
    }
  };

  // On touch: scroll doesn't fire a click, so always flipping on click is safe
  card.addEventListener('click', flip);

  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip();
    }
  });
});

/* ─────────────────────────────────────────────
   Scroll Reveal (with stagger on cards)
───────────────────────────────────────────── */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

// Stagger flip cards so they animate in sequence
document.querySelectorAll('.flip-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});

// Stagger hobby cards
document.querySelectorAll('.hobby-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.12}s`;
});

// Observe all reveal elements
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ─────────────────────────────────────────────
   Image placeholders — hide when image loads
───────────────────────────────────────────── */
document.querySelectorAll('img').forEach(img => {
  const placeholder = img.nextElementSibling;
  if (!placeholder) return;

  if (img.complete && img.naturalWidth > 0) {
    placeholder.style.display = 'none';
  } else {
    img.addEventListener('load', () => {
      placeholder.style.display = 'none';
    });
    img.addEventListener('error', () => {
      img.style.display = 'none';
    });
  }
});
