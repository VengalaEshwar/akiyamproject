import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { services } from '@/lib/data';
import { MotionWrapper, slideInFromLeft, slideInFromRight } from '@/components/motion-wrapper';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
          <div className="absolute inset-0 z-0">
            <video
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <MotionWrapper className="relative z-10 p-4">
            <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tighter">
              Crafting Digital Realities
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-300 mb-8">
              Akiyam Solutions pioneers cutting-edge game development, realistic
              simulations, and advanced AI solutions to shape the future of
              digital interaction.
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/services">
                  Our Services <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </MotionWrapper>
        </section>

        <section id="services" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <MotionWrapper className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                Our Expertise
              </h2>
              <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
                We turn complex challenges into digital masterpieces across
                various domains.
              </p>
            </MotionWrapper>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <MotionWrapper key={service.slug} delay={index * 0.1}>
                  <Card
                    className="bg-card border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-2 h-full"
                  >
                    <CardHeader className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary/10 rounded-full mb-4">
                        <service.icon className="h-10 w-10 text-primary" />
                      </div>
                      <CardTitle className="font-headline text-2xl">
                        {service.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-muted-foreground mb-6">
                        {service.description}
                      </p>
                      <Button asChild variant="outline">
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
        </section>

        <section className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <MotionWrapper variants={slideInFromLeft}>
              <Image
                src="https://placehold.co/600x400.png"
                alt="Our team collaborating on a game"
                data-ai-hint="game developers meeting"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </MotionWrapper>
            <MotionWrapper variants={slideInFromRight}>
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
                Why Akiyam Solutions?
              </h2>
              <p className="text-muted-foreground mb-6 text-lg">
                We are more than just developers; we are architects of digital
                experiences. Our commitment to innovation, quality, and
                partnership sets us apart. We believe in building solutions that
                not only meet but exceed expectations, driving real value and
                engagement.
              </p>
              <Button asChild size="lg">
                <Link href="/about">
                  About Us <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </MotionWrapper>
          </div>
        </section>
      </main>
    </div>
  );
}
