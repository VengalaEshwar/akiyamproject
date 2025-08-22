import { jobs } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ApplicationForm } from '@/components/application-form';
import { MapPin, Clock, Briefcase } from 'lucide-react';
import { MotionWrapper, slideInFromLeft, slideInFromRight } from '@/components/motion-wrapper';

export const metadata = {
  title: 'Careers | Akiyam Solutions',
  description: 'Join our team of innovators and creators. Explore career opportunities at Akiyam Solutions.',
};


export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <MotionWrapper className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Join Our Team</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          We're looking for passionate, creative, and driven individuals to help us build the future of digital interaction. If you're ready to take on new challenges and make an impact, explore our open positions.
        </p>
      </MotionWrapper>

      <div className="grid md:grid-cols-12 gap-12">
        <MotionWrapper className="md:col-span-7" variants={slideInFromLeft}>
          <h2 className="text-3xl font-headline font-bold mb-6">Open Positions</h2>
          {jobs.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {jobs.map((job) => (
                <AccordionItem key={job.id} value={job.id}>
                  <AccordionTrigger className="hover:no-underline">
                    <div className="text-left">
                      <h3 className="text-xl font-headline font-semibold text-primary">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" />{job.type}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.location}</span>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="prose prose-invert max-w-none">
                    <p>{job.description}</p>
                    <h4 className="font-semibold text-foreground">Requirements:</h4>
                    <ul className="list-disc pl-5">
                      {job.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-12 bg-card rounded-lg">
              <h3 className="text-2xl font-headline font-semibold">No Open Positions</h3>
              <p className="text-muted-foreground mt-2">Check back soon for new opportunities!</p>
            </div>
          )}
        </MotionWrapper>
        <MotionWrapper className="md:col-span-5" delay={0.2} variants={slideInFromRight}>
           <div className="sticky top-24">
             <h2 className="text-3xl font-headline font-bold mb-6">Apply Now</h2>
             <div className="bg-card p-8 rounded-lg border">
                <ApplicationForm />
             </div>
           </div>
        </MotionWrapper>
      </div>
    </div>
  );
}
