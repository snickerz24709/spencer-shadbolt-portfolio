import GLightbox from 'glightbox';
import { categories } from '../data/portfolio.js';

// ─── Card builders ────────────────────────────────────────────────────────────

function getYtThumb(id) {
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
}

function buildVideoCard(item) {
  const thumb = item.cover || getYtThumb(item.youtubeId);
  return `
    <a class="work-card"
       data-type="video"
       data-glightbox="type: video"
       href="https://www.youtube.com/watch?v=${item.youtubeId}"
       aria-label="Play ${item.title}">
      <img class="work-card-img" src="${thumb}" alt="${item.title}" loading="lazy"
           onerror="if(!this.dataset.retried){this.dataset.retried='1';this.src=this.src.replace('maxresdefault','hqdefault');}else{this.style.display='none';this.nextElementSibling.style.display='flex';}" />
      <div class="work-card-placeholder" style="display:none;">
        <div class="work-card-placeholder-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        </div>
      </div>
      <div class="work-card-overlay">
        <div class="work-card-info">
          <div class="work-card-title">${item.title}</div>
        </div>
      </div>
      <div class="work-card-play">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5 3 19 12 5 21 5 3"/>
        </svg>
      </div>
    </a>`;
}

function buildPhotoCard(item) {
  return `
    <a class="work-card"
       data-type="photo"
       data-gallery="gallery-${item.id}"
       data-glightbox="type: image"
       href="${item.cover}"
       aria-label="View ${item.title}">
      <img class="work-card-img" src="${item.cover}" alt="${item.title}" loading="lazy"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
      <div class="work-card-placeholder" style="display:none;">
        <div class="work-card-placeholder-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
        </div>
      </div>
      <div class="work-card-overlay">
        <div class="work-card-info">
          <div class="work-card-title">${item.title}</div>
        </div>
      </div>
    </a>`;
}

// Extra lightbox slides for photo galleries (not shown in grid)
function buildHiddenPhotoSlides(item) {
  return item.images.slice(1).map(src => `
    <a class="visually-hidden"
       data-gallery="gallery-${item.id}"
       data-glightbox="type: image"
       href="${src}"
       aria-hidden="true"
       tabindex="-1"></a>`).join('');
}

// ─── Section banner ───────────────────────────────────────────────────────────

function buildBanner(cat) {
  return `
    <div class="section-banner">
      <video class="section-banner-video" autoplay muted loop playsinline
             onerror="this.style.display='none'">
        <source src="${cat.bannerVideo}" type="video/mp4" />
      </video>
      <div class="section-banner-overlay">
        <h3 class="section-banner-title">${cat.title}</h3>
        <p class="section-banner-desc">${cat.description}</p>
      </div>
    </div>`;
}

// ─── Full section ─────────────────────────────────────────────────────────────

function buildSection(cat) {
  const projectCards = cat.projects.map(p =>
    p.type === 'video' ? buildVideoCard(p) : buildPhotoCard(p)
  ).join('');

  const hiddenSlides = cat.projects
    .filter(p => p.type === 'photo')
    .map(buildHiddenPhotoSlides)
    .join('');

  const emptyState = cat.projects.length === 0
    ? `<p class="section-empty">Projects coming soon.</p>`
    : '';

  return `
    <section class="category-section" id="cat-${cat.id}" aria-label="${cat.title}">
      ${buildBanner(cat)}
      <div class="work-grid" role="list">
        ${projectCards}
        ${hiddenSlides}
      </div>
      ${emptyState}
    </section>`;
}

// ─── Init ─────────────────────────────────────────────────────────────────────

export function initGallery() {
  const container = document.getElementById('work-sections');
  if (!container) return;

  container.innerHTML = categories.map(buildSection).join('');

  // GLightbox — picks up all [data-glightbox] elements
  GLightbox({
    selector: '[data-glightbox]',
    touchNavigation: true,
    loop: true,
    autoplayVideos: true,
    plyr: {
      config: {
        ratio: '16:9',
        youtube: { noCookie: true, rel: 0, showinfo: 0 },
      },
    },
  });
}
