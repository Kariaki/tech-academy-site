
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { mockMentors, mockFaqItems, mockCourses } from "@/lib/data";
import { ChevronRight, Lightbulb, Users, Target, LogIn, School, Briefcase, Rocket, ArrowRight, Search, FileText, MessageSquare, Star } from "lucide-react";
import Image from "next/image";
import { CourseCard } from "@/app/courses/components/CourseCard";
import { TechPathQuiz } from "@/components/quiz/TechPathQuiz";

export default function Home() {

  return (
    <>
      <section className="relative w-full">
        <div className="relative w-full h-[400px] md:h-[650px] lg:h-[700px]">
          <Image 
            src="/images/hero-section.png" 
            alt="An engaging hero image showing a vibrant and diverse group of students learning"
            fill
            className="object-cover"
            priority
            data-ai-hint="diverse students learning"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="absolute inset-0 flex flex-col items-start justify-center text-left text-white p-4">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold mb-10 text-white">Africa’s Launchpad for Future Tech Stars.</h1>
            
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="h-14 px-8 transform transition-transform duration-300 hover:scale-105">
                <Link href="/courses">
                  Explore Courses <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
               <Button size="lg" variant="outline" asChild className="border-white text-white bg-transparent hover:bg-white hover:text-primary h-14 px-8 transform transition-transform duration-300 hover:scale-105">
                <Link href="/bootcamp">
                  Join Bootcamp
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pt-16 md:pt-24">
        <div className="w-full py-16 md:py-24" style={{ backgroundColor: '#EEF7FF' }}>
          <section className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-left mb-12 text-foreground">Why Baseten Africa</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-[1.02]">
                    <Lightbulb className="h-12 w-12 text-accent mb-4" />
                    <h3 className="text-xl font-headline font-semibold mb-2 text-foreground">Expert Mentors</h3>
                    <p className="text-foreground/70">Learn directly from experienced professionals that are currently working in the industry</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-[1.02]">
                    <Users className="h-12 w-12 text-accent mb-4" />
                    <h3 className="text-xl font-headline font-semibold mb-2 text-foreground">Interactive Learning</h3>
                    <p className="text-foreground/70">Engage with hands-on projects, real-world case studies, and collaborative assignments.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-[1.02]">
                    <Target className="h-12 w-12 text-accent mb-4" />
                    <h3 className="text-xl font-headline font-semibold mb-2 text-foreground">Career Focused</h3>
                    <p className="text-foreground/70">Our mission is to make you employable — with career support, project experience, and confidence-building.</p>
                </div>
              </div>
          </section>
        </div>
      </div>

      <section className="w-full py-16 md:py-24 mt-16 md:mt-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-left mb-16 text-foreground">Our Courses & Programs</h2>
</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
            {mockCourses.map((course, index) => (
 <CourseCard
 key={course.id}
 course={course}
 animationDelay={`${index * 0.1}s`}
 />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-4 text-foreground">Not Sure Where to Start? Find Your Tech Path</h2>
        <p className="text-lg text-foreground/80 text-center mb-12">Take our quick quiz to discover the tech course that matches your interests and strengths.</p>
        <TechPathQuiz />
      </section>
      
      <div className="container mx-auto px-4 py-16 md:py-24">
        <section>
          <div className="text-left">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 text-foreground">We Don’t Just Train You — We Help You Get Opportunities</h2>
            <p className="max-w-3xl text-lg text-foreground/80 mb-12">
              At Baseten Africa, your success doesn’t end at graduation. We guide you through finding jobs, securing freelance clients, and preparing for interviews — so you're truly ready for the tech industry.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4 p-6 bg-card rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Search className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-1">Job Search Guidance</h3>
                <p className="text-foreground/70">Learn how to find beginner-friendly tech job opportunities.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-6 bg-card rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Briefcase className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-1">Client Hunting Tips</h3>
                <p className="text-foreground/70">We’ll show you how to position yourself and secure freelance work.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-6 bg-card rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <FileText className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-1">CV & LinkedIn Optimization</h3>
                <p className="text-foreground/70">Get help crafting a profile that gets noticed.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-6 bg-card rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <MessageSquare className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-1">Interview Preparation</h3>
                <p className="text-foreground/70">Mock interviews and expert coaching to boost your confidence.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-6 bg-card rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Star className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-1">Portfolio Showcasing</h3>
                <p className="text-foreground/70">Build a project portfolio that proves your skills.</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-12">
            <Button size="lg" asChild className="h-14 px-8 transform transition-transform duration-300 hover:scale-105">
              <Link href="/register">
                Start Your Tech Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </div>

      <section className="bg-yellow-400/10 w-full py-16 md:py-24">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
           <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
              <Image 
                src="/images/bootcamp-image.png"
                alt="Students collaborating in a bootcamp environment"
                fill
                className="object-cover"
                data-ai-hint="programming bootcamp students"
              />
            </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 text-primary">
              Upcoming 3 weeks bootcamp
            </h2>
            <p className="text-lg text-foreground/80 mb-6">
              Our next cohort is filling up fast! Don't miss your chance to build a rewarding career in tech. Secure your spot before the deadline.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8 text-left">
              <div>
                <p className="text-sm text-muted-foreground">Cohort Starts</p>
                <p className="text-lg font-semibold text-primary">July 14, 2025</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registration Deadline</p>
                <p className="text-lg font-semibold text-destructive">July 13, 2025</p>
              </div>
            </div>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground w-full md:w-auto h-14 px-8 transform transition-transform duration-300 hover:scale-105">
              <Link href="/bootcamp">
                Enroll now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-24">


        <section className="max-w-3xl mx-auto mt-16 md:mt-24">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-primary">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={mockFaqItems} />
        </section>
      </div>
    </>
  );
}
