import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
          <CardTitle className="font-headline">Welcome back, Learner!</CardTitle>
          <CardDescription>Here's a quick overview of your learning journey.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/80">Continue your progress and stay on track with your goals.</p>
        </CardContent>
      </Card>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-primary">My Courses</h2>
        {enrolledCourses.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {enrolledCourses.map(course => (
              <Card key={course.id}>
                <CardHeader>
                  <CardTitle className="text-xl font-headline">{course.title}</CardTitle>
                  <CardDescription>Next up: {course.nextLesson}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={course.progress} className="w-full mb-2 h-3" />
                  <p className="text-sm text-muted-foreground">{course.progress}% complete</p>
                </CardContent>
                <CardContent className="pt-0">
                   <Button variant="outline" asChild className="w-full mt-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                     <Link href={`/courses/${course.id}`}>Go to Course <ArrowRight className="ml-2 h-4 w-4"/></Link>
                   </Button>
                </CardContent>
              </Card>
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
        <h2 className="text-2xl font-headline font-semibold mb-4 text-primary">Upcoming Deadlines</h2>
         {upcomingAssignments.length > 0 ? (
          <Card>
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {upcomingAssignments.map(assignment => (
                  <li key={assignment.title} className="flex justify-between items-center p-3 bg-secondary/50 rounded-md">
                    <div>
                      <p className="font-medium text-primary">{assignment.title}</p>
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
