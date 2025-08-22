import Image from 'next/image';
import { team } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Target, Eye, Rocket } from 'lucide-react';
import { MotionWrapper, slideInFromLeft, slideInFromRight } from '@/components/motion-wrapper';

export const metadata = {
  title: 'About Us | Akiyam Solutions',
  description: 'Learn about the mission, vision, and the talented team behind Akiyam Solutions.',
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-card py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <MotionWrapper>
            <h1 className="text-4xl md:text-6xl font-headline font-bold">About Akiyam Solutions</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground mt-4">
              We are innovators, creators, and problem-solvers dedicated to pushing the boundaries of digital technology.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <MotionWrapper className="space-y-8" variants={slideInFromLeft}>
              <div className="flex gap-6 items-start">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-headline font-bold">Our Mission</h2>
                  <p className="text-muted-foreground mt-2 leading-relaxed">
                    To design and develop world-class digital solutions that entertain, educate, and empower users, transforming complex challenges into seamless, engaging experiences.
                  </p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-headline font-bold">Our Vision</h2>
                  <p className="text-muted-foreground mt-2 leading-relaxed">
                    To be a global leader in interactive technology, pioneering the future of gaming, simulation, and artificial intelligence to create a more connected and intelligent world.
                  </p>
                </div>
              </div>
            </MotionWrapper>
            <MotionWrapper delay={0.2} variants={slideInFromRight}>
              <Image
                src="https://placehold.co/600x600.png"
                alt="Abstract representation of vision"
                data-ai-hint="futuristic tech"
                width={600}
                height={600}
                className="rounded-lg shadow-lg"
              />
            </MotionWrapper>
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <MotionWrapper className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Meet the Team</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
              The brilliant minds behind our success.
            </p>
          </MotionWrapper>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {team.map((member, index) => (
              <MotionWrapper key={member.name} delay={index * 0.1} className="text-center">
                <Avatar className="h-24 w-24 mx-auto mb-4 ring-2 ring-primary ring-offset-4 ring-offset-card">
                  <AvatarImage src={member.avatar} alt={member.name} data-ai-hint={member.dataAiHint} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="font-headline font-semibold text-lg">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
