import { notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import type { Metadata } from 'next';
import { MotionWrapper } from '@/components/motion-wrapper';
import Link from 'next/link';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} | Akiyam Solutions`,
    description: product.description,
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0">
          <Image
            src={product.image}
            alt={`${product.name} background`}
            data-ai-hint={product.dataAiHint}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <MotionWrapper className="relative z-10 p-4 text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tight">{product.name}</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-300">
            {product.description}
          </p>
        </MotionWrapper>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <MotionWrapper>
                <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">About {product.name}</h2>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    This is a detailed description placeholder for {product.name}. Here we would elaborate on the features, benefits, and technical specifications of the product. We could discuss the technology stack, the problems it solves, and why it's a valuable asset for our customers.
                </p>
                <div className="flex gap-4">
                    <Button size="lg">
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Purchase Now
                    </Button>
                     <Button asChild size="lg" variant="secondary">
                        <Link href="/contact">
                            Request a Demo
                        </Link>
                    </Button>
                </div>
             </MotionWrapper>
             <MotionWrapper>
                <Image
                    src={product.image}
                    alt={product.name}
                    data-ai-hint={product.dataAiHint}
                    width={600}
                    height={400}
                    className="rounded-lg shadow-2xl"
                />
             </MotionWrapper>
          </div>
        </div>
      </section>
    </div>
  );
}
