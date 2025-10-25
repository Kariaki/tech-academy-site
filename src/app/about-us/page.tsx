import Image from 'next/image';

export const metadata = {
  title: 'About Us - Baseten Africa',
  description: 'Learn more about Baseten Africa, our mission, and our team.',
};

export default function AboutUsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 p-8">
      <section className="text-left">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-6 text-foreground">About Baseten Africa</h1>
        <p className="text-lg md:text-xl text-foreground/80">
          Empowering individuals through accessible, high-quality education and fostering a community of lifelong learners.
        </p>
      </section>

      <section className="relative aspect-video w-full rounded-lg overflow-hidden shadow-xl">
        <Image 
          src="/images/about-us-image.jpg" 
          alt="Baseten Africa Team or Learning Environment" 
          layout="fill" 
          objectFit="cover"
          data-ai-hint="team collaboration education"
        />
      </section>

      <section className="prose prose-sm sm:prose-base lg:prose-lg xl:prose-xl">
        <h2 className="font-headline text-foreground">Our Mission</h2>
        <p>At Baseten Africa, our mission is to democratize education by providing top-tier learning experiences that are both affordable and engaging. We believe that everyone deserves the opportunity to acquire new skills, advance their careers, and pursue their passions, regardless of their background or location.</p>

        <h2 className="font-headline text-foreground">Our Vision</h2>
        <p>We envision a world where learning knows no boundaries. A world where individuals are equipped with the knowledge and tools to tackle complex challenges, innovate, and contribute meaningfully to society. Baseten Africa aims to be a catalyst for this change, one learner at a time.</p>
        
        <h2 className="font-headline text-foreground">What We Do</h2>
        <p>Baseten Africa offers a diverse range of online courses and programs meticulously designed and taught by industry experts and seasoned academics. Our curriculum focuses on practical, in-demand skills, ensuring that our learners are well-prepared for the evolving job market. We emphasize:</p>
        <ul>
          <li><strong>Interactive Learning:</strong> Engaging content, hands-on projects, and real-world case studies.</li>
          <li><strong>Expert Mentorship:</strong> Personalized guidance and support from experienced mentors.</li>
          <li><strong>Community Building:</strong> A collaborative environment for learners to connect, share, and grow together.</li>
          <li><strong>Flexible Pacing:</strong> Learn at your own speed, on your own schedule, from anywhere in the world.</li>
        </ul>

        <h2 className="font-headline text-foreground">Our Values</h2>
        <ul>
          <li><strong>Excellence:</strong> We are committed to providing the highest quality educational content and support.</li>
          <li><strong>Accessibility:</strong> We strive to make learning open and available to everyone.</li>
          <li><strong>Innovation:</strong> We continuously adapt and improve our platform and offerings to meet the needs of modern learners.</li>
          <li><strong>Integrity:</strong> We operate with transparency and honesty in all our interactions.</li>
          <li><strong>Community:</strong> We foster a supportive and inclusive learning environment.</li>
        </ul>

        <p>Join us at Baseten Africa and take the next step in your educational journey. Together, let's build a brighter future.</p>
      </section>
    </div>
  );
}
