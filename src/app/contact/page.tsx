import { ContactForm } from '@/components/contact-form';
import { Mail, Phone, MapPin, Twitter, Linkedin, Github } from 'lucide-react';
import { MotionWrapper, slideInFromLeft, slideInFromRight } from '@/components/motion-wrapper';

export const metadata = {
  title: 'Contact Us | Akiyam Solutions',
  description: 'Get in touch with the Akiyam Solutions team. We\'re here to answer your questions about our services, products, and career opportunities.',
};

const glowingIconHover = "hover:text-primary hover:drop-shadow-[0_0_5px_hsl(var(--primary))] transition-all duration-300";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <MotionWrapper className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Get in Touch</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Have a project in mind, a question about our work, or just want to say hello? We'd love to hear from you.
        </p>
      </MotionWrapper>

      <MotionWrapper>
        <div className="grid md:grid-cols-12 gap-12 bg-card p-8 md:p-12 rounded-lg border">
          <MotionWrapper className="md:col-span-5 space-y-8" variants={slideInFromLeft}>
            <div>
              <h2 className="text-2xl font-headline font-bold mb-4">Contact Information</h2>
              <p className="text-muted-foreground mb-6">Fill out the form, or reach out to us using the details below. We look forward to connecting with you.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-primary" />
                  <a href="mailto:contact@akiyam.com" className="text-muted-foreground hover:text-primary transition-colors">contact@akiyam.com</a>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-primary" />
                  <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors">(123) 456-7890</a>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="h-6 w-6 text-primary" />
                  <p className="text-muted-foreground">123 Innovation Drive, Tech City, TX 75001</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-headline font-bold mb-4">Follow Us</h3>
              <div className="flex space-x-6">
                <a href="#" aria-label="Twitter"><Twitter className={glowingIconHover}/></a>
                <a href="#" aria-label="LinkedIn"><Linkedin className={glowingIconHover}/></a>
                <a href="#" aria-label="GitHub"><Github className={glowingIconHover}/></a>
              </div>
            </div>
          </MotionWrapper>
          <MotionWrapper className="md:col-span-7" variants={slideInFromRight} delay={0.2}>
            <ContactForm />
          </MotionWrapper>
        </div>
      </MotionWrapper>
    </div>
  );
}
