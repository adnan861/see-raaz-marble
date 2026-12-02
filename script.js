// The photos illustrate stone families. Confirm the individual slab with the showroom.
const stones = [
  ['Pure White Makrana', 'Makrana', 'pure-white', 'A bright white stone with minimal veining, traditionally chosen for mandirs, sculpture and calm, continuous floors.'],
  ['Dungri Marble', 'Makrana', 'dungri', 'A milky base with soft grey veins. Compare adjoining slabs for a flowing floor or staircase.'],
  ['White Albeta', 'Makrana', 'albeta', 'Warm white marble with grey, beige or brown veins, suited to walls, flooring and staircases.'],
  ['Granite', 'Granite', 'granite', 'A hard-wearing choice for kitchen worktops and high-use floors. Ask about current colours and finishes.'],
  ['Chak Dungri', 'Makrana', 'dungri', 'Distinctive Dungri patterns with options for projects that balance character and budget.'],
  ['Brown Albeta', 'Makrana', 'albeta', 'Brown and beige movement adds warmth to residential and commercial interiors.'],
  ['Kumari Marble', 'Makrana', 'dungri', 'Wavy natural patterns for expansive flooring and wall cladding.'],
  ['Gulabi Marble', 'Makrana', 'albeta', 'Soft pink hues suit accent walls and decorative work. Request a current slab photograph to judge its tone.'],
  ['Ulodi Marble', 'Makrana', 'dungri', 'A regional Makrana variety with individual patterns for architectural stonework.'],
  ['Italian Marble', 'Italian', 'albeta', 'Expressive veining for feature walls and contemporary interiors. Ask which varieties are currently available.']
];
const $ = (selector) => document.querySelector(selector);
const menu = $('#menu');
const nav = $('#nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => toggleMenu(false));
document.addEventListener('click', event => {
  if (!event.target.closest('.header')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width:741px)').addEventListener('change', () => toggleMenu(false));

const slides = [
  ['hero-hall', 'Marble interiors', 'An ivory marble hall with a sweeping staircase and chandelier'],
  ['interiors', 'Stone in use', 'Architectural interior finished in natural stone'],
  ['showroom', 'The stone gallery', 'Rows of natural stone slabs in an illustrative showroom']
];
let slide = 0;
function changeSlide(step) {
  slide = (slide + step + slides.length) % slides.length;
  const [file, caption, description] = slides[slide];
  const image = $('#hero-image');
  image.src = 'assets/' + file + '.webp';
  image.alt = description;
  $('#slide-count').textContent = '0' + (slide + 1) + ' / 03';
  $('#slide-name').textContent = caption;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    image.animate([{opacity: 0.7}, {opacity: 1}], {duration: 320});
  }
}
$('#prev').addEventListener('click', () => changeSlide(-1));
$('#next').addEventListener('click', () => changeSlide(1));

const dialog = $('#detail');
function showStone([name, family, photo, description]) {
  $('#stone-title').textContent = name;
  $('#stone-family').textContent = family + ' collection';
  $('#stone-description').textContent = description;
  $('#detail-img').src = 'assets/' + photo + '.webp';
  $('#detail-img').alt = 'Illustrative stone family sample';
  $('#enquire').href = 'https://wa.me/916375999306?text=' +
    encodeURIComponent('Hello See Raaz Marble, I am interested in ' + name + '. Please share available slab photos and a quotation.');
  dialog.showModal();
}
$('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});

let filter = 'All';
let expanded = false;
function renderStones() {
  const matches = stones.filter(stone => filter === 'All' || stone[1] === filter);
  const visible = filter === 'All' && !expanded ? matches.slice(0, 4) : matches;
  const buttons = visible.map(stone => {
    const [name, , image] = stone;
    const button = document.createElement('button');
    button.innerHTML = '<span class="stone-photo"><img loading="lazy" alt=""></span><span class="stone-name"><span></span><i></i></span>';
    button.querySelector('img').src = 'assets/' + image + '.webp';
    button.querySelector('.stone-name span').textContent = name;
    button.addEventListener('click', () => showStone(stone));
    return button;
  });
  $('#stones').replaceChildren(...buttons);
  $('#more').hidden = filter !== 'All';
  $('#more').textContent = expanded ? 'Show fewer stones ↑' : 'View all 10 stones ↓';
  $('#more').setAttribute('aria-expanded', String(expanded));
}
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    expanded = false;
    document.querySelectorAll('[data-filter]').forEach(item =>
      item.setAttribute('aria-pressed', String(item === button)));
    renderStones();
  });
});
$('#more').addEventListener('click', () => {
  expanded = !expanded;
  renderStones();
});
renderStones();

// Animate each section once on entry. All content stays visible without scripting.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.animate(
        [{opacity: 0.35, transform: 'translateY(16px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: 650, easing: 'cubic-bezier(.18,.65,.26,1)'}
      );
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.08});
  document.querySelectorAll('.about > *, .uses article, #collection h2, .stones, .room, .journal > *, footer .wrap')
    .forEach(element => observer.observe(element));
}
