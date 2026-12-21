/**
 * Portfolio JavaScript Engine - Krisna Bagus Pratama
 * Responsive Navigation, Modals, Filter, Scrollspy, and Interactivity
 */

// 1. Role Text Cycling Effect
const roles = [
  "Full-Stack Developer",
  "Software Engineering",
  "Computer Science Undergraduate",
  "BNSP Certified Junior Programmer"
];
let roleIndex = 0;
const roleEl = document.getElementById('role-text');

if (roleEl) {
  setInterval(() => {
    roleEl.style.opacity = '0';
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleEl.innerText = roles[roleIndex];
      roleEl.style.opacity = '1';
    }, 250);
  }, 3200);
}

// 2. IntersectionObserver for Scroll Reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// 3. Mobile Navigation Drawer Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuIcon = document.getElementById('mobile-menu-icon');

function toggleMobileMenu() {
  if (!mobileMenu) return;
  const isOpen = !mobileMenu.classList.contains('hidden');
  
  if (isOpen) {
    closeMobileMenu();
  } else {
    mobileMenu.classList.remove('hidden');
    if (mobileMenuIcon) mobileMenuIcon.textContent = 'close';
    mobileMenuBtn?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('overflow-hidden');
  }
}

function closeMobileMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.add('hidden');
  if (mobileMenuIcon) mobileMenuIcon.textContent = 'menu';
  mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('overflow-hidden');
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Close mobile menu when clicking any nav link
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// 4. ScrollSpy: Highlight Active Navigation Links
const navSections = document.querySelectorAll('section[id], footer[id]');
const desktopNavLinks = document.querySelectorAll('header nav a[href^="#"]');

function updateScrollSpy() {
  const scrollPosition = window.scrollY + 140;

  navSections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      desktopNavLinks.forEach(link => {
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('text-terracotta', 'font-bold');
          link.classList.remove('text-zinc-600');
        } else {
          link.classList.remove('text-terracotta', 'font-bold');
          link.classList.add('text-zinc-600');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateScrollSpy, { passive: true });
window.addEventListener('load', updateScrollSpy);

// 5. Project Filter Logic
function filterProjects(category) {
  const tabs = document.querySelectorAll('.project-tab-btn');
  tabs.forEach(tab => {
    if (tab.dataset.filter === category) {
      tab.classList.add('bg-terracotta', 'text-cream', 'border-charcoal', 'shadow-retro-sm');
      tab.classList.remove('text-charcoal', 'border-transparent', 'bg-transparent');
    } else {
      tab.classList.remove('bg-terracotta', 'text-cream', 'shadow-retro-sm');
      tab.classList.add('text-charcoal', 'border-transparent', 'bg-transparent');
    }
  });

  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = 'flex';
      setTimeout(() => {
        card.classList.add('active');
        card.classList.remove('opacity-0', 'scale-95');
      }, 50);
    } else {
      card.classList.add('opacity-0', 'scale-95');
      setTimeout(() => {
        card.style.display = 'none';
      }, 200);
    }
  });
}

// 6. Work Experience Accordion
function toggleExperienceAccordion() {
  const details = document.getElementById('experience-details');
  const arrow = document.getElementById('accordion-arrow');
  const btn = document.getElementById('experience-btn');
  
  if (!details || !arrow) return;
  const isHidden = details.classList.contains('hidden');

  if (isHidden) {
    details.classList.remove('hidden');
    arrow.classList.add('rotate-180');
    btn?.setAttribute('aria-expanded', 'true');
  } else {
    details.classList.add('hidden');
    arrow.classList.remove('rotate-180');
    btn?.setAttribute('aria-expanded', 'false');
  }
}

