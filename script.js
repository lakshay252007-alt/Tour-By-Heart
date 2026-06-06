/* ============================================
   Tour by Heart — Main JavaScript
   ============================================ */

(function () {
  'use strict';

  // ---- Data ----
  const destinations = [
    {
      id: 'india-gate',
      name: 'India Gate',
      desc: 'The iconic war memorial and a symbol of national pride, beautifully lit at night along Rajpath.',
      image: 'assets/images/india-gate.png',
      rating: 4.9,
      price: '₹1,499',
      mapX: 420, mapY: 320
    },
    {
      id: 'red-fort',
      name: 'Red Fort',
      desc: 'UNESCO World Heritage Site — the magnificent Mughal fortress that once housed emperors.',
      image: 'assets/images/red-fort.png',
      rating: 4.8,
      price: '₹1,799',
      mapX: 350, mapY: 250
    },
    {
      id: 'qutub-minar',
      name: 'Qutub Minar',
      desc: 'The tallest brick minaret in the world, a stunning example of Indo-Islamic architecture.',
      image: 'assets/images/qutub-minar.png',
      rating: 4.7,
      price: '₹1,599',
      mapX: 280, mapY: 380
    },
    {
      id: 'lotus-temple',
      name: 'Lotus Temple',
      desc: 'A breathtaking Baháʼí House of Worship shaped like a lotus flower, open to all faiths.',
      image: 'assets/images/lotus-temple.png',
      rating: 4.8,
      price: '₹1,299',
      mapX: 500, mapY: 400
    },
    {
      id: 'akshardham',
      name: 'Akshardham Temple',
      desc: 'A spiritual-cultural complex showcasing Indian art, traditions, and timeless architecture.',
      image: 'assets/images/akshardham.png',
      rating: 4.9,
      price: '₹1,699',
      mapX: 550, mapY: 350
    },
    {
      id: 'bangla-sahib',
      name: 'Bangla Sahib Gurudwara',
      desc: 'A serene Sikh shrine with a golden dome, sacred sarovar, and world-famous community kitchen.',
      image: 'assets/images/bangla-sahib.png',
      rating: 4.9,
      price: '₹999',
      mapX: 400, mapY: 280
    },
    {
      id: 'connaught-place',
      name: 'Connaught Place',
      desc: 'Delhi\'s premier shopping and dining hub with colonial architecture and vibrant nightlife.',
      image: 'assets/images/connaught-place.png',
      rating: 4.6,
      price: '₹1,199',
      mapX: 430, mapY: 300
    },
    {
      id: 'chandni-chowk',
      name: 'Chandni Chowk',
      desc: 'The bustling heart of Old Delhi — legendary street food, spices, and centuries of history.',
      image: 'assets/images/india-gate.png',
      rating: 4.7,
      price: '₹1,399',
      mapX: 370, mapY: 240
    },
    {
      id: 'humayuns-tomb',
      name: 'Humayun\'s Tomb',
      desc: 'A masterpiece of Mughal garden-tomb architecture that inspired the Taj Mahal.',
      image: 'assets/images/humayuns-tomb.png',
      rating: 4.8,
      price: '₹1,499',
      mapX: 460, mapY: 340
    },
    {
      id: 'lodhi-garden',
      name: 'Lodhi Garden',
      desc: 'A peaceful oasis with 15th-century tombs, lush gardens, and morning yoga spots.',
      image: 'assets/images/humayuns-tomb-garden.png',
      rating: 4.5,
      price: '₹899',
      mapX: 480, mapY: 310
    }
  ];

  const services = [
    { icon: 'fa-bus', title: 'Delhi Sightseeing Tours', desc: 'Comprehensive city tours covering all major landmarks with expert guides.' },
    { icon: 'fa-landmark', title: 'Heritage Tours', desc: 'Deep dives into Delhi\'s 2,000-year history through monuments and museums.' },
    { icon: 'fa-shopping-bag', title: 'Shopping Tours', desc: 'From luxury malls to traditional bazaars — shop like a local.' },
    { icon: 'fa-utensils', title: 'Food Tours', desc: 'Savor Delhi\'s legendary street food and fine dining experiences.' },
    { icon: 'fa-plane-arrival', title: 'Airport Pickup', desc: 'Seamless airport transfers with professional chauffeurs.' },
    { icon: 'fa-taxi', title: 'Private Taxi Service', desc: 'Comfortable AC vehicles for independent exploration at your pace.' },
    { icon: 'fa-users', title: 'Group Tours', desc: 'Affordable group packages for schools, corporates, and friends.' },
    { icon: 'fa-home', title: 'Family Packages', desc: 'Kid-friendly itineraries designed for memorable family vacations.' }
  ];

  const packages = [
    {
      name: 'Basic Package',
      subtitle: 'Half Day Delhi Tour',
      price: '₹2,499',
      duration: '4 Hours',
      featured: false,
      features: [
        'India Gate & Rajpath',
        'President\'s House (drive-by)',
        'Connaught Place visit',
        'Professional English guide',
        'AC vehicle with water'
      ]
    },
    {
      name: 'Standard Package',
      subtitle: 'Full Day Delhi Tour',
      price: '₹4,999',
      duration: '8 Hours',
      featured: false,
      features: [
        'Red Fort & Chandni Chowk',
        'Humayun\'s Tomb',
        'Qutub Minar',
        'Lunch at local restaurant',
        'Expert multilingual guide',
        'Hotel pickup & drop-off'
      ]
    },
    {
      name: 'Premium Package',
      subtitle: 'Luxury Delhi Experience',
      price: '₹9,999',
      duration: 'Full Day + Evening',
      featured: true,
      features: [
        'All major monuments covered',
        'Bangla Sahib & Lotus Temple',
        'Premium lunch at 5-star hotel',
        'Private luxury SUV',
        'Personal photographer',
        'Evening light & sound show',
        'VIP skip-the-line access'
      ]
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      country: 'United Kingdom',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      review: 'Tour by Heart made our Delhi trip absolutely magical. Our guide Raj was incredibly knowledgeable and took us to hidden gems we never would have found. The food tour in Chandni Chowk was the highlight!',
      rating: 5
    },
    {
      name: 'Hans Mueller',
      country: 'Germany',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      review: 'Exceptional service from start to finish. The premium package was worth every rupee — luxury vehicle, amazing guide, and seamless coordination. Highly recommend for first-time visitors to Delhi.',
      rating: 5
    },
    {
      name: 'Yuki Tanaka',
      country: 'Japan',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      review: 'As a solo female traveler, I felt completely safe and well cared for. The heritage tour was fascinating — I learned so much about Mughal history. Will definitely book again on my next visit!',
      rating: 5
    },
    {
      name: 'Carlos Rodriguez',
      country: 'Spain',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
      review: 'Our family of five had an incredible day exploring Delhi. The kids loved the Akshardham light show, and we adults were blown away by the Red Fort. Professional, punctual, and passionate team.',
      rating: 5
    }
  ];

  const galleryImages = [
    { src: 'assets/images/india-gate.png', caption: 'India Gate — Rajpath, New Delhi' },
    { src: 'assets/images/red-fort.png', caption: 'Red Fort — Lal Qila, Old Delhi' },
    { src: 'assets/images/bangla-sahib.png', caption: 'Bangla Sahib Gurudwara at Dusk' },
    { src: 'assets/images/qutub-minar.png', caption: 'Qutub Minar — Illuminated at Night' },
    { src: 'assets/images/humayuns-tomb.png', caption: 'Humayun\'s Tomb — Mughal Masterpiece' },
    { src: 'assets/images/humayuns-tomb-garden.png', caption: 'Humayun\'s Tomb Gardens' },
    { src: 'assets/images/akshardham.png', caption: 'Akshardham Temple — Spiritual Delhi' },
    { src: 'assets/images/lotus-temple.png', caption: 'Lotus Temple — Baháʼí House of Worship' },
    { src: 'assets/images/connaught-place.png', caption: 'Connaught Place — Shopping Arcade' },
    { src: 'assets/images/india-gate.png', caption: 'Chandni Chowk — Old Delhi Streets' },
    { src: 'assets/images/safdarjung-tomb.png', caption: 'Safdarjung\'s Tomb — Mughal Heritage' }
  ];

  // ---- DOM Elements ----
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  let currentSlide = 0;
  let currentTestimonial = 0;
  let currentLightbox = 0;
  let testimonialInterval;
  let slideInterval;
  let touchStartX = 0;

  // ---- Loading Screen ----
  function initLoader() {
    document.body.classList.add('loading');
    window.addEventListener('load', () => {
      setTimeout(() => {
        $('#loader').classList.add('hidden');
        document.body.classList.remove('loading');
        initHeroTextReveal();
      }, 2200);
    });
  }

  // ---- Navigation ----
  function initNavigation() {
    const header = $('#header');
    const navToggle = $('#navToggle');
    const navMenu = $('#navMenu');
    const navOverlay = $('#navOverlay');
    const navLinks = $$('.nav-link');

    function closeMenu() {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      navOverlay.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
      navOverlay.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navOverlay.addEventListener('click', closeMenu);
    navLinks.forEach((link) => link.addEventListener('click', closeMenu));

    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    });

    const sections = $$('section[id]');
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 120;
      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    });
  }

  // ---- Hero Slider ----
  function initHeroSlider() {
    const slides = $$('.hero-slide');
    if (!slides.length) return;

    function goToSlide(index) {
      slides[currentSlide].classList.remove('active');
      currentSlide = (index + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
    }

    slideInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  function initHeroTextReveal() {
    $$('.reveal-text').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 200 + i * 150);
    });
  }

  // ---- Scroll Reveal ----
  function initScrollReveal() {
    const reveals = $$('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  // ---- Animated Counters ----
  function initCounters() {
    const counters = $$('.counter');
    let animated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            animated = true;
            counters.forEach((counter) => {
              const target = parseInt(counter.dataset.target, 10);
              const duration = 2000;
              const step = target / (duration / 16);
              let current = 0;

              const update = () => {
                current += step;
                if (current < target) {
                  counter.textContent = Math.floor(current).toLocaleString();
                  requestAnimationFrame(update);
                } else {
                  counter.textContent = target.toLocaleString();
                }
              };
              update();
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    const counterSection = $('.counters');
    if (counterSection) observer.observe(counterSection);
  }

  // ---- Ripple Effect ----
  function initRipple() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.ripple');
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);

      ripple.classList.add('ripple-effect');
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  }

  // ---- Destinations ----
  function renderDestinations(filter = '') {
    const grid = $('#destinationsGrid');
    if (!grid) return;

    grid.innerHTML = destinations
      .filter((d) => d.name.toLowerCase().includes(filter.toLowerCase()))
      .map(
        (d) => `
      <article class="dest-card reveal" data-id="${d.id}">
        <div class="dest-card-img">
          <img src="${d.image}" alt="${d.name}" loading="lazy" />
          <span class="dest-card-price">From ${d.price}</span>
        </div>
        <div class="dest-card-body">
          <h3>${d.name}</h3>
          <p>${d.desc}</p>
          <div class="dest-rating">
            ${Array(5).fill('<i class="fas fa-star"></i>').join('')}
            <span>${d.rating} / 5</span>
          </div>
          <button class="btn btn-primary ripple book-dest-btn" data-name="${d.name}" data-price="${d.price}">Book Now</button>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('.book-dest-btn').forEach((btn) => {
      btn.addEventListener('click', () => openBookingModal(btn.dataset.name, btn.dataset.price));
    });

    initScrollReveal();
  }

  function initDestinationSearch() {
    const searchInput = $('#destinationSearch');
    if (!searchInput) return;

    let debounce;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => renderDestinations(e.target.value), 200);
    });

    const heroForm = $('#heroSearchForm');
    if (heroForm) {
      heroForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const dest = $('#heroDestination').value;
        if (dest) {
          const found = destinations.find((d) => d.id === dest);
          if (found) openBookingModal(found.name, found.price);
        } else {
          document.querySelector('#places').scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  // ---- Services ----
  function renderServices() {
    const grid = $('#servicesGrid');
    if (!grid) return;

    grid.innerHTML = services
      .map(
        (s) => `
      <div class="service-card reveal">
        <div class="service-icon"><i class="fas ${s.icon}"></i></div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>`
      )
      .join('');
  }

  // ---- Packages ----
  function renderPackages() {
    const grid = $('#packagesGrid');
    if (!grid) return;

    grid.innerHTML = packages
      .map(
        (p) => `
      <div class="package-card ${p.featured ? 'featured' : ''} reveal">
        ${p.featured ? '<span class="package-badge">Most Popular</span>' : ''}
        <h3>${p.name}</h3>
        <p class="package-subtitle">${p.subtitle}</p>
        <div class="package-price">${p.price}</div>
        <p class="package-duration"><i class="far fa-clock"></i> ${p.duration}</p>
        <ul class="package-features">
          ${p.features.map((f) => `<li><i class="fas fa-check"></i> ${f}</li>`).join('')}
        </ul>
        <a href="#booking" class="btn ${p.featured ? 'btn-primary' : 'btn-gold'} ripple">Book Now</a>
      </div>`
      )
      .join('');
  }

  // ---- Gallery ----
  function renderGallery() {
    const masonry = $('#galleryMasonry');
    if (!masonry) return;

    masonry.innerHTML = galleryImages
      .map(
        (img, i) => `
      <div class="gallery-item" data-index="${i}">
        <img src="${img.src}" alt="${img.caption}" loading="lazy" />
      </div>`
      )
      .join('');

    masonry.querySelectorAll('.gallery-item').forEach((item) => {
      item.addEventListener('click', () => openLightbox(parseInt(item.dataset.index, 10)));
    });
  }

  function openLightbox(index) {
    currentLightbox = index;
    const lightbox = $('#lightbox');
    const img = $('#lightboxImg');
    const caption = $('#lightboxCaption');

    img.src = galleryImages[index].src;
    img.alt = galleryImages[index].caption;
    caption.textContent = galleryImages[index].caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    $('#lightbox').classList.remove('active');
    document.body.style.overflow = '';
  }

  function navigateLightbox(dir) {
    currentLightbox = (currentLightbox + dir + galleryImages.length) % galleryImages.length;
    const img = $('#lightboxImg');
    const caption = $('#lightboxCaption');
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = galleryImages[currentLightbox].src;
      img.alt = galleryImages[currentLightbox].caption;
      caption.textContent = galleryImages[currentLightbox].caption;
      img.style.opacity = '1';
    }, 200);
  }

  function initLightbox() {
    $('#lightboxClose')?.addEventListener('click', closeLightbox);
    $('#lightboxPrev')?.addEventListener('click', () => navigateLightbox(-1));
    $('#lightboxNext')?.addEventListener('click', () => navigateLightbox(1));
    $('#lightbox')?.addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!$('#lightbox').classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    });
  }

  // ---- Testimonials ----
  function renderTestimonials() {
    const track = $('#testimonialTrack');
    const dots = $('#testimonialDots');
    if (!track) return;

    track.innerHTML = testimonials
      .map(
        (t, i) => `
      <div class="testimonial-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
        <div class="testimonial-card">
          <img class="testimonial-avatar" src="${t.image}" alt="${t.name}" loading="lazy" />
          <div class="testimonial-stars">
            ${Array(t.rating).fill('<i class="fas fa-star"></i>').join('')}
          </div>
          <blockquote>"${t.review}"</blockquote>
          <div class="testimonial-author">
            <h4>${t.name}</h4>
            <span>${t.country}</span>
          </div>
        </div>
      </div>`
      )
      .join('');

    dots.innerHTML = testimonials
      .map((_, i) => `<button aria-label="Go to testimonial ${i + 1}" data-index="${i}" class="${i === 0 ? 'active' : ''}"></button>`)
      .join('');

    dots.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => goToTestimonial(parseInt(btn.dataset.index, 10)));
    });
  }

  function goToTestimonial(index) {
    const slides = $$('.testimonial-slide');
    const dots = $$('.testimonial-dots button');
    slides[currentTestimonial].classList.remove('active');
    dots[currentTestimonial]?.classList.remove('active');
    currentTestimonial = (index + slides.length) % slides.length;
    slides[currentTestimonial].classList.add('active');
    dots[currentTestimonial]?.classList.add('active');
    $('#testimonialTrack').style.transform = `translateX(-${currentTestimonial * 100}%)`;
  }

  function initTestimonialCarousel() {
    $('#testimonialPrev')?.addEventListener('click', () => goToTestimonial(currentTestimonial - 1));
    $('#testimonialNext')?.addEventListener('click', () => goToTestimonial(currentTestimonial + 1));

    const carousel = $('#testimonialCarousel');
    if (carousel) {
      carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
      }, { passive: true });

      carousel.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
          goToTestimonial(diff > 0 ? currentTestimonial + 1 : currentTestimonial - 1);
        }
      }, { passive: true });
    }

    testimonialInterval = setInterval(() => goToTestimonial(currentTestimonial + 1), 6000);
  }

  // ---- Delhi Map ----
  function initDelhiMap() {
    const svg = document.querySelector('.map-svg');
    const mapInfo = $('#mapInfo');
    if (!svg || !mapInfo) return;

    destinations.forEach((d) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.classList.add('map-pin');
      g.dataset.id = d.id;
      g.innerHTML = `
        <circle cx="${d.mapX}" cy="${d.mapY}" r="7" fill="#6B4423" stroke="#D4AF37" stroke-width="2"/>
        <text x="${d.mapX}" y="${d.mapY - 14}" text-anchor="middle" fill="#6B4423" font-size="10" font-weight="600">${d.name.split(' ')[0]}</text>
      `;

      g.addEventListener('click', () => {
        $$('.map-pin').forEach((p) => p.classList.remove('active'));
        g.classList.add('active');
        mapInfo.innerHTML = `
          <h4><i class="fas fa-map-pin"></i> ${d.name}</h4>
          <p>${d.desc}</p>
          <div class="dest-rating" style="margin-bottom:16px">
            ${Array(5).fill('<i class="fas fa-star"></i>').join('')}
            <span>${d.rating} / 5</span>
          </div>
          <p class="map-price">From ${d.price}</p>
          <button class="btn btn-gold ripple btn-block map-book-btn" style="margin-top:16px">Book This Tour</button>
        `;
        mapInfo.querySelector('.map-book-btn').addEventListener('click', () => {
          openBookingModal(d.name, d.price);
        });
      });

      svg.appendChild(g);
    });

  }

  // ---- Booking Modal ----
  function openBookingModal(name, price) {
    const modal = $('#bookingModal');
    $('#bookingModalDest').textContent = `${name} — From ${price}`;
    modal.dataset.destination = name;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const today = new Date().toISOString().split('T')[0];
    const quickDate = $('#quickDate');
    if (quickDate) quickDate.min = today;
  }

  function closeBookingModal() {
    $('#bookingModal').classList.remove('active');
    document.body.style.overflow = '';
  }

  function initBookingModal() {
    $('#bookingModalClose')?.addEventListener('click', closeBookingModal);
    $('#bookingModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'bookingModal') closeBookingModal();
    });

    $('#quickBookingForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      closeBookingModal();
      showSuccessModal('Booking request received! We\'ll confirm your tour shortly.');
    });
  }

  // ---- Form Validation ----
  function validateField(field) {
    const errorEl = field.parentElement.querySelector('.error-msg');
    let message = '';

    if (field.hasAttribute('required') && !field.value.trim()) {
      message = 'This field is required';
    } else if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
      message = 'Please enter a valid email';
    } else if (field.type === 'tel' && field.value && !/^[+\d\s()-]{10,}$/.test(field.value)) {
      message = 'Please enter a valid phone number';
    } else if (field.type === 'number' && field.value && parseInt(field.value, 10) < 1) {
      message = 'Minimum 1 traveler required';
    }

    field.classList.toggle('error', !!message);
    if (errorEl) errorEl.textContent = message;
    return !message;
  }

  function initBookingForm() {
    const form = $('#bookingForm');
    if (!form) return;

    const today = new Date().toISOString().split('T')[0];
    const travelDate = $('#travelDate');
    const heroDate = $('#heroDate');
    if (travelDate) travelDate.min = today;
    if (heroDate) heroDate.min = today;

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validateField(field);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach((field) => {
        if (!validateField(field)) valid = false;
      });
      if (valid) {
        form.reset();
        showSuccessModal('Thank you for choosing Tour by Heart. We\'ll contact you shortly to confirm your tour details.');
      }
    });
  }

  function initContactForm() {
    const form = $('#contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.reset();
      showSuccessModal('Message sent successfully! We\'ll get back to you within 24 hours.');
    });
  }

  function showSuccessModal(message) {
    const modal = $('#successModal');
    $('#modalMessage').textContent = message;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function initSuccessModal() {
    $('#modalClose')?.addEventListener('click', () => {
      $('#successModal').classList.remove('active');
      document.body.style.overflow = '';
    });
    $('#successModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'successModal') {
        $('#successModal').classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ---- Scroll To Top ----
  function initScrollTop() {
    const btn = $('#scrollTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Smooth Scroll for anchor links ----
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // ---- Init ----
  function init() {
    initLoader();
    initNavigation();
    initHeroSlider();
    initScrollReveal();
    initCounters();
    initRipple();
    renderDestinations();
    initDestinationSearch();
    renderServices();
    renderPackages();
    renderGallery();
    initLightbox();
    renderTestimonials();
    initTestimonialCarousel();
    initDelhiMap();
    initBookingModal();
    initBookingForm();
    initContactForm();
    initSuccessModal();
    initScrollTop();
    initSmoothScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
