import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { MotionWrapper, slideInFromLeft, slideInFromRight } from '@/components/motion-wrapper';
import { cn } from '@/lib/utils';


export const metadata = {
  title: 'Our Products | Akiyam Solutions',
  description: 'Discover the innovative products developed by Akiyam Solutions, from immersive games to advanced simulation software.',
};

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <MotionWrapper className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Products</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          A showcase of our passion for innovation and our commitment to quality. Each product is a testament to our team's creativity and technical expertise.
        </p>
      </MotionWrapper>

      <div className="space-y-20">
        {products.map((product, index) => (
           <div
            key={product.slug}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <MotionWrapper 
              variants={index % 2 === 0 ? slideInFromLeft : slideInFromRight}
              className={cn(index % 2 !== 0 && 'md:order-last')}
            >
              <Image
                src={product.image}
                alt={product.name}
                data-ai-hint={product.dataAiHint}
                width={600}
                height={400}
                className="rounded-lg shadow-2xl object-cover w-full h-full"
              />
            </MotionWrapper>
            <MotionWrapper variants={index % 2 === 0 ? slideInFromRight : slideInFromLeft}>
              <div className="p-2">
                <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">{product.name}</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  {product.description}
                </p>
                <Button asChild size="lg">
                  <Link href={`/products/${product.slug}`}>
                    View Product <ArrowRight className="ml-2 h-5 w-5" />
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
