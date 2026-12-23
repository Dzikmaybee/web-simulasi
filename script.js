/**
 * Class untuk mengelola fungsionalitas Navbar
 * (Toggle menu mobile & active link saat scroll)
 */
class Navbar {
  constructor(toggleId, menuId) {
    this.navToggle = document.getElementById(toggleId);
    this.navMenu = document.getElementById(menuId);

    if (!this.navToggle || !this.navMenu) {
      this.isReady = false;
      return;
    }

    this.isReady = true;
    this.navLinks = this.navMenu.querySelectorAll('a');
    this.sections = document.querySelectorAll('section[id], header[id], footer[id]');
    this.toggleIcon = this.navToggle.querySelector('i');

    this.init();
  }

  init() {
    if (!this.isReady) return;
    this.bindEvents();
    this.updateActiveNav();
  }

  setMenuState(isOpen) {
    this.navMenu.classList.toggle('active', isOpen);
    this.navToggle.setAttribute('aria-expanded', String(isOpen));

    if (this.toggleIcon) {
      this.toggleIcon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
    }
  }

  toggleMenu(e) {
    e.stopPropagation();
    const isOpen = !this.navMenu.classList.contains('active');
    this.setMenuState(isOpen);
  }

  updateActiveNav() {
    let currentSection = '';

    this.sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 150) {
        currentSection = section.getAttribute('id');
      }
    });

    this.navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  bindEvents() {
    // Active link saat scroll
    window.addEventListener('scroll', () => this.updateActiveNav());

    // Toggle menu saat tombol hamburger diklik
    this.navToggle.addEventListener('click', (e) => this.toggleMenu(e));

    // Tutup menu otomatis saat salah satu link diklik di mode HP
    this.navLinks.forEach((link) => {
      link.addEventListener('click', () => this.setMenuState(false));
    });

    // Tutup menu saat klik di luar area menu
    document.addEventListener('click', (e) => {
      if (!this.navMenu.contains(e.target) && !this.navToggle.contains(e.target)) {
        this.setMenuState(false);
      }
    });

    // Reset menu saat layar diperlebar ke tablet/PC
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        this.setMenuState(false);
      }
    });
  }
}

/**
 * Class untuk mengelola fungsionalitas Slider Profil Guru
 */
class TeacherSlider {
  constructor(sliderId, prevSelector, nextSelector, scrollAmount = 320) {
    this.slider = document.getElementById(sliderId);
    this.prevBtn = document.querySelector(prevSelector);
    this.nextBtn = document.querySelector(nextSelector);
    this.scrollAmount = scrollAmount;

    if (!this.slider || !this.prevBtn || !this.nextBtn) {
      this.isReady = false;
      return;
    }

    this.isReady = true;
    this.init();
  }

  init() {
    if (!this.isReady) return;
    this.bindEvents();
  }

  scroll(direction) {
    this.slider.scrollBy({
      left: direction * this.scrollAmount,
      behavior: 'smooth'
    });
  }

  bindEvents() {
    this.prevBtn.addEventListener('click', () => this.scroll(-1));
    this.nextBtn.addEventListener('click', () => this.scroll(1));
  }
}

/**
 * Inisialisasi seluruh komponen aplikasi setelah DOM siap
 */
class App {
  constructor() {
    document.addEventListener('DOMContentLoaded', () => {
      this.navbar = new Navbar('navToggle', 'navMenu');
      this.teacherSlider = new TeacherSlider('teacherSlider', '.teacher-prev', '.teacher-next', 320);
    });
  }
}

// Jalankan aplikasi
new App();
