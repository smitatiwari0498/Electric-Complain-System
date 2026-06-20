import ContactCards from "../Component/Contact/ContactCards";
import ContactForm from "../Component/Contact/ContactForm";
import  HeaderSection  from "../Component/HeaderSection";


const Contact = () => {
  return (
    <main className="w-full bg-[#FEF5EC]">
      <HeaderSection
        heading="Contact Us"
        content="Get in touch with the Electricity Department for support, queries, or assistance related to electricity services."
      />

      <section className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">
        <ContactCards />
        <div className="md:col-span-2">
          <ContactForm />
        </div>
      </section>
    </main>
  );
};

export default Contact;