// 7. Project Modal Data Dictionary & Modal Handlers
const projectData = {
  barabox: {
    category: "01 / MOBILE APP · ANDROID (v1.0.11)",
    title: "BaraBox X Butcher & Grill Pack",
    desc: "Aplikasi Android berbasis Kotlin & Jetpack Compose untuk merencanakan, menyusun paket custom, dan memesan kebutuhan BBQ outdoor maupun indoor di area Batu & Malang—lengkap dengan peta rekomendasi spot, penjadwalan kirim/jemput, pembayaran 50/50, dan alur pemesanan yang menggunakan Supabase.",
    bullets: [
      "Dibangun dengan arsitektur MVVM modern menggunakan Kotlin dan Jetpack Compose.",
      "Integrasi peta rekomendasi spot BBQ outdoor/indoor di area Batu & Malang menggunakan osmdroid.",
      "Fitur Custom Package Builder untuk menyusun paket daging, peralatan sewa, dan kebutuhan BBQ sesuai jumlah peserta.",
      "Sistem penjadwalan pengiriman dan penjemputan peralatan berbasis slot waktu dengan alur pembayaran DP 50% / pelunasan 50%.",
      "Backend, autentikasi, manajemen pesanan, dan status tracking real-time menggunakan Supabase."
    ],
    tags: ["Kotlin", "Jetpack Compose", "Supabase", "MVVM", "osmdroid", "Android"],
    repoUrl: "https://github.com/KrisnaBagus/BaraboxApp",
    visualHtml: `
      <div class="w-full rounded-md overflow-hidden border-[1.5px] border-charcoal shadow-retro-sm bg-[#1f130d]">
        <img src="assets/images/project-barabox.jpg" alt="BaraBox X Butcher & Grill Pack Preview" class="w-full max-h-72 object-cover object-center hover:scale-102 transition-transform duration-300">
      </div>`
  },
  debouquets: {
    category: "02 / WEB APP · ACADEMIC PROJECT",
    title: "Debouquets (Flower Shopping Website)",
    desc: "A bespoke floral e-commerce platform built on Laravel and MySQL tailored to custom arrangement orders. Implements complete guest-to-customer flows, product browsing by occasion, catalog search, relational cart storage, and checkout summaries with clean validation.",
    bullets: [
      "Engineered responsive user catalog and administrative product management using Laravel MVC.",
      "Constructed relational database schema mapping categories, floral bouquets, order items, and client transactions.",
      "Implemented form validation, CSRF security tokens, and responsive UI components with clean UX.",
      "Designed order tracking and status workflow from pending to shipped."
    ],
    tags: ["PHP", "Laravel", "MySQL", "JavaScript", "HTML5", "CSS3", "Responsive UI"],
    repoUrl: "https://github.com/KrisnaBagus/Debouquets-Flower-Shopping-Website-",
    visualHtml: `
      <div class="w-full rounded-md overflow-hidden border-[1.5px] border-charcoal shadow-retro-sm">
        <img src="assets/images/project-debouquets.jpg" alt="Debouquets Flower Shopping Website Preview" class="w-full max-h-72 object-cover object-top hover:scale-102 transition-transform duration-300">
      </div>`
  },
  euonia: {
    category: "03 / AI & CHATBOT · ACADEMIC PROJECT",
    title: "Euonia (AI-Based Mental Health Chatbot)",
    desc: "A conversational artificial intelligence web tool created to provide accessible, empathetic mental wellness dialogue and structured cognitive-behavioral self-reflection prompts. Designed to lower the threshold for seeking mental guidance.",
    bullets: [
      "Developed prompt parsing and response generation pipeline using Python-backed NLP workflows.",
      "Structured conversational state persistence ensuring contextual continuity across multiple message turns.",
      "Equipped with emergency contact fallbacks and verified health resource linkage when detecting acute stress tokens.",
      "Built clean, reassuring chat interface optimized for mobile and desktop screens."
    ],
    tags: ["Python", "Natural Language Processing", "Web APIs", "JavaScript", "Async DOM", "Conversational AI"],
    repoUrl: "https://github.com/KrisnaBagus/Euonia-AI-Based-Mental-Health-Chatbot-",
    visualHtml: `
      <div class="w-full rounded-md overflow-hidden border-[1.5px] border-charcoal shadow-retro-sm bg-[#041a1a]">
        <img src="assets/images/project-euonia.png" alt="Euonia AI-Based Mental Health Chatbot Preview" class="w-full max-h-72 object-cover object-center hover:scale-102 transition-transform duration-300">
      </div>`
  },
  fitnessvals: {
    category: "04 / WEB APP · ACADEMIC PROJECT",
    title: "Fitness Vals (Fitness & Nutrition Tracking)",
    desc: "A health management portal enabling users to log meals, compute macronutrient distributions (protein, carbs, fats), monitor hydration levels, and catalog workout sessions against personalized wellness goals.",
    bullets: [
      "Designed dynamic calculation engines measuring daily caloric expenditure against BMR/TDEE metrics.",
      "Developed relational database queries tracking longitudinal weight and nutrition trends over weekly and monthly intervals.",
      "Integrated interactive meal logging tables with rapid search indexing.",
      "Created visual macronutrient progress bars and calorie budgeting calculators."
    ],
    tags: ["PHP", "Laravel", "MySQL", "JavaScript", "Data Analytics", "Fitness Algorithms"],
    repoUrl: "https://github.com/KrisnaBagus/WebsiteFitnessVals",
    visualHtml: `
      <div class="w-full rounded-md overflow-hidden border-[1.5px] border-charcoal shadow-retro-sm">
        <img src="assets/images/project-fitnessvals.jpg" alt="Fitness Vals Preview" class="w-full max-h-72 object-cover object-top hover:scale-102 transition-transform duration-300">
      </div>`
  },
  library: {
    category: "05 / DESKTOP · ACADEMIC PROJECT",
    title: "Library Management Application",
    desc: "A robust desktop standalone application created with Java Swing and relational database connections via JDBC. Facilitates librarian cataloging of books, member registrations, checkout loan monitoring, and fine calculation routines.",
    bullets: [
      "Built modular Java Swing graphical user interface with custom table renderers and event-driven listeners.",
      "Implemented database connection pooling using JDBC to query and update MySQL book circulation records.",
      "Engineered automated late fee calculation logic based on timestamp differentials.",
      "Added multi-criteria search filtering by ISBN, Author, Title, and Classification code."
    ],
    tags: ["Java", "Java Swing", "MySQL", "JDBC", "Desktop Architecture", "OOP"],
    repoUrl: "https://github.com/KrisnaBagus/LibraryManagementApplication",
    visualHtml: `
      <div class="w-full rounded-md overflow-hidden border-[1.5px] border-charcoal shadow-retro-sm bg-stone-100 flex items-center justify-center p-2">
        <img src="assets/images/project-library.jpg" alt="E-Perpustakaan Library Management Application Preview" class="w-full max-h-72 object-contain hover:scale-102 transition-transform duration-300">
      </div>`
  }
};

