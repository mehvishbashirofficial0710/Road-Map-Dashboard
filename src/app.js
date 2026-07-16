async function loadResources(){
  const res = await fetch('data/resources.json');
  return res.json();
}

const accentClasses = ['rgb-red', 'rgb-green', 'rgb-blue'];

function randomAccent(){
  return accentClasses[Math.floor(Math.random() * accentClasses.length)];
}

function createCard(item){
  const el = document.createElement('div');
  el.className = 'card';
  const hasLink = Boolean(item.url && item.url.trim());
  const linkTarget = hasLink ? `href="${item.url}" target="_blank" rel="noopener"` : '';
  const accent = randomAccent();

  el.innerHTML = `
    <div class="card-header">
      <h3 class="${accent}">${item.title}</h3>
      <span class="card-type ${accent}">${item.type}</span>
    </div>
    <div class="card-subtitle">${item.topics.join(' • ')}</div>
    ${hasLink ? `<div class="card-actions"><a class="${accent}" ${linkTarget}>Open</a></div>` : ''}
  `;
  return el;
}

function createSection(title, items){
  const section = document.createElement('section');
  section.className = 'section';
  const accent = randomAccent();
  section.innerHTML = `<h2 class="${accent}">${title}</h2>`;
  const column = document.createElement('div');
  column.className = 'section-items';

  items.forEach(item => column.appendChild(createCard(item)));
  section.appendChild(column);
  return section;
}

async function init(){
  const data = await loadResources();
  const list = document.getElementById('list');
  const search = document.getElementById('search');
  const sectionOrder = ['System Design', 'CS Fundamentals', 'DSA', 'Public Profiles'];

  function render(filter = ''){
    const q = filter.toLowerCase();
    list.innerHTML = '';

    sectionOrder.forEach(sectionName => {
      const sectionItems = data.filter(item => {
        const matchesSection = item.section === sectionName;
        const target = `${item.section} ${item.title} ${item.topics.join(' ')} ${item.description || ''}`.toLowerCase();
        return matchesSection && target.includes(q);
      });
      list.appendChild(createSection(sectionName, sectionItems));
    });
  }

  render();
  search.addEventListener('input', e => render(e.target.value));
}

window.addEventListener('DOMContentLoaded', init);
