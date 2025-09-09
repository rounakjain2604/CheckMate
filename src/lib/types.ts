export interface SyllabusUnit {
  unit: number;
  title: string;
  topics: string[];
  hours: number;
}

export interface Subject {
  id: string;
  name: string;
  shortName: string;
  attended: number;
  delivered: number;
  syllabus: SyllabusUnit[];
  color: string;
}
