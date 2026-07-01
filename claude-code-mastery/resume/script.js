document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initMobileMenu();
  initScrollSpy();
  initFadeInObserver();
  initNavbarBackground();
  initContactForm();
});

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();

      const navbarHeight = 64;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
      closeMobileMenu();
    });
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const line1 = document.getElementById('line1');
  const line2 = document.getElementById('line2');
  const line3 = document.getElementById('line3');

  menuBtn.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    if (isOpen) {
      closeMobileMenu();
    } else {
      mobileMenu.classList.remove('hidden');
      menuBtn.setAttribute('aria-label', '메뉴 닫기');
      line1.style.transform = 'rotate(45deg) translate(5px, 5px)';
      line2.style.opacity = '0';
      line3.style.transform = 'rotate(-45deg) translate(5px, -5px)';
    }
  });

  // 메뉴 외부 클릭 시 닫기
  document.addEventListener('click', (e) => {
    if (!menuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
      closeMobileMenu();
    }
  });
}

function closeMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  const menuBtn = document.getElementById('menuBtn');
  const line1 = document.getElementById('line1');
  const line2 = document.getElementById('line2');
  const line3 = document.getElementById('line3');

  mobileMenu.classList.add('hidden');
  menuBtn.setAttribute('aria-label', '메뉴 열기');
  line1.style.transform = '';
  line2.style.opacity = '';
  line3.style.transform = '';
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-64px 0px -40% 0px',
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));
}

function initFadeInObserver() {
  const hiddenElements = document.querySelectorAll('.section-hidden');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('section-hidden');
        entry.target.classList.add('section-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '-64px 0px 0px 0px'
  });

  hiddenElements.forEach(el => observer.observe(el));
}

function initNavbarBackground() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.remove('bg-navy/90');
      navbar.classList.add('bg-navy', 'shadow-lg');
    } else {
      navbar.classList.remove('bg-navy', 'shadow-lg');
      navbar.classList.add('bg-navy/90');
    }
  }, { passive: true });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showFormMsg('모든 항목을 입력해주세요.', false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormMsg('올바른 이메일 형식을 입력해주세요.', false);
      return;
    }

    // 실제 전송 로직 연결 전 UI 피드백
    showFormMsg('메시지가 전송되었습니다. 감사합니다!', true);
    form.reset();
  });

  function showFormMsg(text, isSuccess) {
    formMsg.textContent = text;
    formMsg.className = `text-center text-sm mt-2 ${isSuccess ? 'text-green-400' : 'text-red-400'}`;
    formMsg.classList.remove('hidden');
    setTimeout(() => formMsg.classList.add('hidden'), 4000);
  }
}
