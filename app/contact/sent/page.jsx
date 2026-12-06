import Link from 'next/link';

export const metadata = {
  title: 'Message submitted | Fidelis Afimia',
  robots: { index: false, follow: false },
};

export default function ContactSentPage() {
  return (
    <section className="folio-hero py-20" aria-labelledby="contact-sent-heading">
      <div className="max-w-custom mx-auto px-5">
        <p className="folio-kicker">Contact</p>
        <h1 id="contact-sent-heading" className="mt-3 text-4xl font-semibold">Thanks for reaching out.</h1>
        <p className="folio-muted mt-4">Your message was submitted. I’ll reply to the email address you entered.</p>
        <Link className="folio-button mt-6" href="/#Contact">Back to the portfolio</Link>
      </div>
    </section>
  );
}
