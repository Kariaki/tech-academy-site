import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from "next/link";
import { mockCourses } from '@/lib/data';
import { CourseCard } from '@/app/courses/components/CourseCard';

export default function LearnerDashboardPage() {
  // Mock data - replace with actual data fetching
  const enrolledCourses = [
    { id: "frontend", title: "Frontend Development", progress: 65, nextLesson: "Advanced React Patterns" },
    { id: "data-science", title: "Data Science Bootcamp", progress: 30, nextLesson: "Introduction to Pandas" },
  ];
  const upcomingAssignments = [
    { title: "React Components Quiz", dueDate: "2024-08-15", course: "Frontend Development" },
    { title: "Data Cleaning Project", dueDate: "2024-08-22", course: "Data Science Bootcamp" },
  ];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-foreground">Welcome back, Learner!</CardTitle>
          <CardDescription>Here's a quick overview of your learning journey.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/80">Continue your progress and stay on track with your goals.</p>
        </CardContent>
      </Card>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">My Courses</h2>
        {mockCourses.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 bg-transparent">
            {mockCourses.slice(0, 2).map((course, index) => (
              <CourseCard
                key={course.id}
                course={course}
                animationDelay={`${index * 0.1}s`}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">You are not enrolled in any courses yet.</p>
              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/courses">Explore Courses</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">Upcoming Deadlines</h2>
         {upcomingAssignments.length > 0 ? (
          <Card>
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {upcomingAssignments.map(assignment => (
                  <li key={assignment.title} className="flex justify-between items-center p-3 bg-secondary/50 rounded-md">
                    <div>
                      <p className="font-medium text-foreground">{assignment.title}</p>
                      <p className="text-xs text-muted-foreground">{assignment.course}</p>
                    </div>
                    <p className="text-sm font-medium text-destructive">Due: {assignment.dueDate}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">No upcoming deadlines. Great job staying on top of your work!</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}

    