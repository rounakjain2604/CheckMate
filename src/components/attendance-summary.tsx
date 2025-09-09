'use client';

import { useMemo } from 'react';
import type { Subject } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';

interface AttendanceSummaryProps {
  subjects: Subject[];
}

export function AttendanceSummary({ subjects }: AttendanceSummaryProps) {
  const { overallPercentage } = useMemo(() => {
    const totalAttended = subjects.reduce((acc, s) => acc + s.attended, 0);
    const totalDelivered = subjects.reduce((acc, s) => acc + s.delivered, 0);
    const overallPercentage = totalDelivered > 0 ? (totalAttended / totalDelivered) * 100 : 0;
    return { overallPercentage };
  }, [subjects]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Attendance Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[60%]">Subject</TableHead>
                <TableHead className="text-right">Percentage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subjects.map(subject => {
                const percentage = subject.delivered > 0 ? (subject.attended / subject.delivered) * 100 : 0;
                return (
                  <TableRow key={subject.id}>
                    <TableCell className="font-medium">{subject.name}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className="font-mono text-sm">{percentage.toFixed(2)}%</span>
                        <Progress value={percentage} className="h-2 w-20" style={{ accentColor: `hsl(${subject.color})` }}/>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
