'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockCourses } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, ListChecks, Edit2 } from 'lucide-react';

// Mock existing content for display
const mockExistingContent = [
  { id: 'c1', title: "Frontend Basics Quiz", type: "quiz", courseId: "frontend", cohort: "Spring 2024" },
  { id: 'c2', title: "API Design Assignment", type: "assignment", courseId: "backend", cohort: "Spring 2024" },
  { id: 'c3', title: "Data Visualization Project", type: "assignment", courseId: "data-science", cohort: "Fall 2023" },
];

export default function AdminContentManagementPage() {
  const { toast } = useToast();
  const [contentType, setContentType] = useState<'quiz' | 'assignment' | ''>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [courseId, setCourseId] = useState('');
  const [cohort, setCohort] = useState('');
  const [dueDate, setDueDate] = useState('');
  
  // For quiz questions
  const [questions, setQuestions] = useState([{ questionText: '', options: ['', '', '', ''], correctOptionIndex: 0 }]);

  const handleAddQuestion = () => {
    setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctOptionIndex: 0 }]);
  };

  const handleQuestionChange = (index: number, field: string, value: string | number) => {
    const newQuestions = [...questions];
    if (field === 'questionText') newQuestions[index].questionText = value as string;
    else if (field === 'correctOptionIndex') newQuestions[index].correctOptionIndex = value as number;
    setQuestions(newQuestions);
  };

  const handleOptionChange = (qIndex: number, oIndex: number, value: string) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options[oIndex] = value;
    setQuestions(newQuestions);
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contentType || !title || !courseId || !cohort) {
      toast({ title: "Error", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }
    const newContent = { contentType, title, description, courseId, cohort, dueDate, questions: contentType === 'quiz' ? questions : undefined };
    console.log("New content posted:", newContent);
    toast({ title: "Success", description: `${contentType.charAt(0).toUpperCase() + contentType.slice(1)} posted successfully!` });
    // Reset form
    setContentType(''); setTitle(''); setDescription(''); setCourseId(''); setCohort(''); setDueDate(''); setQuestions([{ questionText: '', options: ['', '', '', ''], correctOptionIndex: 0 }]);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Post New Content</CardTitle>
            <CardDescription>Create and assign quizzes or assignments to specific courses and cohorts.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contentType" className="block text-sm font-medium mb-1">Content Type *</label>
                  <Select value={contentType} onValueChange={(value) => setContentType(value as 'quiz' | 'assignment')}>
                    <SelectTrigger id="contentType">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quiz">Quiz</SelectItem>
                      <SelectItem value="assignment">Assignment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                 <div>
                  <label htmlFor="title" className="block text-sm font-medium mb-1">Title *</label>
                  <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Midterm Exam"/>
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-1">Description</label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide details about the content..."/>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="courseId" className="block text-sm font-medium mb-1">Course *</label>
                  <Select value={courseId} onValueChange={setCourseId}>
                    <SelectTrigger id="courseId">
                      <SelectValue placeholder="Select course" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockCourses.map(course => (
                        <SelectItem key={course.id} value={course.id}>{course.title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label htmlFor="cohort" className="block text-sm font-medium mb-1">Cohort *</label>
                  <Input id="cohort" value={cohort} onChange={(e) => setCohort(e.target.value)} placeholder="e.g., Spring 2024"/>
                </div>
              </div>

              <div>
                <label htmlFor="dueDate" className="block text-sm font-medium mb-1">Due Date (Optional)</label>
                <Input id="dueDate" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>

              {contentType === 'quiz' && (
                <div className="space-y-4 border p-4 rounded-md">
                  <h3 className="text-lg font-semibold text-foreground">Quiz Questions</h3>
                  {questions.map((q, qIndex) => (
                    <div key={qIndex} className="space-y-2 border-b pb-4 mb-4">
                      <label htmlFor={`qtext-${qIndex}`} className="block text-sm font-medium">Question {qIndex + 1}</label>
                      <Input id={`qtext-${qIndex}`} value={q.questionText} onChange={(e) => handleQuestionChange(qIndex, 'questionText', e.target.value)} placeholder="Enter question text"/>
                      {q.options.map((opt, oIndex) => (
                         <div key={oIndex} className="flex items-center gap-2">
                          <Input value={opt} onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)} placeholder={`Option ${oIndex + 1}`}/>
                          <input type="radio" name={`correctOpt-${qIndex}`} checked={q.correctOptionIndex === oIndex} onChange={() => handleQuestionChange(qIndex, 'correctOptionIndex', oIndex)} className="form-radio h-4 w-4 text-accent focus:ring-accent"/>
                        </div>
                      ))}
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={handleAddQuestion} size="sm">
                    <PlusCircle className="mr-2 h-4 w-4"/> Add Question
                  </Button>
                </div>
              )}

              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Post Content</Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl">Existing Content</CardTitle>
            <CardDescription>Overview of previously posted materials.</CardDescription>
          </CardHeader>
          <CardContent>
            {mockExistingContent.length > 0 ? (
              <ul className="space-y-3">
                {mockExistingContent.map(content => (
                  <li key={content.id} className="p-3 bg-secondary/30 rounded-md flex justify-between items-center">
                    <div>
                      <p className="font-medium text-foreground">{content.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {content.type.toUpperCase()} - {content.courseId} ({content.cohort})
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-center py-4">No content posted yet.</p>
            )}
             <Button variant="outline" className="w-full mt-4">
                <ListChecks className="mr-2 h-4 w-4"/> View All Content
              </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
