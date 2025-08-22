import Image from 'next/image';
import { products } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MotionWrapper } from '@/components/motion-wrapper';

export const metadata = {
  title: 'Our Products | Akiyam Solutions',
  description: 'Discover the innovative products developed by Akiyam Solutions, from immersive games to advanced simulation software.',
};

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <MotionWrapper className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Products</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          A showcase of our passion for innovation and our commitment to quality. Each product is a testament to our team's creativity and technical expertise.
        </p>
      </MotionWrapper>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <MotionWrapper key={product.name} delay={index * 0.1}>
            <Card className="h-full flex flex-col group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  data-ai-hint={product.dataAiHint}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{product.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <p className="text-muted-foreground mb-6 flex-grow">{product.description}</p>
                 <Button asChild variant="outline" className="mt-auto w-fit">
                    <Link href="/contact">
                      Request a Demo <ArrowRight className="ml-2 h-4 w-4" />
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
