import { notFound } from 'next/navigation';
import Image from 'next/image';
import { services } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';
import { MotionWrapper, slideInFromLeft, slideInFromRight } from '@/components/motion-wrapper';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.title} | Akiyam Solutions`,
    description: service.longDescription,
  };
}


export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={`${service.title} background`}
            data-ai-hint={service.dataAiHint}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <MotionWrapper className="relative z-10 p-4 text-center">
          <service.icon className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tight">{service.title}</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-300">
            {service.description}
          </p>
        </MotionWrapper>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-12 gap-12">
            <MotionWrapper className="md:col-span-8" variants={slideInFromLeft}>
              <h2 className="text-3xl font-headline font-bold mb-4">About our {service.title} Service</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{service.longDescription}</p>
            </MotionWrapper>
            <MotionWrapper className="md:col-span-4" delay={0.2} variants={slideInFromRight}>
              <Card className="bg-card sticky top-24">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Key Benefits</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {service.benefits.map((benefit, index) => (
                      <li key={benefit.title} className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold">{benefit.title}</h4>
                          <p className="text-sm text-muted-foreground">{benefit.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4">
              <MotionWrapper className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold">Use Cases</h2>
                  <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
                      See how our {service.title} services are applied in real-world scenarios.
                  </p>
              </MotionWrapper>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {service.useCases.map((useCase, index) => (
                      <MotionWrapper key={useCase.title} delay={index * 0.1}>
                          <Card className="text-center h-full border-transparent hover:border-primary bg-background transition-colors duration-300">
                              <CardHeader>
                                  <div className="mx-auto w-fit p-4 bg-primary/10 rounded-full mb-4">
                                      <useCase.icon className="h-10 w-10 text-primary" />
                                  </div>
                                  <CardTitle className="font-headline">{useCase.title}</CardTitle>
                              </CardHeader>
                              <CardContent>
                                  <p className="text-muted-foreground">{useCase.description}</p>
                              </CardContent>
                          </Card>
                      </MotionWrapper>
                  ))}
              </div>
          </div>
      </section>
    </div>
  );
}
