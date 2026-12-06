import { EnvelopeIcon } from '@heroicons/react/24/outline';

const email = 'afimiafidelis95@gmail.com';
const inputStyles = 'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300';

export default function Contact() {
  return (
    <section id="Contact" aria-labelledby="contact-heading" className="scroll-mt-24 bg-[#193428] text-white">
      <div className="max-w-custom mx-auto grid gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">Contact</p>
          <h2 id="contact-heading" className="mt-3 text-4xl font-semibold tracking-tight">Let’s talk.</h2>
          <p className="mt-4 max-w-sm text-emerald-50">Have a project or a frontend role in mind? Tell me a little about it and how I can help.</p>
          <a className="mt-6 inline-flex max-w-full items-center gap-2 break-all font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300" href={`mailto:${email}`}>
            <EnvelopeIcon className="h-5 w-5 shrink-0" aria-hidden="true" />{email}
          </a>
          <p className="mt-3 text-sm text-emerald-100">You can also email me directly.</p>
        </div>
        <form action={`https://formsubmit.co/${email}`} method="POST" className="grid gap-4">
          <input type="hidden" name="_subject" value="New portfolio inquiry" />
          <input type="hidden" name="_next" value="https://afimia-folio.vercel.app/contact/sent" />
          <input type="hidden" name="_template" value="table" />
          <div hidden><input type="text" name="_honey" autoComplete="off" tabIndex={-1} /></div>

          <div>
            <label htmlFor="contact-name" className="mb-1.5 block font-medium">Your name</label>
            <input className={inputStyles} id="contact-name" name="name" autoComplete="name" maxLength={100} required />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block font-medium">Your email</label>
            <input className={inputStyles} type="email" id="contact-email" name="email" autoComplete="email" maxLength={254} required />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-1.5 block font-medium">Your message</label>
            <textarea className={inputStyles} id="contact-message" name="message" rows={5} maxLength={4000} required />
          </div>
          <p className="text-sm text-emerald-100">FormSubmit delivers your message and reply address by email.</p>
          <button className="justify-self-start rounded-lg bg-emerald-100 px-5 py-3 font-semibold text-emerald-950 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300" type="submit">Send message</button>
        </form>
      </div>
    </section>
  );
}
