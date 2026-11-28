/**
 * OM SRI MANJUNATHA OLD AGE HOME - MAIN JAVASCRIPT
 * Official Interactive Functions & Utilities
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuClose = document.getElementById('mobile-menu-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      document.body.classList.toggle('overflow-hidden');
    });

    if (mobileMenuClose) {
      mobileMenuClose.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
      });
    }

    // Close mobile menu when clicking any nav link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
      });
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

  // 4. Modal Form Submission -> WhatsApp Link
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
      const whatsappUrl = `https://wa.me/919652766803?text=${encodedText}`;

      // Show success alert and open WhatsApp
      alert('Thank you! Redirecting your inquiry to our Care Director on WhatsApp (+91 96527 66803)...');
      window.open(whatsappUrl, '_blank');
      modal?.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
      modalForm.reset();
    });
  }

  // 5. Page Contact Form -> WhatsApp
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
      const whatsappUrl = `https://wa.me/919652766803?text=${encodedText}`;

      alert('Thank you! We are connecting you directly with our Care Coordinators via WhatsApp (+91 96527 66803)...');
      window.open(whatsappUrl, '_blank');
      contactForm.reset();
    });
  }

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

  // 7. Lightbox Gallery Viewer
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightboxModal && lightboxImg) {
    galleryCards.forEach(card => {
      card.addEventListener('click', () => {
        const img = card.querySelector('img');
        const caption = card.querySelector('.gallery-overlay h4')?.innerText || '';
        const desc = card.querySelector('.gallery-overlay p')?.innerText || '';

        if (img) {
          lightboxImg.src = img.src;
          if (lightboxCaption) {
            lightboxCaption.innerHTML = `<strong>${caption}</strong><p class="text-xs text-gray-300 mt-1">${desc}</p>`;
          }
          lightboxModal.classList.add('active');
          document.body.classList.add('overflow-hidden');
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
      });
    }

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

  // 8. Gallery Filter (if tabs exist)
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
        galleryCards.forEach(card => {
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
});
