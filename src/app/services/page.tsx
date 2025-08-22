import Link from 'next/link';
import Image from 'next/image';
import { services } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { MotionWrapper, slideInFromLeft, slideInFromRight } from '@/components/motion-wrapper';
import { cn } from '@/lib/utils';

export const metadata = {
  title: 'Our Services | Akiyam Solutions',
  description: 'Explore our services in game development, realistic simulations, and advanced AI solutions.',
};

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <MotionWrapper className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Services</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          We deliver excellence and innovation across a spectrum of digital frontiers. Discover how our expertise can bring your vision to life.
        </p>
      </MotionWrapper>

      <div className="space-y-20">
        {services.map((service, index) => (
          <div
            key={service.slug}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <MotionWrapper 
              variants={index % 2 === 0 ? slideInFromLeft : slideInFromRight}
              className={cn(index % 2 !== 0 && 'md:order-last')}
            >
              <Image
                src={service.image}
                alt={`${service.title} service`}
                data-ai-hint={service.dataAiHint}
                width={600}
                height={400}
                className="rounded-lg shadow-2xl object-cover w-full h-full"
              />
            </MotionWrapper>
            <MotionWrapper variants={index % 2 === 0 ? slideInFromRight : slideInFromLeft}>
              <div className="p-2">
                <service.icon className="h-12 w-12 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">{service.title}</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  {service.longDescription}
                </p>
                <Button asChild size="lg">
                  <Link href={`/services/${service.slug}`}>
                    Explore {service.title} <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </MotionWrapper>
          </div>
        ))}
      </div>
    </div>
  );
}
