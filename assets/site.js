// Page layout and behaviour. Edit content.js for routine updates.
(() => {
  const { profile, collections, skills, experience } = window.portfolio;
  const visible = (items = []) => items.filter(item => !item.hidden);
  const work = visible(collections);
  const skillGroups = visible(skills);
  const roles = visible(experience);
  const subpage = document.body.hasAttribute('data-collection');
  const root = subpage ? '../' : '';
  const home = subpage ? '../index.html' : '';
  const slug = location.pathname.split('/').pop().replace(/\.html$/, '');
  const current = subpage && work.find(item => item.id === slug);
  const path = item => root + 'portfolio/' + item.id + '.html';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
  const number = n => String(n).padStart(2, '0');
  const icons = {
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    diagonal: '<path d="M5 19 19 5M6 5h13v13"/>',
    down: '<path d="M12 3v17m-7-7 7 7 7-7"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    menu: '<path d="M3 8h18M3 16h18"/>',
    close: '<path d="M5 5l14 14M5 19 19 5"/>',
    github: '<path stroke="none" fill="currentColor" d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.19 1.78 1.19 1.04 1.77 2.72 1.26 3.38.96.11-.75.41-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.73 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.12-3.07 0 0 .97-.31 3.19 1.19a11 11 0 0 1 5.81 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.07.74.81 1.19 1.85 1.19 3.11 0 4.46-2.72 5.43-5.31 5.72.42.36.79 1.07.79 2.15v3.19c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>',
    game: '<path d="M8 5h8q4 0 5 6l1 6c.3 2.8-2.4 3.5-4 1l-2-3H8l-2 3c-1.6 2.5-4.3 1.8-4-1l1-6q1-6 5-6Z"/><path d="M6 10h4m-2-2v4m7-1h.1m2.4-2h.1"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.6"/><path d="m21 15-5-5L5 21"/>',
    code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
    chart: '<path d="M4 3v17h17M9 15V9m5 6V4m5 11v-4"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
    expand: '<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 15H3V4h12v1"/>',
  };
  const icon = (id, cls = '') => `<svg class="icon ${cls}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[id] || icons.image}</svg>`;
  const star = `<svg class="star" aria-hidden="true" viewBox="0 0 13 13" fill="currentColor"><path d="M6 0h1v3h1v2h2v1h3v1h-3v1H8v2H7v3H6v-3H5V8H3V7H0V6h3V5h2V3h1Z"/></svg>`;
  const out = 'target="_blank" rel="noopener noreferrer"';
  const sections = [
    { id: 'hero', label: 'Home' },
    work.length && { id: 'projects', label: 'Portfolio' },
    skillGroups.length && { id: 'skills', label: 'Skills' },
    roles.length && { id: 'experience', label: 'Experience' },
  ].filter(Boolean);
  const [first, ...rest] = profile.name.trim().split(/\s+/);
  const brand = `<a class="brand" href="${home}#hero"><img src="${root}assets/art/ghost.svg" width="34" height="34" alt=""><span>${esc(first)}<b>.</b></span></a>`;

  function header() {
    const menu = sections.map(s => {
      const link = `<a data-section="${s.id}" href="${home}#${s.id}">${s.label}</a>`;
      if (s.id !== 'projects') return link;
      return `<div class="dropdown">${link}
        <button id="more" aria-expanded="false" aria-controls="submenu" aria-label="Portfolio pages">${icon('chevron')}</button>
        <div id="submenu" hidden>${work.map(item => `<a href="${path(item)}">${icon(item.icon)}${esc(item.title)}</a>`).join('')}</div>
      </div>`;
    }).join('');
    return `<header class="topbar"><div class="wrap bar">
      ${brand}
      <nav id="navigation" aria-label="Main">${menu}</nav>
      <a class="talk" href="#contact">Let’s talk ${icon('diagonal')}</a>
      <button id="hamburger" aria-expanded="false" aria-controls="navigation" aria-label="Toggle navigation">${icon('menu')}${icon('close')}</button>
    </div></header>`;
  }

  function hero() {
    const target = sections[1]?.id || 'contact';
    return `<section id="hero">
      <div class="scenery" aria-hidden="true"><img src="assets/art/valley.webp" fetchpriority="high" alt=""></div>
      <div class="particles" aria-hidden="true"></div>
      <div class="wrap intro">
        ${profile.status ? `<div class="status"><i></i>${esc(profile.status)}</div>` : ''}
        <h1>${esc(first)}<br><span>${esc(rest.join(' '))}<span class="sparkles">${star}${star}</span></span></h1>
        <p>${esc(profile.intro)}</p>
        <div class="actions">
          ${work.length ? `<a href="#projects" class="btn primary">View portfolio ${icon('down')}</a>` : ''}
          ${profile.socials.GitHub ? `<a href="${esc(profile.socials.GitHub)}" ${out} class="btn">${icon('github')} GitHub</a>` : ''}
        </div>
      </div>
      <div class="wrap edge">
        <a class="scroll" href="#${target}"><span></span>Scroll to explore</a>
        ${profile.soundButton ? '<button id="sound" aria-pressed="false"><span class="levels" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span>Sound off</span></button>' : ''}
      </div>
    </section>`;
  }

  function section(id, title, html) {
    return `<section id="${id}" class="wrap block"><h2 class="reveal">${star}${title}</h2>${html}</section>`;
  }

  function card(item) {
    const cover = item.cover || visible(item.gallery)[0]?.image || visible(item.projects)[0]?.image || 'assets/art/valley.webp';
    return `<a class="card reveal" href="${path(item)}">
      <div class="art"><img loading="lazy" src="${esc(cover)}" alt=""></div>
      <div class="card-body"><div><h3>${esc(item.title)}</h3><p>${esc(item.summary)}</p></div>
      <span class="round">${icon('diagonal')}</span></div>
    </a>`;
  }

  function homepage() {
    const groups = skillGroups.map(g => `<article class="skill reveal">${icon(g.icon)}
      <div><h3>${esc(g.title)}</h3><p>${g.items.map(esc).join(' · ')}</p></div></article>`).join('');
    const jobs = roles.map(job => `<article class="job reveal">
      <div class="date">${esc(job.dates)}</div>
      <div><h3>${esc(job.title)}</h3><span>${esc(job.type)}</span></div>
      <p>${esc(job.description)}</p></article>`).join('');
    return hero()
      + (work.length ? section('projects', 'Portfolio', `<div class="cards">${work.map(card).join('')}</div>`) : '')
      + (groups ? section('skills', 'Skills & tools', `<div class="skills">${groups}</div>`) : '')
      + (jobs ? section('experience', 'Experience', jobs) : '');
  }

  function project(item) {
    return `<article class="project reveal">
      ${item.image ? `<figure><img src="../${esc(item.image)}" alt="${esc(item.alt || item.title)}">
      ${item.caption ? `<figcaption>${esc(item.caption)}</figcaption>` : ''}</figure>` : ''}
      <div class="notes">
        ${item.tag ? `<span class="tag">${esc(item.tag)}</span>` : ''}
        <h3>${esc(item.title)}</h3>
        <div class="tools">${(item.tools || []).map(esc).join(' · ')}</div>
        <p>${esc(item.description)}</p>
        ${item.details?.length ? `<details><summary>Dev notes ${icon('chevron')}</summary>${item.details.map(t => `<p>${esc(t)}</p>`).join('')}</details>` : ''}
        ${item.link ? `<a class="project-link" ${out} href="${esc(item.link)}">${esc(item.linkLabel || 'View project')} ${icon('diagonal')}</a>` : ''}
      </div>
    </article>`;
  }

  const gallery = visible(current?.gallery);
  const categories = [...new Set(gallery.map(item => item.category).filter(Boolean))];
  function galleryBlock() {
    return section('gallery', esc(current.galleryHeading || 'Gallery'), `
      ${categories.length > 1 ? `<div class="filters" role="group" aria-label="Filter images">
        ${['All', ...categories].map((name, i) => `<button aria-pressed="${i === 0}">${esc(name)}</button>`).join('')}</div>` : ''}
      <div id="grid"></div>
      ${current.credits ? `<p class="credits">${esc(current.credits)}</p>` : ''}
      <dialog aria-label="Image viewer">
        <button class="round dismiss" aria-label="Close viewer">${icon('close')}</button>
        <img id="full" alt="">
        <div class="viewer-bar">
          <button class="round prev" aria-label="Previous image">${icon('arrow','reverse')}</button>
          <div aria-live="polite"><strong></strong><a ${out}>Open image ${icon('diagonal')}</a></div>
          <button class="round next" aria-label="Next image">${icon('arrow')}</button>
        </div>
      </dialog>`);
  }

  function collectionPage() {
    if (!current) {
      location.replace('../index.html#projects');
      return '';
    }
    const projects = visible(current.projects);
    const topics = visible(current.topics);
    const next = work[(work.indexOf(current) + 1) % work.length];
    return `<div class="subhead wrap">
        <a class="back" href="../index.html#projects">${icon('arrow', 'reverse')} Back to portfolio</a>
        <h1>${esc(current.title)}${star}</h1>
        <p>${esc(current.intro)}</p>
      </div>
      ${projects.length ? section('projects', esc(current.projectHeading || 'Projects'), projects.map(project).join('')) : ''}
      ${gallery.length ? galleryBlock() : ''}
      ${topics.length ? section('focus', 'What I’m learning', `<div class="topics">${topics.map((topic, i) =>
        `<article class="reveal"><span>${number(i+1)}</span><h3>${esc(topic.title)}</h3><p>${esc(topic.text)}</p></article>`).join('')}</div>`) : ''}
      ${work.length > 1 ? `<a class="more-work wrap" href="${path(next)}"><span>Next in portfolio</span> ${esc(next.title)} ${icon('arrow')}</a>` : ''}`;
  }

  function footer() {
    return `<footer id="contact">
      <div class="wrap">
        <div class="contact reveal">
          <img loading="lazy" src="${root}assets/art/ghost.svg" alt="" width="52" height="52">
          <h2>Let’s talk<span>.</span></h2>
          <p>${esc(profile.contact)}</p>
          <div class="actions">
            <a class="btn primary" href="mailto:${esc(profile.email)}">${icon('mail')} Email me</a>
            <button class="btn" id="copy">${icon('copy')} <span aria-live="polite">Copy email</span></button>
          </div>
          <input aria-label="Email address" type="text" readonly hidden value="${esc(profile.email)}">
          <div class="socials">${Object.entries(profile.socials).filter(([, url]) => url).map(([name, url]) =>
            `<a ${out} href="${esc(url)}">${esc(name)} ${icon('diagonal')}</a>`).join('')}</div>
        </div>
        <div class="base"><span>© ${new Date().getFullYear()} ${esc(profile.name)}</span><a href="#top">Back to top ${icon('down','reverse')}</a></div>
      </div>
    </footer>`;
  }

  document.title = profile.name + ' — ' + (current?.title || 'Portfolio');
  document.getElementById('app').innerHTML = `<div id="top"></div><a class="skip" href="#main">Skip to content</a>
    ${header()}<main id="main">${subpage ? collectionPage() : homepage()}</main>${footer()}`;

  function navigation() {
    const bar = document.querySelector('.topbar');
    const nav = document.querySelector('#navigation');
    const toggle = document.querySelector('#hamburger');
    const more = document.querySelector('#more');
    const submenu = document.querySelector('#submenu');
    const expanded = button => button.getAttribute('aria-expanded') === 'true';
    function setSub(open) {
      if (!more) return;
      more.setAttribute('aria-expanded', open);
      submenu.hidden = !open;
    }
    function setMenu(open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      if (!open) setSub(false);
    }
    toggle.onclick = () => setMenu(!expanded(toggle));
    if (more) more.onclick = () => setSub(!expanded(more));
    document.addEventListener('click', event => {
      if (!event.target.closest('.dropdown')) setSub(false);
      if (!bar.contains(event.target) || event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (more && expanded(more)) { setSub(false); more.focus(); }
      else if (expanded(toggle)) { setMenu(false); toggle.focus(); }
    });
    bar.addEventListener('focusout', e => {
      if (e.relatedTarget && !bar.contains(e.relatedTarget)) setMenu(false);
      else if (e.relatedTarget && !e.relatedTarget.closest('.dropdown')) setSub(false);
    });
    const links = [...nav.querySelectorAll('[data-section]')];
    function track() {
      bar.classList.toggle('solid', scrollY > 30);
      const active = subpage ? 'projects' : sections.filter(s =>
        document.getElementById(s.id).getBoundingClientRect().top <= innerHeight * .35).pop()?.id;
      links.forEach(link => {
        if (link.dataset.section === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    track();
    addEventListener('scroll', track, { passive: true });
    addEventListener('resize', track);
  }

  function imageViewer() {
    const grid = document.querySelector('#grid');
    const dialog = document.querySelector('dialog');
    const filters = [...document.querySelectorAll('.filters button')];
    let items = gallery, index = 0;
    function show(i) {
      index = (i + items.length) % items.length;
      const item = items[index];
      const image = dialog.querySelector('img');
      image.src = '../' + item.image;
      image.alt = item.alt || item.title;
      dialog.querySelector('strong').textContent = (index + 1) + ' / ' + items.length + ' · ' + item.title;
      dialog.querySelector('a').href = image.src;
      dialog.querySelectorAll('.prev, .next').forEach(b => b.disabled = items.length === 1);
      if (!dialog.open) dialog.showModal();
    }
    function filter(n) {
      items = n ? gallery.filter(item => item.category === categories[n - 1]) : gallery;
      filters.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
      grid.innerHTML = items.map(item => `<button class="tile">
        <span><img loading="lazy" src="../${esc(item.image)}" alt="${esc(item.alt || item.title)}"></span>
        <strong>${esc(item.title)} ${icon('expand')}</strong></button>`).join('');
      grid.querySelectorAll('button').forEach((button, i) => button.onclick = () => show(i));
    }
    filters.forEach((b, i) => b.onclick = () => filter(i));
    filter(0);
    dialog.querySelector('.dismiss').onclick = () => dialog.close();
    dialog.querySelector('.prev').onclick = () => show(index - 1);
    dialog.querySelector('.next').onclick = () => show(index + 1);
    dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
    dialog.onkeydown = e => {
      if (e.key === 'ArrowRight') show(index + 1);
      if (e.key === 'ArrowLeft') show(index - 1);
    };
    let start;
    dialog.ontouchstart = e => { start = e.touches[0].clientX; };
    dialog.ontouchend = e => {
      const dx = e.changedTouches[0].clientX - start;
      if (Math.abs(dx) > 60) show(index + (dx < 0 ? 1 : -1));
    };
  }

  const copy = document.getElementById('copy');
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      copy.querySelector('span').textContent = 'Copied!';
      setTimeout(() => copy.querySelector('span').textContent = 'Copy email', 2200);
    } catch {
      const field = document.querySelector('#contact input');
      field.hidden = false;
      field.select();
    }
  };

  navigation();
  if (gallery.length) imageViewer();
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('arrive');
      observer.unobserve(e.target);
    }), {rootMargin:'0px 0px 32px'});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
})();
