(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))p(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const u of o.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&p(u)}).observe(document,{childList:!0,subtree:!0});function i(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function p(n){if(n.ep)return;n.ep=!0;const o=i(n);fetch(n.href,o)}})();const s={name:"Alder & Mercer CPAs",locationEyebrow:"Medford, Oregon · Licensed CPAs & Enrolled Agents",heroHeadline:"Tax preparation and planning for Southern Oregon businesses and families.",heroSubheadline:"Small business tax planning, personal and multi-state return preparation, and IRS or Oregon DOR notice support from our office in downtown Medford.",phoneDisplay:"(541) 772-4180",phoneHref:"tel:+15417724180",email:"hello@aldermercercpa.com",emailHref:"mailto:hello@aldermercercpa.com",streetAddress:"201 West Main Street, Suite 300",cityStateZip:"Medford, OR 97501",fullAddress:"201 West Main Street, Suite 300, Medford, OR 97501",hours:"Monday to Friday, 8:30 am to 5:00 pm",googleMapsUrl:"https://www.google.com/maps/search/?api=1&query=201+West+Main+Street+Suite+300+Medford+OR+97501",serviceArea:"Serving Medford, Ashland, Grants Pass, Jacksonville, Central Point, and clients across Oregon.",managingPartner:"David Mercer, CPA, MST",tenureYears:22,copyright:"© 2026 Alder & Mercer CPAs. Licensed in the State of Oregon.",disclaimer:"Information on this website is general in nature and does not constitute formal tax or legal advice."},h=[{label:"Services",href:"#services"},{label:"About",href:"#about"},{label:"Contact",href:"#contact"}],k=[{id:"small-business",title:"Small business tax & planning",summary:"Federal and Oregon returns for S-Corps, LLCs, and partnerships, alongside practical mid-year and year-end planning.",startingFee:"From $2,400 / yr",feeNote:"Fixed annual or monthly engagement"},{id:"personal-family",title:"Personal & relocating family returns",summary:"Careful federal 1040 and Oregon OR-40 preparation for households with rental properties, K-1s, retirement income, or California-to-Oregon moves.",startingFee:"From $850 / yr",feeNote:"Confirmed in writing before we begin"},{id:"notice-support",title:"IRS & Oregon DOR notice support",summary:"Direct representation under Power of Attorney when an IRS letter, Oregon Department of Revenue inquiry, or unfiled return needs calm resolution.",startingFee:"From $1,500",feeNote:"Flat scope after reviewing your notice"}],A=[{title:"Small businesses & local practices",description:"S-Corp elections, quarterly estimated payments, Oregon PTE-E guidance, and coordinated business and owner returns."},{title:"Households & relocating families",description:"Clean part-year residency transitions from California to Oregon, rental depreciation schedules, and retirement planning."},{title:"Tax notices & prior-year catch-up",description:"Clear review of IRS or Oregon DOR correspondence, transcript checks, and organized responses handled on your behalf."}],O=["Oregon Board of Accountancy","AICPA Member Firm","Oregon Society of CPAs","QuickBooks ProAdvisor"],w=["Small business tax & planning","Personal or family tax return","California to Oregon move","IRS or Oregon DOR notice","General question"],l=(t,a)=>`<svg class="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`,r={phone:t=>l(t,'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'),menu:t=>l(t,'<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>'),close:t=>l(t,'<line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/>'),mapPin:t=>l(t,'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),clock:t=>l(t,'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),mail:t=>l(t,'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),arrowRight:t=>l(t,'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),externalLink:t=>l(t,'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),shieldCheck:t=>l(t,'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'),checkCircle:t=>l(t,'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>')};function e(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function M(){const t=h.map(i=>`<a href="${e(i.href)}" class="type-sm font-medium text-[#444e49] t-surface hover:text-[#19201d]">${e(i.label)}</a>`).join(""),a=h.map(i=>`<a href="${e(i.href)}" data-mobile-link class="type-body py-1.5 font-medium text-[#19201d] t-surface hover:text-[#1e5645]">${e(i.label)}</a>`).join("");return`
    <header class="sticky top-0 z-40 border-b border-[#19201d]/12 bg-[#eae2d2]/95 backdrop-blur-md">
      <div class="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#top" class="font-serif-editorial text-[1.25rem] font-medium tracking-[-0.015em] text-[#19201d] t-surface hover:text-[#1e5645]">
          ${e(s.name)}
        </a>

        <nav aria-label="Primary navigation" class="hidden items-center gap-7 md:flex">
          ${t}
        </nav>

        <div class="hidden items-center gap-5 md:flex">
          <a href="${e(s.phoneHref)}" class="type-sm tabular inline-flex items-center gap-2 font-medium text-[#19201d] t-surface hover:text-[#1e5645]">
            ${r.phone("h-4 w-4 text-[#1e5645]")}
            <span>${e(s.phoneDisplay)}</span>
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
          <span id="menu-icon-open">${r.menu("h-5 w-5")}</span>
          <span id="menu-icon-close" class="hidden">${r.close("h-5 w-5")}</span>
        </button>
      </div>

      <div id="mobile-nav" class="hidden border-t border-[#19201d]/12 bg-[#eae2d2] px-5 py-5 md:hidden">
        <nav aria-label="Mobile navigation" class="flex flex-col gap-3">
          ${a}
        </nav>

        <div class="mt-4 flex flex-col gap-3 border-t border-[#19201d]/12 pt-4">
          <a href="${e(s.phoneHref)}" class="type-sm tabular inline-flex items-center gap-2 font-medium text-[#19201d]">
            ${r.phone("h-4 w-4 text-[#1e5645]")}
            <span>${e(s.phoneDisplay)}</span>
          </a>
          <a href="#contact" data-mobile-link class="type-sm inline-flex items-center justify-center rounded-md bg-[#1e5645] px-4 py-2.5 font-medium text-[#efe8da] t-surface hover:bg-[#164234]">
            Contact us
          </a>
        </div>
      </div>
    </header>
  `}function C(){return`
    <section id="top" class="bg-[#eae2d2] py-16 sm:py-24">
      <div class="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-7">
          <p class="type-sm inline-flex items-center gap-2 font-medium text-[#1e5645]">
            ${r.mapPin("h-4 w-4 shrink-0")}
            <span>${e(s.locationEyebrow)}</span>
          </p>

          <h1 class="type-display mt-5 text-[#19201d]">${e(s.heroHeadline)}</h1>

          <p class="type-body mt-5 max-w-xl text-[#444e49]">${e(s.heroSubheadline)}</p>

          <div class="mt-8 flex flex-wrap items-center gap-5">
            <a href="#contact" class="type-sm inline-flex items-center gap-2 rounded-md bg-[#1e5645] px-5 py-3 font-medium text-[#efe8da] t-surface hover:bg-[#164234]">
              <span>Send an inquiry</span>
              ${r.arrowRight("h-4 w-4")}
            </a>

            <a href="${e(s.phoneHref)}" class="type-sm tabular inline-flex items-center gap-2 font-medium text-[#19201d] t-surface hover:text-[#1e5645]">
              ${r.phone("h-4 w-4 text-[#1e5645]")}
              <span>${e(s.phoneDisplay)}</span>
            </a>
          </div>
        </div>

        <aside aria-label="Office details" class="rounded-xl border border-[#19201d]/12 bg-[#dfd6c3] p-6 sm:p-7 lg:col-span-5">
          <h2 class="type-subhead text-[#19201d]">Medford office information</h2>

          <dl class="mt-5 divide-y divide-[#19201d]/12">
            <div class="flex items-start gap-3 pb-4">
              ${r.mapPin("mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]")}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Address</dt>
                <dd class="type-sm mt-0.5 text-[#444e49]">
                  ${e(s.streetAddress)}<br />${e(s.cityStateZip)}
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3 py-4">
              ${r.clock("mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]")}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Office hours</dt>
                <dd class="type-sm tabular mt-0.5 text-[#444e49]">${e(s.hours)}</dd>
              </div>
            </div>

            <div class="flex items-start gap-3 py-4">
              ${r.phone("mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]")}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Phone</dt>
                <dd class="type-sm tabular mt-0.5">
                  <a href="${e(s.phoneHref)}" class="text-[#444e49] t-surface hover:text-[#1e5645]">${e(s.phoneDisplay)}</a>
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3 pt-4">
              ${r.mail("mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]")}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Email</dt>
                <dd class="type-sm mt-0.5">
                  <a href="${e(s.emailHref)}" class="text-[#444e49] t-surface hover:text-[#1e5645]">${e(s.email)}</a>
                </dd>
              </div>
            </div>
          </dl>

          <div class="mt-5 border-t border-[#19201d]/12 pt-4">
            <a href="${e(s.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="type-sm inline-flex items-center gap-1.5 font-medium text-[#1e5645] underline underline-offset-4 t-surface hover:text-[#164234]">
              <span>Directions on Google Maps</span>
              ${r.externalLink("h-3.5 w-3.5")}
            </a>
          </div>
        </aside>
      </div>
    </section>
  `}function P(){return`
    <section id="services" class="border-t border-[#19201d]/10 bg-[#dfd6c3] py-16 sm:py-20">
      <div class="mx-auto max-w-5xl px-5 sm:px-8">
        <div class="max-w-2xl">
          <h2 class="type-heading text-[#19201d]">Core tax services &amp; starting fees.</h2>
          <p class="type-body mt-3 text-[#444e49]">
            Straightforward preparation, planning, and notice support with a written fixed fee before work starts.
          </p>
        </div>

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          ${k.map(a=>`
      <article class="flex flex-col justify-between rounded-xl border border-[#19201d]/12 bg-[#efe8da] p-6">
        <div>
          <h3 class="type-subhead text-[#19201d]">${e(a.title)}</h3>
          <p class="type-sm mt-3 text-[#444e49]">${e(a.summary)}</p>
        </div>

        <div class="mt-6 border-t border-[#19201d]/12 pt-4">
          <p class="font-serif-editorial tabular text-[1.35rem] font-medium text-[#19201d]">${e(a.startingFee)}</p>
          <p class="type-sm mt-1 text-[#444e49]">${e(a.feeNote)}</p>
        </div>
      </article>
    `).join("")}
        </div>
      </div>
    </section>
  `}function E(){const t=A.map(i=>`
      <li class="py-4">
        <p class="type-body font-medium text-[#19201d]">${e(i.title)}</p>
        <p class="type-sm mt-1 text-[#444e49]">${e(i.description)}</p>
      </li>
    `).join(""),a=O.map(i=>`
      <li class="type-sm flex items-center gap-2.5 text-[#444e49]">
        ${r.shieldCheck("h-4 w-4 shrink-0 text-[#1e5645]")}
        <span>${e(i)}</span>
      </li>
    `).join("");return`
    <section id="about" class="border-t border-[#19201d]/10 bg-[#eae2d2] py-16 sm:py-20">
      <div class="mx-auto max-w-5xl px-5 sm:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-6">
            <h2 class="type-heading text-[#19201d]">A local Medford practice built on clear answers.</h2>
            <p class="type-body mt-4 text-[#444e49]">
              Led by Managing Partner ${e(s.managingPartner)} alongside our licensed Oregon CPAs and Enrolled Agents, ${e(s.name)} has advised Southern Oregon business owners and families for ${s.tenureYears} years.
            </p>
            <p class="type-body mt-4 text-[#444e49]">
              We work with clients in person at our downtown Medford office as well as by phone and video across Ashland, Grants Pass, Jacksonville, Central Point, and statewide.
            </p>
          </div>

          <div class="lg:col-span-6">
            <h3 class="type-subhead text-[#19201d]">Who we commonly help</h3>
            <ul class="mt-4 divide-y divide-[#19201d]/12 border-y border-[#19201d]/12">
              ${t}
            </ul>
          </div>
        </div>

        <div class="mt-12 border-t border-[#19201d]/12 pt-8">
          <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            ${a}
          </ul>
        </div>
      </div>
    </section>
  `}function L(){const t=w.map(a=>`<option value="${e(a)}">${e(a)}</option>`).join("");return`
    <section id="contact" class="border-t border-[#19201d]/10 bg-[#dfd6c3] py-16 sm:py-20">
      <div class="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-5">
          <h2 class="type-heading text-[#19201d]">Get in touch with our office.</h2>
          <p class="type-body mt-3 text-[#444e49]">
            Send a brief note using the form or call our Medford office directly during business hours.
          </p>

          <dl class="mt-8 space-y-5">
            <div class="flex items-start gap-3">
              ${r.phone("mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]")}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Phone</dt>
                <dd class="type-sm tabular mt-0.5">
                  <a href="${e(s.phoneHref)}" class="text-[#444e49] t-surface hover:text-[#1e5645]">${e(s.phoneDisplay)}</a>
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3">
              ${r.mail("mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]")}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Email</dt>
                <dd class="type-sm mt-0.5">
                  <a href="${e(s.emailHref)}" class="text-[#444e49] t-surface hover:text-[#1e5645]">${e(s.email)}</a>
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3">
              ${r.mapPin("mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]")}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Office</dt>
                <dd class="type-sm mt-0.5 text-[#444e49]">
                  ${e(s.streetAddress)}<br />${e(s.cityStateZip)}
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3">
              ${r.clock("mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]")}
              <div>
                <dt class="type-sm font-medium text-[#19201d]">Hours</dt>
                <dd class="type-sm tabular mt-0.5 text-[#444e49]">${e(s.hours)}</dd>
              </div>
            </div>
          </dl>

          <div class="mt-7 border-t border-[#19201d]/12 pt-5">
            <a href="${e(s.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="type-sm inline-flex items-center gap-1.5 font-medium text-[#1e5645] underline underline-offset-4 t-surface hover:text-[#164234]">
              <span>View Google Business Profile &amp; directions</span>
              ${r.externalLink("h-3.5 w-3.5")}
            </a>
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="rounded-xl border border-[#19201d]/12 bg-[#eae2d2] p-6 sm:p-8">
            <div id="contact-confirmation" class="hidden py-4" role="status" aria-live="polite">
              <div class="flex items-center gap-2.5 text-[#1e5645]">
                ${r.checkCircle("h-5 w-5 shrink-0")}
                <h3 class="type-subhead text-[#19201d]">Message received</h3>
              </div>
              <p class="type-body mt-4 text-[#444e49]">
                Thank you, <span id="confirm-name"></span>. Your inquiry regarding
                <span id="confirm-topic" class="font-medium text-[#19201d]"></span> has been sent to our office inbox at ${e(s.email)}.
              </p>
              <p class="type-sm mt-3 text-[#444e49]">
                We reply by email or phone during regular office hours (${e(s.hours)}). For time-sensitive questions, please call
                <a href="${e(s.phoneHref)}" class="tabular font-medium text-[#1e5645] underline underline-offset-4">${e(s.phoneDisplay)}</a>.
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
                  ${t}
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
  `}function I(){const t=h.map(a=>`<a href="${e(a.href)}" class="type-sm font-medium text-[#444e49] t-surface hover:text-[#19201d]">${e(a.label)}</a>`).join("");return`
    <footer class="border-t border-[#19201d]/12 bg-[#eae2d2] py-10">
      <div class="mx-auto max-w-5xl px-5 sm:px-8">
        <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <p class="font-serif-editorial text-[1.15rem] font-medium text-[#19201d]">${e(s.name)}</p>
            <p class="type-sm tabular mt-1.5 text-[#444e49]">${e(s.fullAddress)} · ${e(s.phoneDisplay)}</p>
            <p class="type-sm mt-1 text-[#444e49]">${e(s.serviceArea)}</p>
          </div>

          <nav aria-label="Footer navigation" class="flex flex-wrap items-center gap-6">
            ${t}
            <a href="${e(s.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="type-sm font-medium text-[#1e5645] t-surface hover:text-[#164234]">
              Google Maps
            </a>
          </nav>
        </div>

        <div class="mt-8 flex flex-col justify-between gap-2 border-t border-[#19201d]/12 pt-6 sm:flex-row sm:items-center">
          <p class="type-sm text-[#444e49]">${e(s.copyright)}</p>
          <p class="type-sm text-[#444e49]">${e(s.disclaimer)}</p>
        </div>
      </div>
    </footer>
  `}const x=document.getElementById("root");x&&(x.innerHTML=`
    <div class="min-h-screen bg-[#eae2d2] text-[#19201d]">
      ${M()}
      <main>
        ${C()}
        ${P()}
        ${E()}
        ${L()}
      </main>
      ${I()}
    </div>
  `);const c=document.getElementById("menu-toggle"),g=document.getElementById("mobile-nav"),y=document.getElementById("menu-icon-open"),b=document.getElementById("menu-icon-close");function S(t){!c||!g||!y||!b||(g.classList.toggle("hidden",!t),y.classList.toggle("hidden",t),b.classList.toggle("hidden",!t),c.setAttribute("aria-expanded",String(t)),c.setAttribute("aria-label",t?"Close navigation menu":"Open navigation menu"))}c==null||c.addEventListener("click",()=>{const t=c.getAttribute("aria-expanded")==="true";S(!t)});document.querySelectorAll("[data-mobile-link]").forEach(t=>{t.addEventListener("click",()=>S(!1))});const d=document.getElementById("contact-form"),m=document.getElementById("contact-confirmation"),v=document.getElementById("confirm-name"),$=document.getElementById("confirm-topic"),f=document.getElementById("contact-reset");d==null||d.addEventListener("submit",t=>{t.preventDefault();const a=new FormData(d),i=String(a.get("name")??"").trim(),p=String(a.get("email")??"").trim(),n=String(a.get("topic")??w[0]).trim(),o=String(a.get("message")??"").trim();!i||!p||!o||(v&&(v.textContent=i),$&&($.textContent=n),d.classList.add("hidden"),m==null||m.classList.remove("hidden"))});f==null||f.addEventListener("click",()=>{d==null||d.reset(),m==null||m.classList.add("hidden"),d==null||d.classList.remove("hidden")});
