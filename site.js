const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('a')];
const statusPanel = document.querySelector('#status');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('expanded', open);
}

menu.addEventListener('click', () => setMenu(!nav.classList.contains('expanded')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('expanded')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('.status').addEventListener('click', () => statusPanel.open = true);
if (location.hash === '#status') statusPanel.open = true;
const sections = links.map(link => document.querySelector(link.hash));
function highlightSection() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atEnd ? sections.length - 1 : Math.max(0, sections.findLastIndex(section =>
    section.getBoundingClientRect().top <= 108
  ));
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, {passive:true});
window.addEventListener('resize', highlightSection);
highlightSection();

const shots = [
  ['home', 'Voslund home showing Coastal Retreat and quick actions', 'Home · Pinned instances and quick actions'],
  ['grid', 'Library grid with Vanilla, Fabric and Quilt instances', 'Grid · Search and filter a library of 250 instances'],
  ['list', 'Compact library list showing the last five test instances', 'List · Compact view on a narrow window']
];
const controls = [...document.querySelectorAll('.tabs button')];
const preview = document.querySelector('#preview');
const dialog = document.querySelector('dialog');
const expanded = dialog.querySelector('img');

let currentShot = 0;
const viewer = document.querySelector('.viewer');
function showShot(next) {
  currentShot = (next + shots.length) % shots.length;
  const [file, alt, caption] = shots[currentShot];
  preview.src = 'assets/' + file + '.png';
  preview.alt = alt;
  document.querySelector('figcaption').textContent = caption;
  controls.forEach((button,i) => button.setAttribute('aria-pressed', String(i === currentShot)));
  if (dialog.open) {
    viewer.classList.remove('zoom');
    expanded.src = preview.src;
    expanded.alt = alt;
    dialog.querySelector('.viewer-bar span').textContent = controls[currentShot].querySelector('span').firstChild.textContent;
  }
}
controls.forEach((button, i) => button.addEventListener('click', () => showShot(i)));
document.querySelector('.screen').addEventListener('click', () => {
  dialog.showModal();
  showShot(currentShot);
});
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.querySelector('.prev').onclick = () => showShot(currentShot - 1);
dialog.querySelector('.next').onclick = () => showShot(currentShot + 1);
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
expanded.addEventListener('click', event => {
  const x = event.offsetX / expanded.width;
  const y = event.offsetY / expanded.height;
  if (viewer.classList.toggle('zoom')) {
    viewer.scrollLeft = expanded.width * x - viewer.clientWidth / 2;
    viewer.scrollTop = expanded.height * y - viewer.clientHeight / 2;
  }
});
function arrows(element, step) {
  element.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
}
arrows(dialog, n => { if (!viewer.classList.contains('zoom')) showShot(currentShot + n); });
arrows(document.querySelector('.tabs'), n => {
  showShot(currentShot + n);
  controls[currentShot].focus();
});

const hero = document.querySelector('.hero');
const landscapes = [...document.querySelectorAll('.scenery img')];
const names = ['Coastal Retreat', 'Copper Canyon', 'Pinewood Trail'];
let currentWorld = 0;

function selectWorld(index) {
  currentWorld = (index + names.length) % names.length;
  hero.dataset.world = currentWorld;
  landscapes.forEach((image,i) => image.classList.toggle('active',i === currentWorld));
  document.querySelector('.location span').textContent = names[currentWorld];
}
function stepWorld(n) {
  selectWorld(currentWorld+n);
}
document.querySelector('.scene-tools .prev').onclick = () => stepWorld(-1);
document.querySelector('.scene-tools .next').onclick = () => stepWorld(1);
arrows(document.querySelector('.scene-tools'), stepWorld);
function swipe(element, step) {
  let start;
  element.addEventListener('touchstart', e => {
    start = e.touches.length === 1 && !e.target.closest('button,a') ? e.touches[0] : null;
  }, {passive:true});
  element.addEventListener('touchend', e => {
    if (!start || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 55 && Math.abs(dy) < Math.abs(dx)/2) step(dx < 0 ? 1 : -1);
    start = null;
  }, {passive:true});
}
swipe(hero,stepWorld);
swipe(viewer,n => {if (!viewer.classList.contains('zoom')) showShot(currentShot+n);});

const glints = document.querySelector('.glints');
for(let i=0;i<32;i++){
  const particle = document.createElement('i');
  particle.style.left = (Math.random()*94+3)+'%';
  particle.style.top = (Math.random()*76+7)+'%';
  particle.style.animationDelay = (-Math.random()*10)+'s';
  particle.style.animationDuration = (Math.random()*6+5)+'s';
  glints.append(particle);
}
