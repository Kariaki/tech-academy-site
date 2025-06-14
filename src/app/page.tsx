import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MentorCard } from "@/components/mentors/MentorCard";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { mockMentors, mockFaqItems, mockCourses } from "@/lib/data";
import { ChevronRight, Lightbulb, Users, Target } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* Hero Section */}
      <section className="text-center py-12 md:py-20 bg-gradient-to-br from-background to-secondary/30 rounded-lg shadow-sm">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold mb-6 text-primary">
            Unlock Your Potential with Academia
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto mb-8">
            Explore cutting-edge courses, learn from industry experts, and achieve your career goals. Your journey to mastery starts here.
          </p>
          <div className="space-x-4">
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
 <Link href="/courses">
                Explore Courses <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/register">
                Login
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Courses Preview (Optional) */}
      <section className="text-center">
         <h2 className="text-3xl md:text-4xl font-headline font-bold mb-12 text-primary">
          Featured Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {mockCourses.slice(0,3).map(course => (
            <div key={course.id} className="bg-card rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <Image src={course.imageUrl || "https://placehold.co/600x400.png"} alt={course.title} width={600} height={400} className="w-full h-48 object-cover" data-ai-hint="technology education"/>
              <div className="p-6">
                <h3 className="text-xl font-headline font-semibold mb-2 text-primary">{course.title}</h3>
                <p className="text-sm text-foreground/70 mb-4 line-clamp-3">{course.description}</p>
                <Button variant="link" asChild className="text-accent p-0">
                  <Link href={`/courses/${course.id}`}>Learn More <ChevronRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/courses">View All Courses</Link>
        </Button>
      </section>






      {/* Why Academia? Section */}
      <section>
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-primary">
          Why Choose Academia?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <Lightbulb className="h-12 w-12 text-accent mb-4" />
            <h3 className="text-xl font-headline font-semibold mb-2 text-primary">Expert Mentors</h3>
            <p className="text-foreground/70">Learn from seasoned professionals passionate about sharing their knowledge.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <Users className="h-12 w-12 text-accent mb-4" />
            <h3 className="text-xl font-headline font-semibold mb-2 text-primary">Interactive Learning</h3>
            <p className="text-foreground/70">Engage with hands-on projects, real-world case studies, and collaborative assignments.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <Target className="h-12 w-12 text-accent mb-4" />
            <h3 className="text-xl font-headline font-semibold mb-2 text-primary">Career Focused</h3>
            <p className="text-foreground/70">Gain practical skills that are in high demand in today's job market.</p>
          </div>
        </div>
      </section>

      {/* Featured Courses Preview (Optional) */}
      <section className="text-center">
 <h2 className="text-3xl md:text-4xl font-headline font-bold mb-12 text-primary">
          Featured Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {mockCourses.slice(0,3).map(course => (
            <div key={course.id} className="bg-card rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <Image src={course.imageUrl || "https://placehold.co/600x400.png"} alt={course.title} width={600} height={400} className="w-full h-48 object-cover" data-ai-hint="technology education"/>
              <div className="p-6">
                <h3 className="text-xl font-headline font-semibold mb-2 text-primary">{course.title}</h3>
                <p className="text-sm text-foreground/70 mb-4 line-clamp-3">{course.description}</p>
                <Button variant="link" asChild className="text-accent p-0">
                  <Link href={`/courses/${course.id}`}>Learn More <ChevronRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/courses">View All Courses</Link>
        </Button>
      </section>


      {/* Mentor Information Section */}
      <section>
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-primary">
          Meet Our Mentors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockMentors.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-primary">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={mockFaqItems} />
      </section>
    </div>
  );
}
