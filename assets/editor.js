// Local form editor. Only the downloaded content file changes.
(() => {
  const data = window.portfolio;
  const message = document.querySelector('#message');
  let dirty = false;
  const changed = () => {
    dirty = true;
    message.textContent = 'Unsaved changes';
  };

  function element(parent, type, text, cls) {
    const el = document.createElement(type);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    parent.append(el);
    return el;
  }

  function panel(title, help) {
    const details = element(document.getElementById('forms'), 'details');
    element(details, 'summary', title);
    const section = element(details, 'section');
    if (help) element(section, 'p', help);
    return section;
  }

  // Each field lists a key, a label and, optionally, a display format.
  function fields(parent, item, schema) {
    for (const [key, title, format] of schema) {
      const label = element(parent, 'label', title);
      const input = element(label, ['lines', 'long'].includes(format) ? 'textarea' : 'input');
      if (format === 'check') {
        input.type = 'checkbox';
        input.checked = Boolean(item[key]);
        label.prepend(input);
      } else {
        input.value = Array.isArray(item[key]) ? item[key].join(format === 'lines' ? '\n' : ', ') : (item[key] || '');
        input.rows = 4;
      }
      input.oninput = () => {
        if (format === 'check') item[key] = input.checked;
        else if (format === 'lines' || format === 'list') {
          item[key] = input.value.split(format === 'lines' ? '\n' : ',').map(s => s.trim()).filter(Boolean);
        } else item[key] = input.value;
        changed();
      };
    }
  }

  function list(title, help, items, label, schema, template) {
    const section = panel(title, help);
    const container = element(section, 'div');
    function render() {
      container.replaceChildren();
      items.forEach((item, i) => {
        const card = element(container, 'article');
        element(card, 'h2', label + ' ' + (i + 1));
        fields(card, item, [...schema, ['hidden', 'Hide on site', 'check']]);
        const controls = element(card, 'div', '', 'controls');
        function move(to) {
          items.splice(i, 1);
          items.splice(to, 0, item);
          changed();
          render();
          container.children[to].scrollIntoView({block:'nearest'});
        }
        if (i) element(controls, 'button', '↑ Move up').onclick = () => move(i - 1);
        if (i < items.length - 1) element(controls, 'button', '↓ Move down').onclick = () => move(i + 1);
        element(controls, 'button', 'Remove', 'remove').onclick = () => {
          if (!confirm('Remove ' + (item.title || label) + ' from this list?')) return;
          items.splice(i, 1);
          changed();
          render();
        };
      });
    }
    element(section, 'button', '+ Add ' + label.toLowerCase(), 'insert').onclick = () => {
      items.push({...template});
      changed();
      render();
      container.lastElementChild.querySelector('input').focus();
    };
    render();
  }

  const profile = panel('Profile & links');
  fields(profile, data.profile, [
    ['name', 'Full name'], ['status', 'Availability (leave blank to hide)'], ['intro','Introduction','long'],
    ['contact', 'Contact message','long'], ['email','Email'], ['soundButton','Show sound switch','check']
  ]);
  fields(profile, data.profile.socials, Object.keys(data.profile.socials).map(key => [key, key + ' URL (leave blank to hide)']));

  for (const page of data.collections) {
    const settings = panel(page.title + ' · Page', 'Leave the cover blank to use the first visible image, or enter a path from the main folder. Changing the title keeps the page link intact.');
    fields(settings, page, [
      ['title', 'Title'], ['cover', 'Cover image'], ['summary', 'Description on homepage','long'],
      ['intro', 'Introduction','long'], ['hidden','Hide entire page','check']
    ]);
    if (page.gallery) {
      fields(settings, page, [['credits', 'Image credits','long']]);
      list(page.title + ' · Gallery', 'Copy each file into media/' + page.id + '/ first. Enter its full relative path below, including the extension. Matching category names share a filter.',
        page.gallery, 'Image', [
          ['title','Title'],['image','Image path'],['category','Category'],['alt','Description for screen readers']
        ], {image:'media/' + page.id + '/'});
    }
    if (page.projects) {
      list(page.title + ' · Projects', 'Copy screenshots into media/' + page.id + '/ first. For example, enter media/' + page.id + '/level.webp as the path. Optional fields can stay blank.',
        page.projects, 'Project', [
          ['title','Project title'],['tag','Status'],['description','Description','long'],['tools','Tools, separated by commas','list'],
          ['image','Image path (optional)'],['alt','Image description'],['caption','Image caption'],
          ['details','Development notes (one paragraph per line)','lines'],['link','Demo or project URL (optional)'],['linkLabel','Link text']
        ], {});
    }
    if (page.topics) list(page.title + ' · Learning', '', page.topics, 'Topic', [['title','Title'],['text','Description','long']], {});
  }

  list('Skills & tools', '', data.skills, 'Skill group', [['title','Title'],['items','Skills, separated by commas','list']], {items:[],icon:'code'});
  list('Experience', '', data.experience, 'Role', [['title','Role'],['type','Company or project type'],['dates','Dates'],['description','Description','long']], {});

  function validPath(path) {
    return path && !path.endsWith('/') && !/^(\/|[a-z]+:)|[?#]|\.\.\//i.test(path);
  }
  document.getElementById('save').onclick = () => {
    const problems = [];
    if (!data.profile.name.trim()) problems.push('Enter your name.');
    for (const [name, url] of Object.entries(data.profile.socials)) {
      if (url && !/^https?:\/\//i.test(url)) problems.push('Check the ' + name + ' URL.');
    }
    for (const page of data.collections) {
      if (page.hidden) continue;
      if (page.cover && !validPath(page.cover)) problems.push('Check the cover path for ' + page.title + '.');
      for (const item of [...(page.gallery || []), ...(page.projects || [])]) {
        if (item.hidden) continue;
        if (!item.title?.trim()) problems.push('Add a title in ' + page.title + '.');
        if ((item.image || page.gallery?.includes(item)) && !validPath(item.image)) problems.push('Check the image path for ' + item.title + '.');
        if (item.link && !/^https?:\/\//i.test(item.link)) problems.push('Use a full URL for ' + item.title + '.');
      }
    }
    if (problems.length) { message.textContent = problems[0]; return; }
    const text = '// Open edit.html to edit this content with a form.\nwindow.portfolio = ' + JSON.stringify(data, null, 2) + ';\n';
    const link = element(document.body, 'a');
    link.download = 'content.js';
    link.href = URL.createObjectURL(new Blob([text], {type:'text/javascript'}));
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    dirty = false;
    message.textContent = 'Replace the old content.js with the download.';
  };
  window.addEventListener('beforeunload', event => {
    if (dirty) { event.preventDefault(); event.returnValue = true; }
  });
})();
