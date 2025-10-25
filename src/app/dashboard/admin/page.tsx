'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MoreHorizontal, Filter, Search, UserX, Eye } from "lucide-react";
import type { Student } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


const mockStudentsData: Student[] = [
  { id: 's1', firstName: 'Alice', lastName: 'Smith', email: 'alice@example.com', enrolledCourses: ['frontend', 'ux-design'], cohort: 'Spring 2024', status: 'active', progress: { 'frontend': { overallCompletion: 75, scores:{}, assignmentsSubmitted:[], quizzesTaken:[] } } },
  { id: 's2', firstName: 'Bob', lastName: 'Johnson', email: 'bob@example.com', enrolledCourses: ['backend'], cohort: 'Fall 2023', status: 'active', progress: { 'backend': { overallCompletion: 90, scores:{}, assignmentsSubmitted:[], quizzesTaken:[] } } },
  { id: 's3', firstName: 'Charlie', lastName: 'Brown', email: 'charlie@example.com', enrolledCourses: ['data-science'], cohort: 'Spring 2024', status: 'suspended', progress: { 'data-science': { overallCompletion: 40, scores:{}, assignmentsSubmitted:[], quizzesTaken:[] } } },
  { id: 's4', firstName: 'Diana', lastName: 'Prince', email: 'diana@example.com', enrolledCourses: ['frontend'], cohort: 'Fall 2023', status: 'active', progress: { 'frontend': { overallCompletion: 100, scores:{}, assignmentsSubmitted:[], quizzesTaken:[] } } },
];


export default function AdminStudentManagementPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ courses: string[], status: string[] }>({ courses: [], status: [] });

  useEffect(() => {
    // Simulate fetching data
    setStudents(mockStudentsData);
  }, []);

  const handleSuspendStudent = (studentId: string) => {
    setStudents(prevStudents => 
      prevStudents.map(student => 
        student.id === studentId ? { ...student, status: student.status === 'active' ? 'suspended' : 'active' } : student
      )
    );
    // In a real app, call API to update student status
    console.log(`${students.find(s=>s.id === studentId)?.status === 'active' ? 'Suspending' : 'Activating'} student: ${studentId}`);
  };
  
  const courseOptions = Array.from(new Set(mockStudentsData.flatMap(s => s.enrolledCourses)));
  const statusOptions = Array.from(new Set(mockStudentsData.map(s => s.status || 'unknown')));


  const filteredStudents = students.filter(student => {
    const matchesSearch = `${student.firstName} ${student.lastName} ${student.email}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = filters.courses.length === 0 || student.enrolledCourses.some(courseId => filters.courses.includes(courseId));
    const matchesStatus = filters.status.length === 0 || (student.status && filters.status.includes(student.status));
    return matchesSearch && matchesCourse && matchesStatus;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Student Management</CardTitle>
        <CardDescription>View, filter, and manage student profiles and statistics.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search students..." 
              className="pl-9 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full md:w-auto">
                <Filter className="mr-2 h-4 w-4" /> Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Filter by Course</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {courseOptions.map(course => (
                <DropdownMenuCheckboxItem
                  key={course}
                  checked={filters.courses.includes(course)}
                  onCheckedChange={(checked) => {
                    setFilters(prev => ({
                      ...prev,
                      courses: checked ? [...prev.courses, course] : prev.courses.filter(c => c !== course)
                    }));
                  }}
                >
                  {course}
                </DropdownMenuCheckboxItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
               {statusOptions.map(status => (
                <DropdownMenuCheckboxItem
                  key={status}
                  checked={filters.status.includes(status)}
                  onCheckedChange={(checked) => {
                    setFilters(prev => ({
                      ...prev,
                      status: checked ? [...prev.status, status] : prev.status.filter(s => s !== status)
                    }));
                  }}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead>Cohort</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={`https://placehold.co/40x40.png?text=${student.firstName[0]}${student.lastName[0]}`} alt={`${student.firstName} ${student.lastName}`} />
                        <AvatarFallback>{student.firstName[0]}{student.lastName[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-primary">{student.firstName} {student.lastName}</p>
                        <p className="text-xs text-muted-foreground md:hidden">{student.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{student.email}</TableCell>
                  <TableCell>{student.cohort}</TableCell>
                  <TableCell>
                    <Badge variant={student.status === 'active' ? 'default' : 'destructive'} 
                           className={student.status === 'active' ? 'bg-green-500/20 text-green-700' : 'bg-red-500/20 text-red-700'}>
                      {student.status?.charAt(0).toUpperCase() + student.status?.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" /> View Profile
                        </DropdownMenuItem>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" className="w-full justify-start px-2 py-1.5 text-sm text-left font-normal text-red-600 hover:bg-red-50 hover:text-red-700 data-[state=open]:bg-red-50 data-[state=open]:text-red-700 relative flex cursor-default select-none items-center rounded-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50">
                             <UserX className="mr-2 h-4 w-4" /> {student.status === 'active' ? 'Suspend' : 'Activate'}
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action will {student.status === 'active' ? 'suspend' : 'activate'} the student account for {student.firstName} {student.lastName}.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleSuspendStudent(student.id)} className={student.status === 'active' ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'}>
                                Yes, {student.status === 'active' ? 'Suspend' : 'Activate'}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {filteredStudents.length === 0 && (
            <p className="text-center text-muted-foreground py-4">No students match your criteria.</p>
        )}
      </CardContent>
    </Card>
  );
}
