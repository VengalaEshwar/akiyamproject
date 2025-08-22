import Link from 'next/link';
import { services } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { MotionWrapper } from '@/components/motion-wrapper';

export const metadata = {
  title: 'Our Services | Akiyam Solutions',
  description: 'Explore our services in game development, realistic simulations, and advanced AI solutions.',
};

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <MotionWrapper className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Services</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          We deliver excellence and innovation across a spectrum of digital frontiers. Discover how our expertise can bring your vision to life.
        </p>
      </MotionWrapper>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <MotionWrapper key={service.slug} delay={index * 0.1}>
            <Card className="h-full flex flex-col bg-card border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <service.icon className="h-12 w-12 text-primary" />
                </div>
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow text-center">
                <p className="text-muted-foreground mb-6 flex-grow">{service.description}</p>
                <Button asChild>
                  <Link href={`/services/${service.slug}`}>
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </MotionWrapper>
        ))}
      </div>
    </div>
  );
}
