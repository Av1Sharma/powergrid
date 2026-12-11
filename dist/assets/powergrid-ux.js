// Small, independent enhancements around the cartographic explorer.
// The existing map engine continues to own its controls and navigation.
let scheduled = false;

function enhanceSearch() {
  const introForm = document.querySelector('.intro-form');
  if (introForm && !introForm.querySelector('.pg-search-label')) {
    const input = introForm.querySelector('input');
    if (!input.id) input.id = 'pg-place-search';
    input.placeholder = 'City or ZIP code';
    const label = document.createElement('label');
    label.className = 'pg-search-label';
    label.htmlFor = input.id;
    label.textContent = 'ZIP code or city';
    introForm.prepend(label);

    const examples = document.createElement('nav');
    examples.className = 'pg-examples';
    examples.setAttribute('aria-label', 'Example cities');
    const caption = document.createElement('span');
    caption.textContent = 'Try';
    examples.append(caption);
    for (const [city, zip] of [['New York', '10001'], ['Los Angeles', '90012'], ['Austin', '78701']]) {
      const link = document.createElement('a');
      link.href = '/' + zip;
      link.textContent = city;
      link.setAttribute('aria-label', 'Explore ' + city);
      examples.append(link);
    }
    const note = document.createElement('p');
    note.className = 'pg-data-note';
    note.textContent = 'Typical-day estimates. See About for data sources.';
    const lastLine = introForm.parentElement.querySelector('.subline');
    (lastLine || introForm).after(examples, note);
  }

  // Connect the map engine's inline validation feedback to its input.
  const error = document.querySelector('#statement .error');
  const search = introForm?.querySelector('input') || document.querySelector('#place');
  if (!search) return;
  const descriptions = (search.getAttribute('aria-describedby') || '').split(/\s+/).filter(id => id && id !== 'pg-search-error');
  if (error) {
    error.id = 'pg-search-error';
    error.setAttribute('role', 'alert');
    search.setAttribute('aria-invalid', 'true');
    descriptions.push(error.id);
  } else {
    search.removeAttribute('aria-invalid');
  }
  if (descriptions.length) search.setAttribute('aria-describedby', descriptions.join(' '));
  else search.removeAttribute('aria-describedby');
}

function scheduleEnhancements() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    enhanceSearch();
  });
}

const wordmark = document.querySelector('#wordmark');
wordmark?.setAttribute('aria-label', 'PowerGrid home');
wordmark?.setAttribute('title', 'Return to PowerGrid home');
wordmark?.querySelector('.name')?.replaceChildren('PowerGrid');
const titles = {power: 'Explore power lines and trace a place', plants: 'Explore generation by fuel and plant', prices: 'Compare electricity price estimates'};
document.querySelectorAll('#heat [data-view]').forEach(button => {
  button.title = titles[button.dataset.view];
});
const random = document.querySelector('#random');
if (random) {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('class', 'pg-random-icon');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.2"/><circle cx="16" cy="8" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="8" cy="16" r="1.2"/><circle cx="16" cy="16" r="1.2"/>';
  random.append(icon);
}

const legend = document.createElement('aside');
legend.className = 'pg-map-legend';
legend.setAttribute('aria-label', 'Flow color key');
const legendTitle = document.createElement('strong');
legendTitle.textContent = 'Flow color';
const list = document.createElement('ul');
for (const [name, color] of [
  ['Gas', '#c48448'], ['Nuclear', '#9676b2'], ['Hydro', '#467ab2'],
  ['Wind', '#489692'], ['Solar', '#c99a28'], ['Coal', '#6e6a66'],
  ['Biomass', '#809658'], ['Oil', '#a4886c'], ['Geothermal', '#cc6854']
]) {
  const item = document.createElement('li');
  const swatch = document.createElement('i');
  swatch.style.setProperty('--fuel', color);
  swatch.setAttribute('aria-hidden', 'true');
  item.append(swatch, name);
  list.append(item);
}
const legendNote = document.createElement('p');
legendNote.textContent = 'Based on the nearest major plant along each line.';
legend.append(legendTitle, list, legendNote);
document.body.append(legend);

new MutationObserver(scheduleEnhancements).observe(document.querySelector('main'), {childList: true, subtree: true});
document.addEventListener('input', event => {
  if (event.target.matches('.intro-form input, #place')) scheduleEnhancements();
});
enhanceSearch();
