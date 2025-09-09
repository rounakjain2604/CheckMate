'use client';

import { useMemo } from 'react';
import type { Subject, SyllabusUnit } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { BookOpen, Check, Undo2, X, CalendarClock } from 'lucide-react';
import { CircularProgress } from './circular-progress';


interface AttendanceCardProps {
  subject: Subject;
  weeklyClassCount: number;
  onAttend: (id: string) => void;
  onMiss: (id: string) => void;
  onUndo: () => void;
  canUndo: boolean;
}

const calculateSuggestion = (attended: number, delivered: number): string => {
  if (delivered === 0) {
    return 'Track attendance to get suggestions.';
  }

  const currentPercentage = attended / delivered;
  const requiredAttendancePercentage = 0.75;

  if (currentPercentage >= requiredAttendancePercentage) {
    const canMiss = Math.floor((attended - requiredAttendancePercentage * delivered) / requiredAttendancePercentage);
    if (canMiss > 0) {
      return `You can miss ${canMiss} more class${canMiss !== 1 ? 'es' : ''}.`;
    }
    return "You're on track for 75% attendance.";
  } else {
    const classesToAttend = Math.ceil((requiredAttendancePercentage * delivered - attended) / (1 - requiredAttendancePercentage));
    if (classesToAttend > 0) {
      return `Attend next ${classesToAttend} class${classesToAttend !== 1 ? 'es' : ''} to reach 75%.`;
    }
    return "You're on track for 75% attendance.";
  }
};


export default function AttendanceCard({ subject, weeklyClassCount, onAttend, onMiss, onUndo, canUndo }: AttendanceCardProps) {
  const percentage = useMemo(() => {
    return subject.delivered > 0 ? (subject.attended / subject.delivered) * 100 : 0;
  }, [subject.attended, subject.delivered]);

  const suggestion = useMemo(() => {
    return calculateSuggestion(subject.attended, subject.delivered);
  }, [subject.attended, subject.delivered]);

  return (
    <Card 
      className="flex flex-col h-full bg-card/50 backdrop-blur-sm border-2 transition-all duration-300"
      style={{ borderColor: `hsl(${subject.color})` }}
    >
      <CardHeader className="flex-row items-start gap-4 space-y-0 p-4">
        <div className="flex-1">
          <CardTitle className="font-headline text-lg" style={{ color: `hsl(${subject.color})` }}>{subject.name}</CardTitle>
          <CardDescription className="flex items-center gap-1.5 text-xs pt-1">
            <CalendarClock className="h-3 w-3" />
            {weeklyClassCount} classes per week
          </CardDescription>
        </div>
        <div className="text-right">
          <div className="font-bold text-lg">{subject.attended} / {subject.delivered}</div>
          <div className="text-xs text-muted-foreground">Classes</div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center space-y-2 p-4">
        <CircularProgress percentage={percentage} color={`hsl(${subject.color})`} />
        <div className="text-xs text-center text-muted-foreground p-2 bg-background/30 rounded-md min-h-[40px] flex items-center justify-center">
            <span>{suggestion}</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between gap-2 p-3">
        <div className="flex gap-2">
            <Button size="icon" className="h-9 w-9" onClick={() => onAttend(subject.id)} aria-label={`Attend ${subject.name}`}>
                <Check className="h-4 w-4" />
            </Button>
            <Button size="icon" className="h-9 w-9" variant="secondary" onClick={() => onMiss(subject.id)} aria-label={`Miss ${subject.name}`}>
                <X className="h-4 w-4" />
            </Button>
        </div>
        <div className="flex gap-2">
            <SyllabusDialog syllabus={subject.syllabus} subjectName={subject.name} />
            <Button size="icon" className="h-9 w-9" variant="ghost" onClick={onUndo} aria-label={`Undo last action for ${subject.name}`} disabled={!canUndo}>
                <Undo2 className="h-4 w-4" />
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

function SyllabusDialog({ syllabus, subjectName }: { syllabus: SyllabusUnit[], subjectName: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 text-xs"><BookOpen className="mr-1 h-4 w-4" /> Syllabus</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px] max-h-[90vh] flex flex-col bg-card/80 backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle className="font-headline text-xl">{subjectName} Syllabus</DialogTitle>
        </DialogHeader>
        <div className="flex-grow overflow-y-auto pr-4">
          <Accordion type="single" collapsible className="w-full">
            {syllabus.map((unit) => (
              <AccordionItem key={unit.unit} value={`item-${unit.unit}`}>
                <AccordionTrigger>
                  <div className="flex justify-between w-full pr-4 text-left text-sm">
                    <span>Unit {unit.unit}: {unit.title}</span>
                    <span className="text-muted-foreground text-xs ml-2 shrink-0">{unit.hours} hrs</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground text-sm">
                    {unit.topics.map((topic, index) => (
                      <li key={index}>{topic}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </DialogContent>
    </Dialog>
  );
}
