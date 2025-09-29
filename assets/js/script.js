
// Mobile menu toggle
const menuButton = document.getElementById('menuButton');
const mainNav = document.getElementById('mainNav');

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Contact form → Google Sheets via Apps Script
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

// Your public Web App URL (Apps Script)
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw7Bm2B5l4Cw7IlIDKlADHnVcSsNUx6_vYAET34LENYI-9tW_wXEo-IWHN28oSH6_ee6w/exec';

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Gather form data as a plain object
    const data = Object.fromEntries(new FormData(contactForm).entries());

    // Simple UX: show sending state
    if (submitBtn) submitBtn.disabled = true;
    formStatus.textContent = 'Sending...';

    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      // Some Apps Script deployments return opaque responses; treat ok/opaque as success
      if (res.ok || res.type === 'opaque') {
        formStatus.textContent = 'Thanks! Your request was saved.';
        contactForm.reset();
      } else {
        formStatus.textContent = 'Submitted, but could not verify the response.';
      }
    } catch (err) {
      formStatus.textContent = 'Network error. Please try again.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      setTimeout(() => { formStatus.textContent = ''; }, 5000);
    }
  });
}






// ===== Reviews modal =====
const reviewsModal = document.getElementById('reviewsModal');
const openReviewsBtn = document.getElementById('openReviews');

function openModal() {
  if (reviewsModal) {
    reviewsModal.classList.add('open');
    reviewsModal.setAttribute('aria-hidden', 'false');
  }
}
function closeModal() {
  if (reviewsModal) {
    reviewsModal.classList.remove('open');
    reviewsModal.setAttribute('aria-hidden', 'true');
  }
}

openReviewsBtn?.addEventListener('click', openModal);
reviewsModal?.addEventListener('click', (e) => {
  const target = e.target;
  if (target.matches('[data-close="modal"]') || target.classList.contains('modal-backdrop')) {
    closeModal();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});







// ===== Instagram embed loader (only if a blockquote exists) =====
(function(){
  var ig = document.querySelector('.instagram-media');
  if (!ig) return;

  // If embed script isn't present, load it
  if (!window.instgrm) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.instagram.com/embed.js';
    s.onload = function(){ if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process(); };
    document.body.appendChild(s);
  } else if (window.instgrm && window.instgrm.Embeds) {
    window.instgrm.Embeds.process();
  }
})();






