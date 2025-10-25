'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, Eye, CheckSquare, XSquare } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import type { Report } from '@/lib/types';

const mockReportsData: Report[] = [
  { id: 'r1', reportingStudentId: 's1', reportedStudentId: 's2', courseId: 'frontend', cohort: 'Spring 2024', reason: 'Cheating on quiz', details: 'Saw student looking at another screen during exam.', timestamp: new Date('2024-05-10T10:00:00Z'), status: 'pending' },
  { id: 'r2', reportingStudentId: 's4', reportedStudentId: 's3', courseId: 'data-science', cohort: 'Spring 2024', reason: 'Inappropriate language in forum', timestamp: new Date('2024-04-22T14:30:00Z'), status: 'resolved' },
  { id: 'r3', reportingStudentId: 's2', reportedStudentId: 's1', courseId: 'frontend', cohort: 'Spring 2024', reason: 'Disruptive behavior in live session', details: 'Constantly interrupting the mentor.', timestamp: new Date('2024-05-15T09:00:00Z'), status: 'dismissed' },
];

// Helper to get student names (in a real app, this would be a DB lookup)
const getStudentName = (id: string) => {
  const names: { [key: string]: string } = { s1: "Alice S.", s2: "Bob J.", s3: "Charlie B.", s4: "Diana P."};
  return names[id] || 'Unknown Student';
}


export default function AdminReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [filterStatus, setFilterStatus] = useState<Report['status'] | 'all'>('all');

  useEffect(() => {
    setReports(mockReportsData);
  }, []);

  const handleUpdateStatus = (reportId: string, newStatus: Report['status']) => {
    setReports(prevReports => 
      prevReports.map(report => 
        report.id === reportId ? { ...report, status: newStatus } : report
      )
    );
    console.log(`Updating report ${reportId} to status ${newStatus}`);
  };

  const filteredReports = reports.filter(report => filterStatus === 'all' || report.status === filterStatus);
  const statusOptions: (Report['status'] | 'all')[] = ['all', 'pending', 'reviewed', 'resolved', 'dismissed'];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Student Reports</CardTitle>
        <CardDescription>Review and manage reports submitted by students.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-end">
          <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as Report['status'] | 'all')}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map(status => (
                 <SelectItem key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reported Student</TableHead>
                <TableHead className="hidden md:table-cell">Reporting Student</TableHead>
                <TableHead>Course & Cohort</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium text-foreground">{getStudentName(report.reportedStudentId)}</TableCell>
                  <TableCell className="hidden md:table-cell">{getStudentName(report.reportingStudentId)}</TableCell>
                  <TableCell>{report.courseId} <span className="text-xs text-muted-foreground">({report.cohort})</span></TableCell>
                  <TableCell className="max-w-[200px] truncate">{report.reason}</TableCell>
                  <TableCell className="hidden sm:table-cell">{new Date(report.timestamp).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={
                      report.status === 'pending' ? 'outline' : 
                      report.status === 'resolved' ? 'default' : 
                      'secondary'
                    }
                    className={
                      report.status === 'pending' ? 'border-yellow-500 text-yellow-600' :
                      report.status === 'resolved' ? 'bg-green-500/20 text-green-700' :
                      report.status === 'reviewed' ? 'bg-blue-500/20 text-blue-700' :
                      'bg-gray-500/20 text-gray-700'
                    }
                    >
                      {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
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
                        <DropdownMenuItem onSelect={() => alert(`Details for report ${report.id}:\n${report.details || 'No additional details.'}`)}>
                          <Eye className="mr-2 h-4 w-4" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleUpdateStatus(report.id, 'reviewed')}>
                          <CheckSquare className="mr-2 h-4 w-4 text-blue-500" /> Mark as Reviewed
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleUpdateStatus(report.id, 'resolved')}>
                         <CheckSquare className="mr-2 h-4 w-4 text-green-500" /> Mark as Resolved
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleUpdateStatus(report.id, 'dismissed')}>
                          <XSquare className="mr-2 h-4 w-4 text-red-500" /> Dismiss Report
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
         {filteredReports.length === 0 && (
            <p className="text-center text-muted-foreground py-4">No reports match your criteria.</p>
        )}
      </CardContent>
    </Card>
  );
}
