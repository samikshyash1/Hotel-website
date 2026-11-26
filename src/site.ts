type Photo = {
  title: string;
  description: string;
  alt: string;
  file: string;
  path: string;
  author: string;
};

const photos: Photo[] = [
  {
    title: 'Phewa Lake',
    description: 'Take a wooden boat out on the water or wander along the shore.',
    alt: 'Phewa Lake with boats and the Annapurna range reflected in the water',
    file: 'Phewa_Lake_and_Annapurna_Range,_Pokhara.jpg',
    path: '0/0a',
    author: 'Sugar.xli'
  },
  {
    title: 'Sarangkot',
    description: 'Head uphill before dawn to watch the sun rise over Pokhara.',
    alt: 'Sunrise over the hills seen from Sarangkot',
    file: 'A_view_from_Sarangkot,Pokhara.jpg',
    path: '9/91',
    author: 'Shreejan786'
  },
  {
    title: 'World Peace Pagoda',
    description: 'Visit the hilltop Shanti Stupa for a view across the valley.',
    alt: 'The white World Peace Pagoda in Pokhara',
    file: 'World_Peace_Stupa_Pokhara.jpg',
    path: 'a/a4',
    author: 'Arunsharmaofficial'
  }
];

export function nextDate(date: string): string {
  const day = new Date(date + 'T00:00:00Z');
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

export function hotelDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Kathmandu', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(now);
  const part = (key: string) => parts.find(item => item.type === key)?.value;
  return [part('year'), part('month'), part('day')].join('-');
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en', {
    timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric'
  }).format(new Date(date + 'T00:00:00Z'));
}

function photoUrl(photo: Photo): string {
  return 'https://upload.wikimedia.org/wikipedia/commons/' + photo.path + '/' + encodeURIComponent(photo.file);
}

function init(): void {
  const form = document.querySelector<HTMLFormElement>('#stay-form')!;
  const arrival = document.querySelector<HTMLInputElement>('#arrival')!;
  const departure = document.querySelector<HTMLInputElement>('#departure')!;
  const enquiry = document.querySelector<HTMLDialogElement>('#enquiry')!;
  const summary = document.querySelector<HTMLElement>('#stay-summary')!;

  function updateDateLimits(): void {
    arrival.min = hotelDate();
    departure.min = nextDate(arrival.validity.valid && arrival.value ? arrival.value : arrival.min);
  }

  updateDateLimits();
  form.addEventListener('focusin', updateDateLimits);
  arrival.addEventListener('input', () => {
    updateDateLimits();
    if (departure.value && departure.value < departure.min) departure.value = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    updateDateLimits();
    if (!form.reportValidity()) return;
    const guests = new FormData(form).get('guests');
    summary.textContent = formatDate(arrival.value) + ' to ' + formatDate(departure.value)
      + ' · ' + guests + (guests === '1' ? ' guest' : ' guests');
    enquiry.showModal();
  });

  const cards = document.querySelector<HTMLElement>('#photo-cards')!;
  const gallery = document.querySelector<HTMLDialogElement>('#gallery')!;
  const galleryPhoto = document.querySelector<HTMLImageElement>('#gallery-photo')!;
  const galleryTitle = document.querySelector<HTMLElement>('#photo-title')!;
  const attribution = document.querySelector<HTMLElement>('#photo-attribution')!;
  let current = 0;

  function showPhoto(index: number): void {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    galleryPhoto.src = photoUrl(photo);
    galleryPhoto.alt = photo.alt;
    galleryTitle.textContent = photo.title;
    const source = document.createElement('a');
    source.href = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(photo.file);
    source.textContent = photo.author + ' / Wikimedia Commons';
    const license = document.createElement('a');
    license.href = 'https://creativecommons.org/licenses/by-sa/4.0/';
    license.textContent = 'CC BY-SA 4.0';
    attribution.replaceChildren(source, ' · ', license, ' · Displayed with a perspective effect');
  }

  function openPhoto(index: number): void {
    showPhoto(index);
    gallery.showModal();
  }

  for (const [index, photo] of photos.entries()) {
    const card = document.createElement('article');
    card.className = 'card';
    // Card markup is built from the static destination list above.
    card.innerHTML = `
      <button class="card-photo" type="button" data-depth aria-label="View photo of ${photo.title}">
        <img src="${photoUrl(photo)}" alt="" loading="lazy" decoding="async">
        <span class="photo-tag">View photo</span>
      </button>
      <div class="card-copy"><h3>${photo.title}</h3><p>${photo.description}</p></div>`;
    card.querySelector('button')!.addEventListener('click', () => openPhoto(index));
    cards.append(card);
  }

  const heroButton = document.querySelector<HTMLButtonElement>('[data-photo]')!;
  heroButton.hidden = false;
  heroButton.addEventListener('click', () => openPhoto(0));
  document.querySelector('#previous')!.addEventListener('click', () => showPhoto(current - 1));
  document.querySelector('#next')!.addEventListener('click', () => showPhoto(current + 1));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });

  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (any-pointer: fine)');
  for (const element of document.querySelectorAll<HTMLElement>('[data-depth]')) {
    element.addEventListener('pointermove', event => {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      element.style.setProperty('--x', x * -21 + 'px');
      element.style.setProperty('--y', y * -17 + 'px');
      element.style.setProperty('--rx', y * -12 + 'deg');
      element.style.setProperty('--ry', x * 14 + 'deg');
    });
    element.addEventListener('pointerleave', () => {
      for (const property of ['--x', '--y', '--rx', '--ry']) element.style.removeProperty(property);
    });
  }
}

if (typeof document !== 'undefined') init();
