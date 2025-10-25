import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { mockCourses } from "@/lib/data"; // Assuming you have some courses data
import { BookMarked } from "lucide-react";

export default function LearnerProgramPage() {
  // Mock data: courses the learner is enrolled in
  const enrolledCourses = mockCourses.slice(0, 2).map(course => ({
    ...course,
    completedLessons: Math.floor(Math.random() * (course.syllabus?.length || 5)),
    totalLessons: course.syllabus?.length || 5 + Math.floor(Math.random() * 5),
  }));

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">My Program</CardTitle>
          <CardDescription>Here are the courses you're currently enrolled in and your progress.</CardDescription>
        </CardHeader>
      </Card>

      {enrolledCourses.length > 0 ? (
        <div className="space-y-6">
          {enrolledCourses.map(course => (
            <Card key={course.id} className="overflow-hidden">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{course.title}</CardTitle>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-2">
                  <p className="text-sm font-medium text-foreground">
                    Progress: {course.completedLessons} / {course.totalLessons} lessons completed
                  </p>
                  <div className="w-full bg-muted rounded-full h-2.5 mt-1">
                    <div 
                      className="bg-accent h-2.5 rounded-full" 
                      style={{ width: `${(course.completedLessons / course.totalLessons) * 100}%` }}
                    ></div>
                  </div>
                </div>
                {course.syllabus && course.syllabus.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-sm mb-1 mt-3 text-foreground">Next lesson:</h4>
                    <p className="text-sm text-muted-foreground">
                      {course.syllabus[course.completedLessons]?.topic || "Course completed!"}
                    </p>
                  </div>
                )}
              </CardContent>
              <CardContent className="border-t pt-4">
                <Button asChild variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href={`/courses/${course.id}`}>Continue Learning</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-6 text-center">
            <BookMarked className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">You haven't enrolled in any programs yet.</p>
            <Button asChild>
              <Link href="/courses">Explore Our Courses</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
