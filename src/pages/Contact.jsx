import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import ContactInfoCard from "../components/ui/ContactInfoCard";
import ContactForm from "../components/forms/ContactForm";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <PageHero
        badge="Contact Us"
        title="Let's Bring Your Ideas To Life."
        description="Have a project in mind? We'd love to hear from you."
      />

      {/* Contact Information */}
      <Section>

        <SectionHeading
          badge="Get In Touch"
          title="We're Here To Help"
          description="Reach out to us for printing, branding or packaging solutions."
        />

        <div className="grid gap-6 md:grid-cols-2">

          <ContactInfoCard
            icon={<Phone size={28} />}
            title="Phone"
            value="+91 98765 43210"
          />

          <ContactInfoCard
            icon={<Mail size={28} />}
            title="Email"
            value="info@printcraft.com"
          />

          <ContactInfoCard
            icon={<MapPin size={28} />}
            title="Address"
            value="Hyderabad, Telangana"
          />

          <ContactInfoCard
            icon={<Clock size={28} />}
            title="Working Hours"
            value="Mon - Sat | 9 AM - 7 PM"
          />

        </div>

      </Section>
      <Section>

  <SectionHeading
    badge="Send Us A Message"
    title="Let's Discuss Your Next Project"
    description="Fill out the form below and our team will get back to you as soon as possible."
  />

  <div className="grid gap-10 lg:grid-cols-2">

    {/* Contact Form */}

    <div className="rounded-[32px] bg-white p-8 shadow-lg">

      <ContactForm />

    </div>

    {/* Google Map */}

    <div className="overflow-hidden rounded-[32px] shadow-lg">

      <iframe
        title="PrintCraft Location"
        src="https://www.google.com/maps?q=Hyderabad&output=embed"
        width="100%"
        height="100%"
        className="min-h-[500px] border-0"
        loading="lazy"
        allowFullScreen
      />

    </div>

  </div>

</Section>
    </>
  );
}