function openProjectModal(key) {
  const data = projectData[key];
  if (!data) return;

  const modal = document.getElementById('project-modal');
  document.getElementById('modal-project-category').innerText = data.category;
  document.getElementById('modal-project-title').innerText = data.title;
  document.getElementById('modal-project-desc').innerText = data.desc;
  document.getElementById('modal-project-visual').innerHTML = data.visualHtml;
  
  const bulletsList = document.getElementById('modal-project-bullets');
  bulletsList.innerHTML = data.bullets.map(b => `<li class="flex items-start gap-2"><span class="text-terracotta font-mono font-bold">•</span><span>${b}</span></li>`).join('');

  const tagsContainer = document.getElementById('modal-project-tags');
  tagsContainer.innerHTML = data.tags.map(t => `<span class="px-2.5 py-1 bg-stone-100 border border-charcoal rounded font-mono text-[11px] text-charcoal">${t}</span>`).join('');

  const repoLink = document.getElementById('modal-project-repo');
  if (repoLink && data.repoUrl) {
    repoLink.href = data.repoUrl;
    if (data.repoUrl.includes('github.com')) {
      repoLink.innerHTML = '<span>View GitHub Repo</span><span class="text-xs">↗</span>';
    } else {
      repoLink.innerHTML = '<span>Inquire on LinkedIn</span><span class="text-xs">↗</span>';
    }
  }

  modal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
}

// 8. CV Modal & Print Functions
function openCvModal() {
  const modal = document.getElementById('cv-modal');
  if (modal) {
    switchCvTab('pdf'); // Langsung tampilkan dokumen PDF asli Krisna
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }
}

