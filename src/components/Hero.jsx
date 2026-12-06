import { FiArrowDownRight, FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Hero() {
  return (
    <section id="hero" className="folio-hero">
      <div className="max-w-custom mx-auto px-5 py-16 md:py-24 grid gap-10 md:grid-cols-[1.4fr_1fr] items-center">
        <div>
          <p className="folio-kicker">Fidelis Afimia · Frontend developer</p>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
            React web apps and Webflow sites
          </h1>
          <p className="folio-muted mt-6 max-w-xl leading-relaxed text-lg">
            I build dashboards, booking and checkout flows, and responsive business websites.
            I work with React and TypeScript for web apps, and Webflow for sites your team can update.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="folio-button folio-button--primary" href="#Project">See my work <FiArrowDownRight aria-hidden="true" /></a>
            <a className="folio-button" href="#Contact">Get in touch <FiArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 items-center">
            <a className="folio-link" href="https://docs.google.com/document/d/1_Z4IdUXV2W7glo8UuYCATbBEhy9-l85o8UJomKgz31s/edit?usp=sharing" target="_blank" rel="noopener noreferrer">Résumé</a>
            <a className="folio-link inline-flex items-center gap-1.5" href="https://github.com/Izebiafe" target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" />GitHub</a>
            <a className="folio-link inline-flex items-center gap-1.5" href="https://www.linkedin.com/in/izebiafe/" target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" />LinkedIn</a>
          </div>
        </div>
        <figure className="folio-portrait">
          <img src="/images/Afimia.png" alt="Fidelis Afimia" width="320" height="320" fetchPriority="high" />
          <figcaption>Based in Abuja, Nigeria · Open to remote work</figcaption>
        </figure>
      </div>
    </section>
  );
}
