'use client';

import { useState } from 'react';

const projects = [
  {
    id: 'digiverse', title: 'Digiverse', category: 'Web applications', type: 'Admin & client dashboards',
    tags: ['React', 'TypeScript', 'REST APIs'],
    summary: 'Built search, filters, and role-specific views for an admin dashboard and a client workspace.',
    contribution: 'At Leoserve, I integrated backend APIs and built features that helped users find and act on live data. I worked with backend engineers and QA to troubleshoot issues and verify fixes before release.',
  },
  {
    id: 'ameens-kitchen', title: 'Ameen’s Kitchen', category: 'Web applications', type: 'Restaurant ordering & reservations',
    tags: ['React', 'Frontend development', 'Checkout'],
    summary: 'Built frontend features for browsing the menu, making reservations, and placing orders.',
    contribution: 'My work at Leoserve covered menu, reservation, ordering, and checkout screens, plus settings. The project connected what guests do online with what the restaurant needs to manage.',
  },
  {
    id: 'exergie', title: 'Exergie Group', category: 'Webflow', type: 'Corporate website',
    tags: ['Webflow', 'Responsive design'],
    summary: 'Contributed to the Webflow build for Exergie Group’s public website.',
    live: 'https://www.exergiegroup.com/',
  },
  {
    id: 'tilhomes', title: 'TilHomes', category: 'Webflow', type: 'Real estate website',
    tags: ['Webflow', 'Responsive design'],
    summary: 'Contributed to the Webflow build for TilHomes’ public real estate website.',
    live: 'https://www.tilhomes.com/',
  },
  {
    id: 'leoserve-hosting', title: 'Leoserve Hosting', category: 'Business websites', type: 'Web hosting website',
    tags: ['Frontend development', 'Website updates'],
    summary: 'Contributed frontend updates to Leoserve’s Canadian web hosting site, including work on its green hosting page.',
    live: 'https://leoservehosting.com/',
  },
  {
    id: 'bookstore', title: 'Bookstore', category: 'Web applications', type: 'Open-source React project',
    tags: ['React', 'Redux'],
    summary: 'A public code sample showing a React interface and Redux state management.',
    source: 'https://github.com/Izebiafe/book-store',
  },
];

const filters = ['All work', 'Web applications', 'Webflow', 'Business websites'];

export default function Project() {
  const [filter, setFilter] = useState(filters[0]);
  const visible = projects.filter((project) => filter === filters[0] || project.category === filter);

  return (
    <section id="Project" className="folio-work scroll-mt-24 py-20 md:py-24" aria-labelledby="work-heading">
      <div className="max-w-custom mx-auto px-5">
        <div className="max-w-2xl">
          <p className="folio-kicker">Portfolio</p>
          <h2 id="work-heading" className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">Selected work</h2>
          <p className="mt-4 text-base folio-muted">Dashboards, restaurant ordering, and live business sites. Here’s what I contributed to each.</p>
        </div>
        <div className="folio-filters mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((option) => (
            <button key={option} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}>
              {option}
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">{visible.length} projects shown</span>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {visible.map((project) => (
            <article className="folio-card flex flex-col" key={project.id} id={project.id}>
              <div className={`folio-cover folio-cover--${project.id}`} aria-hidden="true">
                <span>{project.category}</span>
                <div className="folio-art"><i /><i /><i /><i /><i /></div>
              </div>
              <div className="p-6 md:p-7">
                <p className="folio-kicker">{project.type}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.title}</h3>
                <p className="folio-muted mt-3 leading-relaxed">{project.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Project technologies">
                  {project.tags.map((tag) => <li key={tag} className="folio-tag">{tag}</li>)}
                </ul>
                {project.contribution && (
                  <details className="folio-details mt-5">
                    <summary>What I built<span aria-hidden="true">+</span></summary>
                    <p className="folio-muted mt-3 leading-relaxed">{project.contribution}</p>
                  </details>
                )}
                {(project.live || project.source) && (
                  <a className="folio-link mt-5 inline-flex gap-2" href={project.live || project.source} target="_blank" rel="noopener noreferrer">
                    {project.live ? 'Visit website' : 'View source code'}<span aria-hidden="true">↗</span>
                    <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