function closeCvModal() {
  const modal = document.getElementById('cv-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
}

function switchCvTab(tab) {
  const webView = document.getElementById('cv-web-view');
  const pdfView = document.getElementById('cv-pdf-view');
  const tabWeb = document.getElementById('cv-tab-web');
  const tabPdf = document.getElementById('cv-tab-pdf');

  if (!webView || !pdfView) return;

  if (tab === 'pdf') {
    // Tampilkan PDF langsung
    pdfView.classList.remove('hidden');
    webView.classList.add('hidden');
    if (tabPdf) {
      tabPdf.classList.add('bg-terracotta', 'text-cream', 'border-charcoal', 'shadow-retro-sm');
      tabPdf.classList.remove('bg-white', 'text-charcoal', 'border-transparent');
    }
    if (tabWeb) {
      tabWeb.classList.remove('bg-terracotta', 'text-cream', 'border-charcoal', 'shadow-retro-sm');
      tabWeb.classList.add('bg-white', 'text-charcoal', 'border-transparent');
    }
  } else {
    // Tampilan teks/web
    webView.classList.remove('hidden');
    pdfView.classList.add('hidden');
    if (tabWeb) {
      tabWeb.classList.add('bg-terracotta', 'text-cream', 'border-charcoal', 'shadow-retro-sm');
      tabWeb.classList.remove('bg-white', 'text-charcoal', 'border-transparent');
    }
    if (tabPdf) {
      tabPdf.classList.remove('bg-terracotta', 'text-cream', 'border-charcoal', 'shadow-retro-sm');
      tabPdf.classList.add('bg-white', 'text-charcoal', 'border-transparent');
    }
  }
}

function printCv() {
  // Jika sedang di tab web, cetak web. Jika tidak, buka PDF untuk dicetak
  const pdfIframe = document.querySelector('#cv-pdf-view iframe');
  if (pdfIframe && !document.getElementById('cv-pdf-view').classList.contains('hidden')) {
    try {
      pdfIframe.contentWindow.print();
    } catch (e) {
      window.open('assets/cv/CV - Krisna Bagus Pratama.pdf', '_blank');
    }
  } else {
    window.print();
  }
}

// 9. Certificate Preview Modal
function openCertModal(type) {
  const modal = document.getElementById('cert-modal');
  const issuer = document.getElementById('cert-modal-issuer');
  const title = document.getElementById('cert-modal-title');
  const desc = document.getElementById('cert-modal-desc');
  const icon = document.getElementById('cert-modal-icon');

  if (type === 'bnsp') {
    if (issuer) issuer.innerText = 'Badan Nasional Sertifikasi Profesi (BNSP Indonesia)';
    if (title) title.innerText = 'Junior Programmer — Competency Certificate (2024)';
    if (desc) desc.innerText = 'Resmi diterbitkan berdasarkan Standar Kompetensi Kerja Nasional Indonesia (SKKNI). Menilai kemampuan pemrograman terstruktur, algoritma, database, dan implementasi kode bersih.';
    if (icon) icon.innerText = 'workspace_premium';
  } else {
    if (issuer) issuer.innerText = 'Educational Testing Service (ETS Global)';
    if (title) title.innerText = 'TOEIC Listening & Reading — Official Score: 330';
    if (desc) desc.innerText = 'Tes terstandarisasi internasional untuk mengukur kemampuan komunikasi bahasa Inggris di lingkungan kerja profesional, mencakup audio bisnis dan literasi teknis.';
    if (icon) icon.innerText = 'spellcheck';
  }

  modal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeCertModal() {
  const modal = document.getElementById('cert-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
}

// 10. Global Keyboard Handlers (ESC to close any open modal or menu)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeCvModal();
    closeCertModal();
    closeMobileMenu();
  }
});

// 11. Modal Backdrop Click to Close
['project-modal', 'cv-modal', 'cert-modal'].forEach(modalId => {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
      }
    });
  }
});

// 12. Toast Notification & Copy Text Helper
function copyText(text, message) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(message || 'Tersalin ke clipboard!'))
      .catch(() => fallbackCopyText(text, message));
  } else {
    fallbackCopyText(text, message);
  }
}

function fallbackCopyText(text, message) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(message || 'Tersalin ke clipboard!');
  } catch (err) {
    showToast('Silakan salin: ' + text);
  }
  document.body.removeChild(textArea);
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('retro-toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.innerText = message;
  toast.classList.remove('translate-y-28', 'opacity-0', 'pointer-events-none');
  toast.classList.add('translate-y-0', 'opacity-100', 'pointer-events-auto');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
    toast.classList.add('translate-y-28', 'opacity-0', 'pointer-events-none');
  }, 2800);
}
