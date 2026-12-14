import './index.css';
import {
  CLIENT_FOCUS_AREAS,
  CREDENTIALS,
  FIRM,
  INQUIRY_TOPICS,
  NAV_LINKS,
  SERVICES,
} from './data/firmData';
import { icons } from './icons';

function esc(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderHeader(): string {
  const desktopNav = NAV_LINKS.map(
    (item) =>
      `<a href="${esc(item.href)}" class="type-sm font-medium text-[#444e49] t-surface hover:text-[#19201d]">${esc(item.label)}</a>`
  ).join('');

  const mobileNav = NAV_LINKS.map(
    (item) =>
      `<a href="${esc(item.href)}" data-mobile-link class="type-body py-1.5 font-medium text-[#19201d] t-surface hover:text-[#1e5645]">${esc(item.label)}</a>`
  ).join('');

  return `
    <header class="sticky top-0 z-40 border-b border-[#19201d]/12 bg-[#eae2d2]/95 backdrop-blur-md">
      <div class="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#top" class="font-serif-editorial text-[1.25rem] font-medium tracking-[-0.015em] text-[#19201d] t-surface hover:text-[#1e5645]">
          ${esc(FIRM.name)}
        </a>

        <nav aria-label="Primary navigation" class="hidden items-center gap-7 md:flex">
          ${desktopNav}
        </nav>

        <div class="hidden items-center gap-5 md:flex">
          <a href="${esc(FIRM.phoneHref)}" class="type-sm tabular inline-flex items-center gap-2 font-medium text-[#19201d] t-surface hover:text-[#1e5645]">
            ${icons.phone('h-4 w-4 text-[#1e5645]')}
            <span>${esc(FIRM.phoneDisplay)}</span>
          </a>
          <a href="#contact" class="type-sm inline-flex items-center justify-center rounded-md bg-[#1e5645] px-4 py-2.5 font-medium text-[#efe8da] t-surface hover:bg-[#164234]">
            Contact us
          </a>
        </div>

        <button
          id="menu-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="mobile-nav"
          aria-label="Open navigation menu"
          class="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#19201d]/15 text-[#19201d] t-surface hover:bg-[#dfd6c3] md:hidden"
        >
          <span id="menu-icon-open">${icons.menu('h-5 w-5')}</span>
          <span id="menu-icon-close" class="hidden">${icons.close('h-5 w-5')}</span>
        </button>
      </div>

      <div id="mobile-nav" class="hidden border-t border-[#19201d]/12 bg-[#eae2d2] px-5 py-5 md:hidden">
        <nav aria-label="Mobile navigation" class="flex flex-col gap-3">
          ${mobileNav}
        </nav>

        <div class="mt-4 flex flex-col gap-3 border-t border-[#19201d]/12 pt-4">
          <a href="${esc(FIRM.phoneHref)}" class="type-sm tabular inline-flex items-center gap-2 font-medium text-[#19201d]">
            ${icons.phone('h-4 w-4 text-[#1e5645]')}
            <span>${esc(FIRM.phoneDisplay)}</span>
          </a>
          <a href="#contact" data-mobile-link class="type-sm inline-flex items-center justify-center rounded-md bg-[#1e5645] px-4 py-2.5 font-medium text-[#efe8da] t-surface hover:bg-[#164234]">
            Contact us
          </a>
        </div>
      </div>
    </header>
  `;
}

function renderHero(): string {
  return `
    <section id="top" class="bg-[#eae2d2] py-16 sm:py-24">
      <div class="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-7">
          <p class="type-sm inline-flex items-center gap-2 font-medium text-[#1e5645]">
            ${icons.mapPin('h-4 w-4 shrink-0')}
            <span>${esc(FIRM.locationEyebrow)}</span>
          </p>

          <h1 class="type-display mt-5 text-[#19201d]">${esc(FIRM.heroHeadline)}</h1>

          <p class="type-body mt-5 max-w-xl text-[#444e49]">${esc(FIRM.heroSubheadline)}</p>

          <div class="mt-8 flex flex-wrap items-center gap-5">
            <a href="#contact" class="type-sm inline-flex items-center gap-2 rounded-md bg-[#1e5645] px-5 py-3 font-medium text-[#efe8da] t-surface hover:bg-[#164234]">
              <span>Send an inquiry</span>
              ${icons.arrowRight('h-4 w-4')}
            </a>

            <a href="${esc(FIRM.phoneHref)}" class="type-sm tabular inline-flex items-center gap-2 font-medium text-[#19201d] t-surface hover:text-[#1e5645]">
              ${icons.phone('h-4 w-4 text-[#1e5645]')}
              <span>${esc(FIRM.phoneDisplay)}</span>
            </a>
          </div>
        </div>

        <aside aria-label="Office details" class="rounded-xl border border-[#19201d]/12 bg-[#dfd6c3] p-6 sm:p-7 lg:col-span-5">
          <h2 class="type-subhead text-[#19201d]">Medford office information</h2>

          <dl class="mt-5 divide-y divide-[#19201d]/12">
            <div class="flex items-start gap-3 pb-4">
              ${icons.mapPin('mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]')}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Address</dt>
                <dd class="type-sm mt-0.5 text-[#444e49]">
                  ${esc(FIRM.streetAddress)}<br />${esc(FIRM.cityStateZip)}
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3 py-4">
              ${icons.clock('mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]')}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Office hours</dt>
                <dd class="type-sm tabular mt-0.5 text-[#444e49]">${esc(FIRM.hours)}</dd>
              </div>
            </div>

            <div class="flex items-start gap-3 py-4">
              ${icons.phone('mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]')}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Phone</dt>
                <dd class="type-sm tabular mt-0.5">
                  <a href="${esc(FIRM.phoneHref)}" class="text-[#444e49] t-surface hover:text-[#1e5645]">${esc(FIRM.phoneDisplay)}</a>
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3 pt-4">
              ${icons.mail('mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]')}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Email</dt>
                <dd class="type-sm mt-0.5">
                  <a href="${esc(FIRM.emailHref)}" class="text-[#444e49] t-surface hover:text-[#1e5645]">${esc(FIRM.email)}</a>
                </dd>
              </div>
            </div>
          </dl>

          <div class="mt-5 border-t border-[#19201d]/12 pt-4">
            <a href="${esc(FIRM.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="type-sm inline-flex items-center gap-1.5 font-medium text-[#1e5645] underline underline-offset-4 t-surface hover:text-[#164234]">
              <span>Directions on Google Maps</span>
              ${icons.externalLink('h-3.5 w-3.5')}
            </a>
          </div>
        </aside>
      </div>
    </section>
  `;
}

function renderServices(): string {
  const cards = SERVICES.map(
    (service) => `
      <article class="flex flex-col justify-between rounded-xl border border-[#19201d]/12 bg-[#efe8da] p-6">
        <div>
          <h3 class="type-subhead text-[#19201d]">${esc(service.title)}</h3>
          <p class="type-sm mt-3 text-[#444e49]">${esc(service.summary)}</p>
        </div>

        <div class="mt-6 border-t border-[#19201d]/12 pt-4">
          <p class="font-serif-editorial tabular text-[1.35rem] font-medium text-[#19201d]">${esc(service.startingFee)}</p>
          <p class="type-sm mt-1 text-[#444e49]">${esc(service.feeNote)}</p>
        </div>
      </article>
    `
  ).join('');

  return `
    <section id="services" class="border-t border-[#19201d]/10 bg-[#dfd6c3] py-16 sm:py-20">
      <div class="mx-auto max-w-5xl px-5 sm:px-8">
        <div class="max-w-2xl">
          <h2 class="type-heading text-[#19201d]">Core tax services &amp; starting fees.</h2>
          <p class="type-body mt-3 text-[#444e49]">
            Straightforward preparation, planning, and notice support with a written fixed fee before work starts.
          </p>
        </div>

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          ${cards}
        </div>
      </div>
    </section>
  `;
}

function renderAbout(): string {
  const focusRows = CLIENT_FOCUS_AREAS.map(
    (area) => `
      <li class="py-4">
        <p class="type-body font-medium text-[#19201d]">${esc(area.title)}</p>
        <p class="type-sm mt-1 text-[#444e49]">${esc(area.description)}</p>
      </li>
    `
  ).join('');

  const credentials = CREDENTIALS.map(
    (credential) => `
      <li class="type-sm flex items-center gap-2.5 text-[#444e49]">
        ${icons.shieldCheck('h-4 w-4 shrink-0 text-[#1e5645]')}
        <span>${esc(credential)}</span>
      </li>
    `
  ).join('');

  return `
    <section id="about" class="border-t border-[#19201d]/10 bg-[#eae2d2] py-16 sm:py-20">
      <div class="mx-auto max-w-5xl px-5 sm:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-6">
            <h2 class="type-heading text-[#19201d]">A local Medford practice built on clear answers.</h2>
            <p class="type-body mt-4 text-[#444e49]">
              Led by Managing Partner ${esc(FIRM.managingPartner)} alongside our licensed Oregon CPAs and Enrolled Agents, ${esc(FIRM.name)} has advised Southern Oregon business owners and families for ${FIRM.tenureYears} years.
            </p>
            <p class="type-body mt-4 text-[#444e49]">
              We work with clients in person at our downtown Medford office as well as by phone and video across Ashland, Grants Pass, Jacksonville, Central Point, and statewide.
            </p>
          </div>

          <div class="lg:col-span-6">
            <h3 class="type-subhead text-[#19201d]">Who we commonly help</h3>
            <ul class="mt-4 divide-y divide-[#19201d]/12 border-y border-[#19201d]/12">
              ${focusRows}
            </ul>
          </div>
        </div>

        <div class="mt-12 border-t border-[#19201d]/12 pt-8">
          <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            ${credentials}
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderContact(): string {
  const topicOptions = INQUIRY_TOPICS.map(
    (topic) => `<option value="${esc(topic)}">${esc(topic)}</option>`
  ).join('');

  return `
    <section id="contact" class="border-t border-[#19201d]/10 bg-[#dfd6c3] py-16 sm:py-20">
      <div class="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-5">
          <h2 class="type-heading text-[#19201d]">Get in touch with our office.</h2>
          <p class="type-body mt-3 text-[#444e49]">
            Send a brief note using the form or call our Medford office directly during business hours.
          </p>

          <dl class="mt-8 space-y-5">
            <div class="flex items-start gap-3">
              ${icons.phone('mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]')}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Phone</dt>
                <dd class="type-sm tabular mt-0.5">
                  <a href="${esc(FIRM.phoneHref)}" class="text-[#444e49] t-surface hover:text-[#1e5645]">${esc(FIRM.phoneDisplay)}</a>
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3">
              ${icons.mail('mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]')}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Email</dt>
                <dd class="type-sm mt-0.5">
                  <a href="${esc(FIRM.emailHref)}" class="text-[#444e49] t-surface hover:text-[#1e5645]">${esc(FIRM.email)}</a>
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3">
              ${icons.mapPin('mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]')}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Office</dt>
                <dd class="type-sm mt-0.5 text-[#444e49]">
                  ${esc(FIRM.streetAddress)}<br />${esc(FIRM.cityStateZip)}
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3">
              ${icons.clock('mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]')}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Hours</dt>
                <dd class="type-sm tabular mt-0.5 text-[#444e49]">${esc(FIRM.hours)}</dd>
              </div>
            </div>
          </dl>

          <div class="mt-7 border-t border-[#19201d]/12 pt-5">
            <a href="${esc(FIRM.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="type-sm inline-flex items-center gap-1.5 font-medium text-[#1e5645] underline underline-offset-4 t-surface hover:text-[#164234]">
              <span>View Google Business Profile &amp; directions</span>
              ${icons.externalLink('h-3.5 w-3.5')}
            </a>
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="rounded-xl border border-[#19201d]/12 bg-[#eae2d2] p-6 sm:p-8">
            <div id="contact-confirmation" class="hidden py-4" role="status" aria-live="polite">
              <div class="flex items-center gap-2.5 text-[#1e5645]">
                ${icons.checkCircle('h-5 w-5 shrink-0')}
                <h3 class="type-subhead text-[#19201d]">Message received</h3>
              </div>
              <p class="type-body mt-4 text-[#444e49]">
                Thank you, <span id="confirm-name"></span>. Your inquiry regarding
                <span id="confirm-topic" class="font-medium text-[#19201d]"></span> has been sent to our office inbox at ${esc(FIRM.email)}.
              </p>
              <p class="type-sm mt-3 text-[#444e49]">
                We reply by email or phone during regular office hours (${esc(FIRM.hours)}). For time-sensitive questions, please call
                <a href="${esc(FIRM.phoneHref)}" class="tabular font-medium text-[#1e5645] underline underline-offset-4">${esc(FIRM.phoneDisplay)}</a>.
              </p>
              <button
                id="contact-reset"
                type="button"
                class="type-sm mt-6 inline-flex items-center justify-center rounded-md border border-[#19201d]/20 px-4 py-2 font-medium text-[#19201d] t-surface hover:bg-[#dfd6c3]"
              >
                Send another message
              </button>
            </div>

            <form id="contact-form" class="space-y-5">
              <div>
                <label for="contact-name" class="type-sm block font-medium text-[#19201d]">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autocomplete="name"
                  placeholder="Jordan Alvarez"
                  class="type-body mt-1.5 w-full rounded-md border border-[#19201d]/20 bg-[#f2ece0] px-3.5 py-2.5 text-[#19201d] placeholder:text-[#444e49]/65 focus:border-[#1e5645] focus:outline-none"
                />
              </div>

              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label for="contact-email" class="type-sm block font-medium text-[#19201d]">Email address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autocomplete="email"
                    placeholder="you@example.com"
                    class="type-body mt-1.5 w-full rounded-md border border-[#19201d]/20 bg-[#f2ece0] px-3.5 py-2.5 text-[#19201d] placeholder:text-[#444e49]/65 focus:border-[#1e5645] focus:outline-none"
                  />
                </div>

                <div>
                  <label for="contact-phone" class="type-sm block font-medium text-[#19201d]">Phone number (optional)</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autocomplete="tel"
                    placeholder="(541) 555-0192"
                    class="type-body tabular mt-1.5 w-full rounded-md border border-[#19201d]/20 bg-[#f2ece0] px-3.5 py-2.5 text-[#19201d] placeholder:text-[#444e49]/65 focus:border-[#1e5645] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label for="contact-topic" class="type-sm block font-medium text-[#19201d]">How can we help?</label>
                <select
                  id="contact-topic"
                  name="topic"
                  class="type-body mt-1.5 w-full rounded-md border border-[#19201d]/20 bg-[#f2ece0] px-3.5 py-2.5 text-[#19201d] focus:border-[#1e5645] focus:outline-none"
                >
                  ${topicOptions}
                </select>
              </div>

              <div>
                <label for="contact-message" class="type-sm block font-medium text-[#19201d]">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Share a brief summary of your business or tax question."
                  class="type-body mt-1.5 w-full rounded-md border border-[#19201d]/20 bg-[#f2ece0] px-3.5 py-2.5 text-[#19201d] placeholder:text-[#444e49]/65 focus:border-[#1e5645] focus:outline-none"
                ></textarea>
              </div>

              <p class="type-sm text-[#444e49]">
                Please do not include Social Security numbers or sensitive tax documents in this message.
              </p>

              <button
                type="submit"
                class="type-sm inline-flex w-full items-center justify-center rounded-md bg-[#1e5645] px-5 py-3 font-medium text-[#efe8da] t-surface hover:bg-[#164234] sm:w-auto"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFooter(): string {
  const footerLinks = NAV_LINKS.map(
    (item) =>
      `<a href="${esc(item.href)}" class="type-sm font-medium text-[#444e49] t-surface hover:text-[#19201d]">${esc(item.label)}</a>`
  ).join('');

  return `
    <footer class="border-t border-[#19201d]/12 bg-[#eae2d2] py-10">
      <div class="mx-auto max-w-5xl px-5 sm:px-8">
        <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <p class="font-serif-editorial text-[1.15rem] font-medium text-[#19201d]">${esc(FIRM.name)}</p>
            <p class="type-sm tabular mt-1.5 text-[#444e49]">${esc(FIRM.fullAddress)} · ${esc(FIRM.phoneDisplay)}</p>
            <p class="type-sm mt-1 text-[#444e49]">${esc(FIRM.serviceArea)}</p>
          </div>

          <nav aria-label="Footer navigation" class="flex flex-wrap items-center gap-6">
            ${footerLinks}
            <a href="${esc(FIRM.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="type-sm font-medium text-[#1e5645] t-surface hover:text-[#164234]">
              Google Maps
            </a>
          </nav>
        </div>

        <div class="mt-8 flex flex-col justify-between gap-2 border-t border-[#19201d]/12 pt-6 sm:flex-row sm:items-center">
          <p class="type-sm text-[#444e49]">${esc(FIRM.copyright)}</p>
          <p class="type-sm text-[#444e49]">${esc(FIRM.disclaimer)}</p>
        </div>
      </div>
    </footer>
  `;
}

const root = document.getElementById('root');
if (root) {
  root.innerHTML = `
    <div class="min-h-screen bg-[#eae2d2] text-[#19201d]">
      ${renderHeader()}
      <main>
        ${renderHero()}
        ${renderServices()}
        ${renderAbout()}
        ${renderContact()}
      </main>
      ${renderFooter()}
    </div>
  `;
}

const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');

function setMenuOpen(open: boolean): void {
  if (!menuToggle || !mobileNav || !menuIconOpen || !menuIconClose) return;
  mobileNav.classList.toggle('hidden', !open);
  menuIconOpen.classList.toggle('hidden', open);
  menuIconClose.classList.toggle('hidden', !open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute(
    'aria-label',
    open ? 'Close navigation menu' : 'Open navigation menu'
  );
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!isOpen);
});

document.querySelectorAll<HTMLAnchorElement>('[data-mobile-link]').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

const contactForm = document.getElementById('contact-form') as HTMLFormElement | null;
const contactConfirmation = document.getElementById('contact-confirmation');
const confirmName = document.getElementById('confirm-name');
const confirmTopic = document.getElementById('confirm-topic');
const contactReset = document.getElementById('contact-reset');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get('name') ?? '').trim();
  const email = String(data.get('email') ?? '').trim();
  const topic = String(data.get('topic') ?? INQUIRY_TOPICS[0]).trim();
  const message = String(data.get('message') ?? '').trim();
  if (!name || !email || !message) return;

  if (confirmName) confirmName.textContent = name;
  if (confirmTopic) confirmTopic.textContent = topic;
  contactForm.classList.add('hidden');
  contactConfirmation?.classList.remove('hidden');
});

contactReset?.addEventListener('click', () => {
  contactForm?.reset();
  contactConfirmation?.classList.add('hidden');
  contactForm?.classList.remove('hidden');
});
