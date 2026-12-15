// Edita esta lista para añadir tus proyectos. La miniatura se obtiene del ID de YouTube.
const projects = [
  { title: 'Nos vamos de puente', category: 'Vlog', videoUrl: 'https://youtu.be/tqIp7aSKMhA?si=wYKyKdFcrA_RTLMP' },
  { title: 'Cumplí el sueño de mi madre...', category: 'Vlog', videoUrl: 'https://youtu.be/hzauafxzwnw?si=GXKxYDnAv6lwiqAE' },
  { title: 'Me han baneado de youtube por esto...', category: 'Otros', videoUrl: 'https://youtu.be/QYzhb2Hsk4M?si=oiJvHb0Nj2r2ZEBT' },
  { title: 'La mejor configuración de fortnite para nintendo switch', category: 'Gameplay', videoUrl: 'https://youtu.be/9ErPH0cJTns?si=kCK_-Ob8hTO32bdf' },
  { title: "Intenté pasarme Five Nights at Freddy's Sin Morir y esto fue lo que pasó...", category: 'Gameplay', videoUrl: 'https://youtu.be/cLS5kKeG1Us?si=J4wGLU_vilNsu-VF' }
];

const grid = document.querySelector('#notes-grid');
const modal = document.querySelector('#video-modal');
const modalContent = modal.querySelector('.modal-content');

function youtubeEmbed(url) {
  try {
    const parsed = new URL(url);
    let id = parsed.hostname.includes('youtu.be') ? parsed.pathname.slice(1) : parsed.searchParams.get('v');
    if (!id && parsed.pathname.includes('/embed/')) id = parsed.pathname.split('/embed/')[1].split('/')[0];
    return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0` : null;
  } catch { return null; }
}

function youtubeId(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) return parsed.pathname.slice(1);
    if (parsed.pathname.includes('/shorts/')) return parsed.pathname.split('/shorts/')[1].split('/')[0];
    if (parsed.pathname.includes('/embed/')) return parsed.pathname.split('/embed/')[1].split('/')[0];
    return parsed.searchParams.get('v');
  } catch { return null; }
}

function openProject(project) {
  const embed = youtubeEmbed(project.videoUrl || '');
  modalContent.replaceChildren();
  if (embed) {
    const frame = document.createElement('iframe');
    frame.src = embed; frame.title = project.title; frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; frame.allowFullscreen = true;
    modalContent.append(frame);
  } else if (project.videoUrl) {
    const video = document.createElement('video');
    video.src = project.videoUrl; video.controls = true; video.autoplay = true; video.playsInline = true; video.style.cssText = 'width:100%;height:100%;object-fit:contain';
    modalContent.append(video);
  } else {
    const info = document.createElement('div'); info.className = 'modal-placeholder';
    info.innerHTML = `<span>▶</span><h3>${project.title}</h3><p>No se pudo cargar el vídeo.</p>`;
    modalContent.append(info);
  }
  modal.showModal();
}

function render(filter = 'Todos') {
  grid.replaceChildren();
  projects.filter(p => filter === 'Todos' || p.category === filter).forEach((project, index) => {
    const card = document.createElement('button'); card.className = 'work-note'; card.type = 'button'; card.style.animationDelay = `${index * 70}ms`;
    card.setAttribute('aria-label', `Ver proyecto: ${project.title}`);
    const videoId = youtubeId(project.videoUrl);
    card.innerHTML = `<div class="thumb"><img class="youtube-thumb" src="https://i.ytimg.com/vi/${encodeURIComponent(videoId || '')}/maxresdefault.jpg" alt="Miniatura de ${project.title}" loading="lazy"><span class="thumb-fallback" aria-hidden="true">MINIATURA NO DISPONIBLE</span><span class="thumb-play">▶</span></div><div class="note-meta"><span class="category">${project.category}</span></div><h3>${project.title}</h3>`;
    const image = card.querySelector('.youtube-thumb');
    image.addEventListener('error', () => {
      if (!image.dataset.fallback) { image.dataset.fallback = 'true'; image.src = `https://i.ytimg.com/vi/${encodeURIComponent(videoId || '')}/hqdefault.jpg`; }
      else { image.hidden = true; card.querySelector('.thumb-fallback').style.display = 'grid'; }
    });
    card.addEventListener('click', () => openProject(project)); grid.append(card);
  });
}

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active'); button.classList.add('active'); render(button.dataset.filter);
}));
document.querySelector('.modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
modal.addEventListener('close', () => { modalContent.querySelector('iframe')?.removeAttribute('src'); modalContent.replaceChildren(); });
const emailModal = document.querySelector('#email-modal');
document.querySelectorAll('.email-choice').forEach(button => button.addEventListener('click', () => emailModal.showModal()));
const recipient = 'elviirexcontacto@gmail.com';
const subject = encodeURIComponent('Quiero trabajar contigo');
document.querySelector('[data-mail-platform="gmail"]').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}`;
document.querySelector('[data-mail-platform="outlook"]').href = `https://outlook.live.com/mail/0/deeplink/compose?to=${recipient}&subject=${subject}`;
document.querySelector('[data-mail-platform="default"]').href = `mailto:${recipient}?subject=${subject}`;
document.querySelectorAll('.email-options a').forEach(link => link.addEventListener('click', () => emailModal.close()));
emailModal.querySelector('.modal-close').addEventListener('click', () => emailModal.close());
emailModal.addEventListener('click', event => { if (event.target === emailModal) emailModal.close(); });
render();
