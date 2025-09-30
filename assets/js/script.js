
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







// Raw share links from Google Drive
const rawLinks = [
  "https://drive.google.com/file/d/1kuc3XVPdYM4HBfp1wlSXtdOixckAD-6l/view?usp=sharing",
  "https://drive.google.com/file/d/1Bl_hzrODTg921Mrt6Dk4H4o7f2djkeGD/view?usp=sharing",
  "https://drive.google.com/file/d/12dUcla_q4OX5BL1zA305NcAnUct-93M6/view?usp=sharing"
];




function toDriveViewURL(url) {
  try {
    // /file/d/FILE_ID/...
    const d = url.match(/\/file\/d\/([^/]+)/);
    if (d && d[1]) return `https://drive.google.com/uc?export=view&id=${d[1]}`;

    // ...open?id=FILE_ID
    const u = new URL(url);
    const id = u.searchParams.get('id');
    if (id) return `https://drive.google.com/uc?export=view&id=${id}`;

    // already direct or non-Drive
    return url;
  } catch { return url; }
}

// Fallback thumbnail URL (usually works even when view blocks)
function toDriveThumbURL(fromUrl, size = 1600) {
  // Try to extract ID from the given url (view or thumb)
  const idMatch = fromUrl.match(/[?&]id=([^&]+)/) || fromUrl.match(/\/d\/([^/]+)/);
  const id = idMatch ? idMatch[1] : null;
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w${size}` : fromUrl;
}

// Convert an array of raw links
function convertDriveLinks(links) {
  return links.map(toDriveViewURL);
}


const projectImages = convertDriveLinks(rawLinks);
console.log('Converted images:', projectImages);




// ===== Projects slider + details =====
(function(){
  // Data source: edit/extend this array to add real projects
  const projectsData = [
    {
      title: "Kitchen Refresh",
       images: convertDriveLinks([
      "https://drive.google.com/file/d/1kuc3XVPdYM4HBfp1wlSXtdOixckAD-6l/view?usp=sharing",
      "https://drive.google.com/file/d/1Bl_hzrODTg921Mrt6Dk4H4o7f2djkeGD/view?usp=sharing",
      "https://drive.google.com/file/d/12dUcla_q4OX5BL1zA305NcAnUct-93M6/view?usp=sharing"
      ]),
      short: "Tile repair, vanity, and new fixtures.",
      long: "We repaired damaged substrate, set new porcelain tile with waterproof underlayment, installed a modern vanity and fixtures, and sealed all wet areas.",
      scope: ["Tile demo & install", "Vanity + faucet install", "Grout & seal", "Trim & paint touch-ups"],
      materials: ["Porcelain tile 12x24", "Polymer-modified thinset", "Mapei grout (Pearl Gray)", "Silicone sealant"]
    },
    {
      title: "Deck Repair",
      images: [
      "https://drive.google.com/file/d/1WO1MEp3v3EpzZiEA3uHxgZCF3uGmyrss/view?usp=sharing",
      "https://drive.google.com/file/d/1JMZphYUEu3I0oRMRzy4XcXodtrFlk0bM/view?usp=sharing",   
      "https://drive.google.com/file/d/1qGhSW1I29TNlYHV4TXCW3lKBAvhK-unh/view?usp=sharing",
      "https://drive.google.com/file/d/1oVvCfeMQWGJIYx7trtAkXwXtxbobuWc4/view?usp=sharing",
      "https://drive.google.com/file/d/1Y8-WcaAoJrGuJZvtrs8ie9jyVUz_jAet/view?usp=sharing",
      "https://drive.google.com/file/d/1IURtLSbAPEBkmoeYELUdlJbdjOaaNLzM/view?usp=sharing",
      "https://drive.google.com/file/d/1sgkzuiwMU1K6y-F4WrKftozFXeA7V99Z/view?usp=sharing"

      ],
      short: "Board replacement and protective staining.",
      long: "We replaced warped decking, reinforced joists at ledger, and applied a penetrating oil-based stain.",
      scope: ["Board replacement", "Joist reinforcement", "Power wash", "Stain application"],
      materials: ["Cedar boards", "Exterior screws", "Oil-based deck stain"]
    },
    {
      title: "Office Paint & Flooring",
      images: [
        "https://drive.google.com/file/d/1FqggCLayaXFZyRnzRTWy2MRWEtS9jKrH/view?usp=sharing",
        "https://drive.google.com/file/d/1Iv2tUhN284h9EGA-htvzMza9THTV3rbR/view?usp=sharing",
        "https://drive.google.com/file/d/1TcTyvOEfcnIDbP3jzmbqV-DeWwQUa-HF/view?usp=sharing",
        "https://drive.google.com/file/d/1-7cBU3CVT8orUlr1oHHw299Zw4Pb1jli/view?usp=sharing",
        "https://drive.google.com/file/d/1UvHWHfifgtYVk2JGwNm8_dMiPVi7156n/view?usp=sharing",
        "https://drive.google.com/file/d/16NsnfJXlJPBEtYhsUnikqOR9sZTuTp9Q/view?usp=sharing"
      ],
      short: "Weekend refresh to avoid downtime.",
      long: "We prepped surfaces, sprayed walls/ceilings after hours, and installed commercial LVP with new transitions.",
      scope: ["Mask & prep", "Ceiling/wall paint", "LVP install", "Transitions & base"],
      materials: ["Acrylic interior paint", "Commercial LVP", "Reducer transitions", "Cove base"]
    },
    {
      title: "Office Paint & Flooring",
      images: [
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop"
      ],
      short: "Weekend refresh to avoid downtime.",
      long: "We prepped surfaces, sprayed walls/ceilings after hours, and installed commercial LVP with new transitions.",
      scope: ["Mask & prep", "Ceiling/wall paint", "LVP install", "Transitions & base"],
      materials: ["Acrylic interior paint", "Commercial LVP", "Reducer transitions", "Cove base"]
    }
  ];

    // <img src="${p.images[0]}" alt="${p.title}"></img>
      // <img src="${toDriveThumbURL(p.images[0])}" alt="${p.title}"></img> 

  // Containers
  const slidesEl = document.getElementById('projectSlides');
  const dotsEl   = document.getElementById('projectDots');
  if (!slidesEl || !dotsEl) { console.warn('[Projects] Missing containers'); return; }

  // Render slides
  slidesEl.innerHTML = projectsData.map((p, i) => `
    <div class="slide" data-index="${i}">
      <article class="project-card">
      
        <img
          src="${toDriveViewURL(p.images[0])}"
          alt="${p.title}"
          onerror="this.onerror=null; this.src='${toDriveThumbURL(p.images[0])}'"
        />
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


  // Silder functionality

  // Render dots
  // dotsEl.innerHTML = projectsData.map((_, i) =>
  //   `<button class="proj-dot" data-dot="${i}" aria-label="Go to slide ${i+1}"></button>`
  // ).join("");


  //   const slides = Array.from(slidesEl.children);
  //   let current = 0;

  //   function updateSlider() {
  //     slidesEl.style.transform = `translateX(-${current * (100 / 4)}%)`;
  //   }

 
  //   const prevBtn = document.querySelector('.projects-slider .prev');
  //   const nextBtn = document.querySelector('.projects-slider .next');

  //   prevBtn?.addEventListener('click', () => {
  //     if (current > 0) {
  //       current--;
  //       updateSlider();
  //     }
  //   });

  //   nextBtn?.addEventListener('click', () => {
  //     if (current < slides.length - 5) {
  //       current++;
  //       updateSlider();
  //     }
  //   });

  //   updateSlider();



const slides = Array.from(slidesEl.children);
const prevBtn = document.querySelector('.projects-slider .prev');
const nextBtn = document.querySelector('.projects-slider .next');

let current = 0;

function getVisibleCount(){
  return window.innerWidth <= 800 ? 1 : 5;   // 1 on mobile, 5 on desktop
}
let visible = getVisibleCount();

function updateSlider(){
  slidesEl.style.transform = `translateX(-${current * (100 / visible)}%)`;
}

function clampCurrent(){
  const maxStart = Math.max(0, slides.length - visible);
  if (current > maxStart) current = maxStart;
  if (current < 0) current = 0;
}

prevBtn?.addEventListener('click', () => {
  if (current > 0){
    current--;
    updateSlider();
  }
});

nextBtn?.addEventListener('click', () => {
  if (current < slides.length - visible){
    current++;
    updateSlider();
  }
});

window.addEventListener('resize', () => {
  const v = getVisibleCount();
  if (v !== visible){
    visible = v;
    clampCurrent();
    updateSlider();
  }
});

updateSlider();
















  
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

  // ===== Details modal
  const modal        = document.getElementById('projectModal');
  const galleryMain  = document.getElementById('galleryMain');
  const thumbsEl     = document.getElementById('galleryThumbs');
  const titleEl      = document.getElementById('projectModalTitle');
  const longEl       = document.getElementById('projectLong');
  const scopeEl      = document.getElementById('projectScope');
  const materialsEl  = document.getElementById('projectMaterials');
  let galIndex = 0;
  let currentProj = null;

  function openProject(i){
    currentProj = projectsData[i];
    galIndex = 0;

    titleEl.textContent = currentProj.title;
  
    galleryMain.src = toDriveThumbURL(currentProj.images[galIndex]);
    galleryMain.alt = currentProj.title;  
    longEl.textContent = currentProj.long;
    scopeEl.innerHTML = currentProj.scope.map(x => `<li>${x}</li>`).join("");
    materialsEl.innerHTML = currentProj.materials.map(x => `<li>${x}</li>`).join("");



    thumbsEl.innerHTML = currentProj.images.map((src, idx) =>
      `<button data-t="${idx}" class="${idx===0 ? 'active' : ''}">
        <img src="${toDriveThumbURL(src)}" alt="Thumb ${idx+1}">
      </button>`
    ).join("");
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('noscroll');
  }
  function closeProject(){
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('noscroll');
  }
  function updateThumbActive(){
    Array.from(thumbsEl.children).forEach((btn, i) => btn.classList.toggle('active', i === galIndex));
  }

  // Open Details buttons
  slidesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="details"]');
    if (!btn) return;
    openProject(Number(btn.getAttribute('data-index')) || 0);
  });


  document.querySelector('.gal-prev')?.addEventListener('click', () => {
  if (!currentProj) return;
  galIndex = (galIndex - 1 + currentProj.images.length) % currentProj.images.length;
  galleryMain.src = toDriveThumbURL(currentProj.images[galIndex]);  // ✅ fixed
  updateThumbActive();
  });
  document.querySelector('.gal-next')?.addEventListener('click', () => {
  if (!currentProj) return;
  galIndex = (galIndex + 1) % currentProj.images.length;
  galleryMain.src = toDriveThumbURL(currentProj.images[galIndex]);  // ✅ fixed
  updateThumbActive();
  });


  // Thumbs click
  thumbsEl.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-t]');
    if (!b || !currentProj) return;
    galIndex = Number(b.getAttribute('data-t')) || 0;
    galleryMain.src = currentProj.images[galIndex];
    updateThumbActive();
  });

  // Close
  modal.addEventListener('click', (e) => {
    const t = e.target;
    if (t.hasAttribute('data-close') || t.classList.contains('modal-backdrop')) closeProject();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeProject(); });
})();