// ===== Projects slider + details =====
(function(){
  // 1) Your projects data (edit this!)
  // - images: first item is the main image for the card
  // - short: brief description for the slider card
  // - long: detailed text for the modal
  // - scope/materials: arrays shown in modal lists
  const projectsData = [
    {
      title: "Bathroom Refresh",
      images: [
        "https://images.unsplash.com/photo-1584624276572-3dd0fde2e5f8?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1584624276571-888f1b4c3fd9?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1598300053655-c3cff51e1f86?q=80&w=1200&auto=format&fit=crop"
      ],
      short: "Tile repair, vanity, and new fixtures.",
      long: "We repaired damaged substrate, set new porcelain tile with waterproof underlayment, installed a modern vanity and fixtures, and sealed all wet areas.",
      scope: ["Tile demo & install", "Vanity + faucet install", "Grout & seal", "Trim & paint touch-ups"],
      materials: ["Porcelain tile 12x24", "Polymer-modified thinset", "Mapei grout (Pearl Gray)", "Silicone sealant"]
    },
    {
      title: "Deck Repair",
      images: [
        "https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1505691723518-36a1a1f5a0d2?q=80&w=1200&auto=format&fit=crop"
      ],
      short: "Board replacement and protective staining.",
      long: "We replaced warped decking, reinforced joists at ledger, and applied a penetrating oil-based stain for weather resistance.",
      scope: ["Board replacement", "Hardware & joist reinforcement", "Power wash", "Stain application"],
      materials: ["Cedar boards", "Simpson joist hangers", "Exterior screws", "Penetrating deck stain"]
    },
    {
      title: "Office Paint & Flooring",
      images: [
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop"
      ],
      short: "Weekend refresh to avoid downtime.",
      long: "We prepped surfaces, sprayed walls/ceilings after hours, and installed commercial LVP with new transitions and base for a clean, durable finish.",
      scope: ["Mask & prep", "Ceiling/wall paint", "LVP flooring install", "Transitions & base"],
      materials: ["Acrylic interior paint (eggshell)", "Commercial LVP planks", "Reducer transitions", "Cove base"]
    }
  ];

  // 2) Render slider
  const slidesEl = document.getElementById('projectSlides');
  const dotsEl = document.getElementById('projectDots');
  if (!slidesEl || !dotsEl) return;

  slidesEl.innerHTML = projectsData.map((p, i) => `
    <div class="slide" data-index="${i}">
      <article class="project-card">
        <img src="${p.images[0]}" alt="${p.title}">
        <div class="pc-body">
          <h4>${p.title}</h4>
          <p>${p.short}</p>
          <div class="row">
            <button class="btn" data-action="details" data-index="${i}">Details</button>
          </div>
        </div>
      </article>
    </div>
  `).join("");

  dotsEl.innerHTML = projectsData.map((_, i) =>
    `<button class="proj-dot" data-dot="${i}" aria-label="Go to slide ${i+1}"></button>`
  ).join("");

  const slides = Array.from(slidesEl.children);
  const dots = Array.from(dotsEl.querySelectorAll('.proj-dot'));
  let current = 0;

  function updateSlider(){
    slidesEl.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  // Nav buttons
  const prevBtn = document.querySelector('.projects-slider .prev');
  const nextBtn = document.querySelector('.projects-slider .next');
  prevBtn?.addEventListener('click', () => { current = (current - 1 + slides.length) % slides.length; updateSlider(); });
  nextBtn?.addEventListener('click', () => { current = (current + 1) % slides.length; updateSlider(); });

  // Dots
  dotsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.proj-dot');
    if (!btn) return;
    current = Number(btn.getAttribute('data-dot')) || 0;
    updateSlider();
  });

  updateSlider();

  // 3) Modal (details)
  const modal = document.getElementById('projectModal');
  const galleryMain = document.getElementById('galleryMain');
  const thumbsEl = document.getElementById('galleryThumbs');
  const titleEl = document.getElementById('projectModalTitle');
  const longEl = document.getElementById('projectLong');
  const scopeEl = document.getElementById('projectScope');
  const materialsEl = document.getElementById('projectMaterials');
  let galIndex = 0;
  let currentProj = null;

  function openProject(i){
    currentProj = projectsData[i];
    galIndex = 0;

    titleEl.textContent = currentProj.title;
    galleryMain.src = currentProj.images[galIndex];
    galleryMain.alt = currentProj.title;
    longEl.textContent = currentProj.long;

    scopeEl.innerHTML = currentProj.scope.map(x => `<li>${x}</li>`).join("");
    materialsEl.innerHTML = currentProj.materials.map(x => `<li>${x}</li>`).join("");

    thumbsEl.innerHTML = currentProj.images.map((src, idx) =>
      `<button data-t="${idx}" class="${idx===0 ? 'active' : ''}"><img src="${src}" alt="Thumb ${idx+1}"></button>`
    ).join("");

    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('noscroll'); // reuse from previous modal CSS
  }

  function closeProject(){
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('noscroll');
  }

  // open on Details
  slidesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="details"]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-index')) || 0;
    openProject(idx);
  });

  // gallery controls
  document.querySelector('.gal-prev')?.addEventListener('click', () => {
    if (!currentProj) return;
    galIndex = (galIndex - 1 + currentProj.images.length) % currentProj.images.length;
    galleryMain.src = currentProj.images[galIndex];
    updateThumbActive();
  });
  document.querySelector('.gal-next')?.addEventListener('click', () => {
    if (!currentProj) return;
    galIndex = (galIndex + 1) % currentProj.images.length;
    galleryMain.src = currentProj.images[galIndex];
    updateThumbActive();
  });

  // thumbs
  thumbsEl.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-t]');
    if (!b || !currentProj) return;
    galIndex = Number(b.getAttribute('data-t')) || 0;
    galleryMain.src = currentProj.images[galIndex];
    updateThumbActive();
  });

  function updateThumbActive(){
    Array.from(thumbsEl.children).forEach((btn, i) => {
      btn.classList.toggle('active', i === galIndex);
    });
  }

  // close modal
  modal.addEventListener('click', (e) => {
    const t = e.target;
    if (t.hasAttribute('data-close') || t.classList.contains('modal-backdrop')) {
      closeProject();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProject();
  });
})();
