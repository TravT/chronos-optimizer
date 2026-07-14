export interface MeetingTime {
  uid: string;
  courseType: string;
  instructor: string;
  location: string;
  startHour: number;
  endHour: number;
  startMinute: number;
  endMinute: number;
  days: {
    monday: boolean;
    tuesday: boolean;
    wednesday: boolean;
    thursday: boolean;
    friday: boolean;
    saturday: boolean;
    sunday: boolean;
    [key: string]: boolean; // Allow string index access
  };
}

export interface ActivityItem {
  uid: string;
  type: string;
  title: string;
  meetingTimes: MeetingTime[];
  backgroundColor: string;
}

export interface Schedule {
  title: string;
  items: ActivityItem[];
  startDate?: number; // Epoch timestamp in milliseconds
}

export interface ScheduleData {
  dataCheck: string;
  saveVersion: number;
  schedules: Schedule[];
  currentSchedule: number;
}

export interface KPIStats {
  freePct: number;
  freeHours: string;
  score: number;
  sleepConsistency: number;
  focusRatio: string;
  overhead: number;
  activeRatio: string;
  numFreeBlocks: number;
  gymProj: number;
  focusProj: number;
  sleepProj: number;
  freeProj: number;
}

export interface ActivityItemMinutesInfo {
  title: string;
  color: string;
  itemIndex: number;
  isSleep: boolean;
  itemUid: string;
}
