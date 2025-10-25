import { CheckCircle, Users, Lightbulb, Target, ShieldCheck, Smile } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Why Choose Us - Baseten Africa',
  description: 'Discover what makes Baseten Africa unique and the best choice for your learning journey.',
};

const features = [
  {
    icon: <Lightbulb className="h-10 w-10 text-accent" />,
    title: "Expert-Led Curriculum",
    description: "Our courses are designed and taught by industry veterans and academic leaders, ensuring you learn relevant, up-to-date skills."
  },
  {
    icon: <Users className="h-10 w-10 text-accent" />,
    title: "Personalized Mentorship",
    description: "Receive dedicated guidance from experienced mentors who are committed to your success and ready to help you navigate challenges."
  },
  {
    icon: <Target className="h-10 w-10 text-accent" />,
    title: "Career-Focused Learning",
    description: "We focus on practical, in-demand skills that directly translate to career growth and opportunities in today's competitive job market."
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-accent" />,
    title: "Flexible & Accessible",
    description: "Learn at your own pace, on your own schedule, from anywhere in the world with our user-friendly online platform."
  },
  {
    icon: <Smile className="h-10 w-10 text-accent" />,
    title: "Supportive Community",
    description: "Join a vibrant network of like-minded learners and professionals, fostering collaboration, networking, and lifelong connections."
  },
  {
    icon: <CheckCircle className="h-10 w-10 text-accent" />,
    title: "Project-Based Approach",
    description: "Gain hands-on experience by working on real-world projects, building a strong portfolio to showcase your abilities."
  }
];

export default function WhyChooseUsPage() {
  return (
    <div className="container mx-auto px-4">
      <div className="py-12 space-y-16">
      <section className="text-left">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-6 text-foreground">Why Choose Baseten Africa?</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl">
            We are dedicated to providing an unparalleled learning experience that empowers you to achieve your goals. Here's what sets us apart:
          </p>
        </section>

        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
             <div key={index} className="bg-card p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-[1.02] flex flex-col items-center text-center">
              <div className="mb-4 p-3 bg-accent/10 rounded-full">
                {feature.icon}
              </div>
              <h2 className="text-xl font-headline font-semibold mb-2 text-foreground">{feature.title}</h2>
              <p className="text-foreground/70 text-sm">{feature.description}</p>
            </div>
          ))}
        </section>
        
        <section className="bg-secondary/30 p-8 md:p-12 rounded-lg shadow-sm text-center">
          <h2 className="text-3xl font-headline font-bold mb-6 text-foreground">
            Ready to Elevate Your Skills?
          </h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            Join thousands of successful learners who have transformed their careers with Baseten Africa. Your journey to excellence begins now.
          </p>
          <div className="space-x-4">
              <Button asChild size="lg">
                <Link href="/courses">Explore Courses</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/register">Register Now</Link>
              </Button>
          </div>
        </section>
        
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-headline font-bold mb-4 text-left text-foreground">Our Commitment to You</h2>
            <p className="text-foreground/80 mb-4 leading-relaxed">
              At Baseten Africa, we're more than just an online learning platform; we're your partners in growth. We are committed to providing continuous support, updated content, and a learning environment that inspires innovation and fosters success. We believe in your potential and are here to help you unlock it every step of the way.
            </p>
            <ul className="space-y-2 text-foreground/70">
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-500 mr-2" /> High-quality, engaging course material.</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-500 mr-2" /> Access to a network of industry professionals.</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-500 mr-2" /> Resources for career advancement and job placement.</li>
            </ul>
          </div>
          <div className="relative aspect-square w-full max-w-md mx-auto rounded-lg overflow-hidden shadow-lg">
            <Image 
              src="/images/tech-image.jpeg" 
              alt="A modern technology learning environment"
              layout="fill"
              objectFit="cover"
              />
          </div>
        </section>
      </div>
    </div>
  );
}
