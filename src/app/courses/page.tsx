import { mockCourses } from '@/lib/data';
import { CourseCard } from './components/CourseCard';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
// We will implement client side filtering later if needed. For now, all courses are shown.

export const metadata = {
  title: 'Course Catalog - Baseten Africa',
  description: 'Explore our wide range of courses designed to help you succeed.',
};

export default function CoursesPage() {
  // const [searchTerm, setSearchTerm] = useState('');
  // const filteredCourses = mockCourses.filter(course => 
  //   course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //   course.description.toLowerCase().includes(searchTerm.toLowerCase())
  // );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-12">
        <section className="text-left py-10 md:py-16 bg-secondary/30 rounded-lg shadow-sm">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-foreground">Our Courses</h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl">
            Find the perfect course to advance your skills and career.
          </p>
        </section>
        
        {/* Search and Filter Section - Placeholder for now */}
        {/* <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              type="search" 
              placeholder="Search courses..." 
              className="pl-10 w-full md:w-1/2 lg:w-1/3"
              // value={searchTerm}
              // onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div> */}

        <section>
          {mockCourses.length === 0 ? (
            <p className="text-center text-muted-foreground text-lg">No courses available at the moment. Please check back later.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {mockCourses.map((course, index) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  animationDelay={`${index * 0.1}s`} 
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
