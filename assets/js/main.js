/**
 * OM SRI MANJUNATHA OLD AGE HOME - MAIN JAVASCRIPT
 * Official Interactive Functions & Utilities
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuClose = document.getElementById('mobile-menu-close');

  function setMobileMenuState(isOpen) {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle('hidden', !isOpen);
    document.body.classList.toggle('overflow-hidden', isOpen);
    if (mobileMenuBtn) {
      mobileMenuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark text-2xl"></i>'
        : '<i class="fa-solid fa-bars text-2xl"></i>';
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    }
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isCurrentlyHidden = mobileMenu.classList.contains('hidden');
      setMobileMenuState(isCurrentlyHidden);
    });

    if (mobileMenuClose) {
      mobileMenuClose.addEventListener('click', () => setMobileMenuState(false));
    }

    // Close mobile menu when clicking any nav link or action button inside it
    const mobileInteractive = mobileMenu.querySelectorAll('a, .open-modal-btn');
    mobileInteractive.forEach(el => {
      el.addEventListener('click', () => setMobileMenuState(false));
    });
  }

  // 2. Sticky Header Shadow on Scroll
  const mainHeader = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      mainHeader?.classList.add('shadow-md');
    } else {
      mainHeader?.classList.remove('shadow-md');
    }
  });

  // 3. Admission / Visit Inquiry Modal
  const modal = document.getElementById('admission-modal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeModalBtns = document.querySelectorAll('.close-modal-btn');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) {
        modal.classList.add('active');
        document.body.classList.add('overflow-hidden');
      }
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (modal) {
        modal.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
      }
    });
  });

  // Close modal when clicking backdrop
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
      }
    });
  }

  // 4. Modal Form Submission -> Direct WhatsApp
  const modalForm = document.getElementById('modal-inquiry-form');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modal-name')?.value || '';
      const phone = document.getElementById('modal-phone')?.value || '';
      const elderAge = document.getElementById('modal-age')?.value || '';
      const careType = document.getElementById('modal-care-type')?.value || '';
      const visitDate = document.getElementById('modal-visit-date')?.value || '';
      const notes = document.getElementById('modal-notes')?.value || '';

      const whatsappText = `*New Admission / Visit Inquiry - Om Sri Manjunatha Old Age Home*\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Phone:* ${phone}\n` +
        `👵 *Elder's Age:* ${elderAge}\n` +
        `🏥 *Care Requirement:* ${careType}\n` +
        `📅 *Preferred Visit Date:* ${visitDate}\n` +
        `📝 *Additional Details:* ${notes}`;

      const encodedText = encodeURIComponent(whatsappText);
      const whatsappUrl = `https://wa.me/917032366803?text=${encodedText}`;

      if (typeof window.showNotification === 'function') {
        window.showNotification('Connecting to WhatsApp...', 'success');
      }

      window.open(whatsappUrl, '_blank');
      modal?.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
      modalForm.reset();
    });
  }

  // 5. Page Contact Form -> Direct WhatsApp
  const contactForm = document.getElementById('main-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value || '';
      const phone = document.getElementById('contact-phone')?.value || '';
      const email = document.getElementById('contact-email')?.value || 'Not provided';
      const service = document.getElementById('contact-service')?.value || 'General Inquiry';
      const message = document.getElementById('contact-message')?.value || '';

      const whatsappText = `*Inquiry from Website Contact Form - Om Sri Manjunatha Old Age Home*\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Phone:* ${phone}\n` +
        `📧 *Email:* ${email}\n` +
        `🏥 *Service Required:* ${service}\n` +
        `💬 *Message:* ${message}`;

      const encodedText = encodeURIComponent(whatsappText);
      const whatsappUrl = `https://wa.me/917032366803?text=${encodedText}`;

      if (typeof window.showNotification === 'function') {
        window.showNotification('Opening WhatsApp inquiry...', 'success');
      }

      window.open(whatsappUrl, '_blank');
      contactForm.reset();
    });
  }

  // 5b. Donation Inquiry Forms -> Direct WhatsApp
  const donationForms = document.querySelectorAll('.donation-inquiry-form');
  donationForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="donor_name"]')?.value.trim() || '';
      const phone = form.querySelector('[name="donor_phone"]')?.value.trim() || '';
      const email = form.querySelector('[name="donor_email"]')?.value.trim() || 'Not provided';
      const donationType = form.querySelector('[name="donation_type"]')?.value || 'General Donation';
      const details = form.querySelector('[name="donation_details"]')?.value.trim() || 'Not specified';
      const date = form.querySelector('[name="donation_date"]')?.value || 'Flexible';
      const message = form.querySelector('[name="donation_message"]')?.value.trim() || '';

      const whatsappText = `*New Donation / Support Inquiry - Om Sri Manjunatha Old Age Home*\n` +
        `👤 *Donor Name:* ${name}\n` +
        `📞 *Phone:* ${phone}\n` +
        `📧 *Email:* ${email}\n` +
        `🎁 *Support Type:* ${donationType}\n` +
        `📦 *Items / Amount:* ${details}\n` +
        `📅 *Preferred Date:* ${date}\n` +
        `💬 *Message:* ${message}`;

      const encodedText = encodeURIComponent(whatsappText);
      const whatsappUrl = `https://wa.me/917032366803?text=${encodedText}`;

      if (typeof window.showNotification === 'function') {
        window.showNotification('Opening WhatsApp to send your donation inquiry...', 'success');
      }

      window.open(whatsappUrl, '_blank');
      form.reset();
    });
  });

  // 6. FAQ Accordion Functionality
  const faqHeaders = document.querySelectorAll('.faq-header');
  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains('open');

      // Close all other open items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('open');
        }
      });

      // Toggle current
      if (isOpen) {
        item.classList.remove('open');
      } else {
        item.classList.add('open');
      }
    });
  });

  // 7. Lightbox Gallery Viewer with Adaptive Photo Support
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function enhanceCardWithAmbientBackdrop(card) {
    const mainImg = card.querySelector('img:not(.gallery-bg-blur)');
    if (mainImg && !card.querySelector('.gallery-bg-blur')) {
      const blurImg = document.createElement('img');
      blurImg.src = mainImg.src;
      blurImg.className = 'gallery-bg-blur';
      blurImg.setAttribute('aria-hidden', 'true');
      blurImg.alt = '';
      card.insertBefore(blurImg, mainImg);
    }
  }

  function bindLightboxToCard(card) {
    card.addEventListener('click', () => {
      const img = card.querySelector('img:not(.gallery-bg-blur)');
      const caption = card.querySelector('.gallery-overlay h4')?.innerText || '';
      const desc = card.querySelector('.gallery-overlay p')?.innerText || '';

      if (img && lightboxModal && lightboxImg) {
        lightboxImg.src = img.src;
        if (lightboxCaption) {
          lightboxCaption.innerHTML = `<strong>${caption}</strong><p class="text-xs text-gray-300 mt-1">${desc}</p>`;
        }
        lightboxModal.classList.add('active');
        document.body.classList.add('overflow-hidden');
      }
    });
  }

  // Bind existing cards with lightbox and ambient blur
  document.querySelectorAll('.gallery-card').forEach(card => {
    bindLightboxToCard(card);
    enhanceCardWithAmbientBackdrop(card);
  });

  if (lightboxModal && lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
    });

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('lightbox-backdrop')) {
        lightboxModal.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
      }
    });
  }

  // Keyboard escape handler for all modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
      }
      if (lightboxModal && lightboxModal.classList.contains('active')) {
        lightboxModal.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
      }
    }
  });

  // 8. Gallery Filter (Supports both static & uploaded photos)
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('bg-navy', 'text-white');
          b.classList.add('bg-white', 'text-navy');
        });
        btn.classList.add('bg-navy', 'text-white');
        btn.classList.remove('bg-white', 'text-navy');

        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.gallery-card').forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 9. Dynamic Photo Loader from Supabase
  async function loadDynamicGalleryPhotos() {
    const grid = document.getElementById('gallery-grid');
    if (!grid || !window.supabaseClient) return;

    try {
      const { data: photos, error } = await window.supabaseClient
        .from('gallery_images')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !photos || !photos.length) return;

      const categoryLabels = {
        care: 'Care & Smiles',
        feeding: 'Assisted Feeding',
        meals: 'Wholesome Meals',
        bond: 'Affectionate Bonds',
        events: 'Events & Celebrations'
      };

      photos.forEach(photo => {
        const card = document.createElement('div');
        card.className = 'gallery-card group animate-fadeIn';
        card.setAttribute('data-category', photo.category || 'care');

        const catName = categoryLabels[photo.category] || 'Real Moments';
        const safeText = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        const safeTitle = safeText(photo.title || 'Elder care moment at Om Sri Manjunatha Old Age Home');
        const safeDesc = safeText(photo.description || '');

        card.innerHTML = `
          <img src="${photo.image_url}" class="gallery-bg-blur" aria-hidden="true" alt="">
          <img src="${photo.image_url}" alt="${safeTitle}">
          <div class="gallery-overlay">
            <span class="text-[11px] font-bold text-brandGold-bright uppercase tracking-wider">${catName}</span>
            <h4 class="text-base font-bold text-white leading-snug">${safeText(photo.title || 'Care Moment')}</h4>
            <p class="text-xs text-slate-300">${safeDesc}</p>
          </div>
        `;

        bindLightboxToCard(card);
        grid.prepend(card);
      });

      // Update total counter on gallery.html
      const allFilterBtn = document.querySelector('.gallery-filter-btn[data-filter="all"]');
      if (allFilterBtn) {
        const total = document.querySelectorAll('.gallery-card').length;
        allFilterBtn.innerText = `All Real Moments (${total})`;
      }
    } catch (err) {
      console.warn("Dynamic gallery load note:", err);
    }
  }

  // Run dynamic photo loader
  setTimeout(loadDynamicGalleryPhotos, 300);
});
