'use client';

import { useState, useEffect } from 'react';
import type { Subject } from '@/lib/types';
import { initialSubjects } from '@/lib/data';
import useLocalStorage from '@/hooks/use-local-storage';
import { AttendanceSummary } from '@/components/attendance-summary';

export default function SummaryPage() {
  const [subjects] = useLocalStorage<Subject[]>('attendanceData', initialSubjects);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // or a loading spinner
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <AttendanceSummary subjects={subjects} />
    </div>
  );
}
