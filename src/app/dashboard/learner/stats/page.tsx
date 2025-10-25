import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CheckCircle, BookOpen, Target, Award } from "lucide-react";

// Mock data for stats
// const overallProgress = 75;
// const coursesCompleted = 2;
// const averageScore = 88;
// const assignmentsSubmitted = 15;
// const quizzesTaken = 10;

// const courseStats = [
//   { name: "Frontend Dev", progress: 90, score: 92 },
//   { name: "Backend Dev", progress: 60, score: 85 },
//   { name: "Data Science", progress: 75, score: 89 },
// ];

// const weeklyActivity = [
//   { week: "W1", hours: 5 }, { week: "W2", hours: 7 }, { week: "W3", hours: 4 },
//   { week: "W4", hours: 8 }, { week: "W5", hours: 6 },
// ];

export default function LearnerStatsPage() {
  return (
    <div className="space-y-8">
      {/* <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">My Learning Statistics</CardTitle>
          <CardDescription>Track your progress, scores, and engagement.</CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{overallProgress}%</div>
            <Progress value={overallProgress} className="mt-2 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{coursesCompleted}</div>
            <p className="text-xs text-muted-foreground">+1 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{averageScore}%</div>
            <p className="text-xs text-muted-foreground">Across all assessments</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assignments Submitted</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{assignmentsSubmitted}</div>
            <p className="text-xs text-muted-foreground">Quizzes Taken: {quizzesTaken}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Course Performance</CardTitle>
            <CardDescription>Progress and scores for each course.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {courseStats.map(course => (
              <div key={course.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">{course.name}</span>
                  <span className="text-sm text-muted-foreground">Score: {course.score}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Weekly Activity</CardTitle>
            <CardDescription>Hours spent learning per week.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full p-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="week" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)'}} 
                  labelStyle={{ color: 'hsl(var(--primary))' }}
                />
                <Legend wrapperStyle={{fontSize: "12px"}} />
                <Bar dataKey="hours" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div> */}
    </div>
  );
}
