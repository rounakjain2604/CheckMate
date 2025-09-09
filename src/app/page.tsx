'use client';

import { useState, useEffect } from 'react';
import type { Subject } from '@/lib/types';
import { initialSubjects } from '@/lib/data';
import useLocalStorage from '@/hooks/use-local-storage';
import AttendanceCard from '@/components/attendance-card';
import { weeklySchedule } from '@/lib/data';

export default function Home() {
  const [subjects, setSubjects] = useLocalStorage<Subject[]>('attendanceData', initialSubjects);
  const [lastAction, setLastAction] = useState<{ subjectId: string; attended: number; delivered: number } | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getWeeklyClassCount = (subjectShortName: string) => {
    if (!isClient) return 0;
    return weeklySchedule.reduce((count, daySchedule) => {
      const dailyClasses = Object.values(daySchedule).filter(
        (classEntry) => typeof classEntry === 'string' && classEntry.startsWith(subjectShortName)
      );
      return count + dailyClasses.length;
    }, 0);
  };

  const updateSubjectState = (subjectId: string, attended: number, delivered: number) => {
    const currentSubject = subjects.find(s => s.id === subjectId);
    if (currentSubject) {
      setLastAction({
        subjectId,
        attended: currentSubject.attended,
        delivered: currentSubject.delivered,
      });
    }
    setSubjects(prevSubjects =>
      prevSubjects.map(s =>
        s.id === subjectId ? { ...s, attended, delivered } : s
      )
    );
  };

  const handleAttend = (subjectId: string) => {
    const subject = subjects.find(s => s.id === subjectId);
    if (subject) {
      updateSubjectState(subjectId, subject.attended + 1, subject.delivered + 1);
    }
  };

  const handleMiss = (subjectId: string) => {
    const subject = subjects.find(s => s.id === subjectId);
    if (subject) {
      updateSubjectState(subjectId, subject.attended, subject.delivered + 1);
    }
  };

  const handleUndo = () => {
    if (lastAction) {
      setSubjects(prevSubjects =>
        prevSubjects.map(s =>
          s.id === lastAction.subjectId
            ? { ...s, attended: lastAction.attended, delivered: lastAction.delivered }
            : s
        )
      );
      setLastAction(null);
    }
  };
  
  const handleResetAll = () => {
    setSubjects(initialSubjects);
    setLastAction(null);
  };

  if (!isClient) {
    return null; // or a loading spinner
  }

  return (
    <div className="container mx-auto px-4 py-4 md:py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 pb-24">
        {subjects.map(subject => (
          <AttendanceCard
            key={subject.id}
            subject={subject}
            weeklyClassCount={getWeeklyClassCount(subject.shortName)}
            onAttend={handleAttend}
            onMiss={handleMiss}
            onUndo={handleUndo}
            canUndo={lastAction?.subjectId === subject.id}
          />
        ))}
      </div>
    </div>
  );
}
