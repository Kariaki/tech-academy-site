import { Button } from "@/components/ui/button";
import { CheckCircle, Calendar, Clock, Users, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MentorCard } from "@/components/mentors/MentorCard";
import { mockMentors } from "@/lib/data";

export const metadata = {
  title: 'Free 3 Weeks Bootcamp - Baseten Africa',
  description: 'Join our immersive Software Engineering Bootcamp and launch your career in tech. Registration is now open.',
};

const whatYoullLearn = [
  "Software testing fundamentals and best practices",
  "Introduction to web development with HTML, CSS & JavaScript",
  "Basics of mobile development with cross-platform tools",
  "UI/UX design principles for creating intuitive interfaces",
  "Hands-on experience building a live, real-world project",
  "Career coaching and portfolio-building guidance",
];

export default function BootcampPage() {
  return (
    <div className="bg-secondary/30">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4">
            Kickstart Your Tech Career in Just 3 Weeks
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-primary-foreground/80 mb-8">
            Our immersive Tech Bootcamp is designed to take you from foundational concepts to job-ready skills. Registration is now open for our next cohort!
          </p>
          <Button asChild size="lg" className="h-14 px-8 bg-accent text-accent-foreground hover:bg-accent/90 transform transition-transform duration-300 hover:scale-105">
            <Link href="/register?courseNameDisplay=Software%20Engineering%20Bootcamp&courseNameToRegister=bootcamp-swe&isBootcamp=true">
              Reserve Your Spot Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-2 space-y-12">
            {/* What You'll Learn Section */}
            <section>
              <h2 className="text-3xl font-headline font-bold mb-6 text-foreground">What You'll Learn</h2>
              <p className="text-lg text-foreground/80 mb-8">
                This bootcamp is a comprehensive, hands-on program covering the most in-demand skills in the tech industry.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {whatYoullLearn.map((item, index) => (
                  <div key={index} className="flex items-start p-4 bg-card rounded-lg shadow-sm">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
                    <span className="text-foreground/90">{item}</span>
                  </div>
                ))}
              </div>
            </section>
            
            {/* Image Section */}
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/bootcamp-image.png"
                alt="Students collaborating in a bootcamp environment"
                fill
                className="object-cover"
              />
            </div>

            {/* Meet Your Instructors Section */}
            <section>
              <h2 className="text-3xl font-headline font-bold mb-6 text-foreground">Meet Your Instructors</h2>
              <p className="text-lg text-foreground/80 mb-8">
                Learn from industry experts who are passionate about sharing their knowledge and helping you succeed.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <MentorCard
                  mentor={{
                    id: "akunna-wosu",
                    name: "Akunna Wosu",
                    specialization: "Quality Assurance Engineer",
                    bio: "Quality Assurance Specialist | Ensuring Excellence in Software Delivery | Proficient in Test Automation, Manual Testing, and Quality Improvement | Dedicated to Enhancing User Experience and Operational Efficiency",
                    photoUrl: "/images/akunna-wosu.jpg",
                  }}
                />
                <MentorCard
                  mentor={{
                    id: "wisdom-okon",
                    name: "Wisdom Okon",
                    specialization: "UI/UX Expert",
                    photoUrl: "/images/wisdom-okon.jpg",
                  }}
                />
                
                <MentorCard
                  mentor={{
                    id: "kariaki-ebilate",
                    name: "Kariaki Ebilate",
                    specialization: "Lead Mentor",
                    bio: "Senior software engineer, with 8 years of programming experience.",
                    photoUrl: "/images/ebilate.jpeg",
                  }}
                />
              </div>
            </section>
          </div>

          {/* Right Column (Sticky CTA Card) */}
          <div className="lg:sticky top-24 self-start">
            <div className="bg-card p-6 rounded-xl shadow-lg border border-primary/10">
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">Bootcamp Details</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-3 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Cohort Starts</p>
                    <p className="font-semibold text-primary">July 14, 2025</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-3 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-semibold">3 Weeks, Full-Time</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-3 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Format</p>
                    <p className="font-semibold">Online, Instructor-Led</p>
                  </div>
                </div>
              </div>

              <div className="bg-destructive/10 text-destructive border-l-4 border-destructive p-3 rounded-r-lg mb-6">
                <p className="text-sm font-semibold">Registration Deadline:</p>
                <p className="text-sm">Sunday, July 13, 2025</p>
              </div>

              <Button asChild size="lg" className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground transform transition-transform duration-300 hover:scale-105">
                <Link href="/register?courseNameDisplay=Software%20Engineering%20Bootcamp&courseNameToRegister=bootcamp-swe&isBootcamp=true">
                  Apply Now
                </Link>
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-3">Seats are limited. Apply early to secure your spot!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
