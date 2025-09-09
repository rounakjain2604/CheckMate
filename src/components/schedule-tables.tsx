'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { weeklySchedule } from '@/lib/data';

const examSchedule = [
    { date: '2025-09-13', day: 'Saturday', time: '6:15 AM - 7:45 AM', subject: 'Fintech (S3BC230511T)' },
    { date: '2025-09-15', day: 'Monday', time: '6:15 AM - 7:45 AM', subject: 'Human Resource Management (B3BC230511T)' },
    { date: '2025-09-16', day: 'Tuesday', time: '6:15 AM - 7:45 AM', subject: 'Fundamentals of Financial Management (C3BC230511T)' },
    { date: '2025-09-17', day: 'Wednesday', time: '6:15 AM - 7:45 AM', subject: 'Principles of Marketing (C3BC230521T)' },
    { date: '2025-09-18', day: 'Thursday', time: '6:15 AM - 7:45 AM', subject: 'Corporate Accounting (C3BC230531T) & Consumer Behaviour and Services Marketing (C3BC230551T)' },
    { date: '2025-09-19', day: 'Friday', time: '6:15 AM - 7:45 AM', subject: 'Financial Markets, Banking and Other Financial Institutions (C3BC230541T)' },
];

const days = [
  { key: 'mon', label: 'Mon' },
  { key: 'tue', label: 'Tue' },
  { key: 'wed', label: 'Wed' },
  { key: 'thu', label: 'Thu' },
  { key: 'fri', label: 'Fri' },
];

export function ScheduleTables() {
  const today = new Date().toLocaleString('en-US', { weekday: 'short' }).toLowerCase();
  const defaultDay = days.find(d => d.key.startsWith(today))?.key || 'mon';

  return (
    <Tabs defaultValue="weekly" className="w-full">
      <div className="flex justify-center mb-6">
        <TabsList className="grid w-full grid-cols-2 max-w-sm">
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="exam">Exams</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="weekly">
        <Card>
          <CardHeader>
            <CardTitle className='font-headline'>Weekly Class Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue={defaultDay} className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                {days.map(day => (
                  <TabsTrigger key={day.key} value={day.key}>{day.label}</TabsTrigger>
                ))}
              </TabsList>
              {days.map(day => (
                <TabsContent key={day.key} value={day.key}>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[120px]">Time</TableHead>
                        <TableHead>Subject</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {weeklySchedule.map((row, index) => (
                        <TableRow key={index} className={row.mon === 'Lunch' ? 'bg-muted/50' : ''}>
                          <TableCell className="font-medium">{row.time}</TableCell>
                          <TableCell>{row[day.key as keyof typeof row]}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="exam">
        <Card>
          <CardHeader>
            <CardTitle className='font-headline'>Mid-Semester Exam Schedule</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Day</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Subject</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {examSchedule.map((exam, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium whitespace-nowrap">{new Date(exam.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</TableCell>
                    <TableCell>{exam.day}</TableCell>
                    <TableCell className="whitespace-nowrap">{exam.time}</TableCell>
                    <TableCell>{exam.subject}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
