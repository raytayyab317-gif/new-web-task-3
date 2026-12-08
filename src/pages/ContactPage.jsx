import ContactDetails from '../views/contact/ContactDetails';
import ContactForm from '../views/contact/ContactForm';
import ContactHero from '../views/contact/ContactHero';

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <ContactDetails />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
