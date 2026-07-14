import { Schedule, ActivityItem } from '../types/schedule';

export const DEFAULT_TEMPLATE_ITEMS: ActivityItem[] = [
  {
    uid: "7c5e0e21-86c2-466c-8437-68e0fcd77ade",
    type: "Course",
    title: "Work",
    meetingTimes: [
      {
        uid: "57b20ebc-6ea7-4d02-83e6-adadcd12cc03",
        courseType: "",
        instructor: "",
        location: "",
        startHour: 8,
        endHour: 17,
        startMinute: 30,
        endMinute: 30,
        days: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: false,
          sunday: false
        }
      }
    ],
    backgroundColor: "#FFE37D"
  },
  {
    uid: "891a52d4-de54-4919-8a7a-2d48ebd8b0d5",
    type: "Course",
    title: "Get ready & Commute",
    meetingTimes: [
      {
        uid: "57b20ebc-6ea7-4d02-83e6-adadcd12cc03",
        courseType: "",
        instructor: "",
        location: "",
        startHour: 7,
        endHour: 8,
        startMinute: 15,
        endMinute: 30,
        days: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: false,
          sunday: false
        }
      }
    ],
    backgroundColor: "#C8F7C5"
  },
  {
    uid: "be305d6c-63a7-4e2b-a477-461828d0aa5b",
    type: "Course",
    title: "Get back home",
    meetingTimes: [
      {
        uid: "57b20ebc-6ea7-4d02-83e6-adadcd12cc03",
        courseType: "",
        instructor: "",
        location: "",
        startHour: 17,
        endHour: 18,
        startMinute: 30,
        endMinute: 30,
        days: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: false,
          saturday: false,
          sunday: false
        }
      }
    ],
    backgroundColor: "#E08283"
  },
  {
    uid: "b79bdd5a-7e8d-44d8-a8f5-73fff665d279",
    type: "Course",
    title: "Ir p/ Flávia",
    meetingTimes: [
      {
        uid: "57b20ebc-6ea7-4d02-83e6-adadcd12cc03",
        courseType: "",
        instructor: "",
        location: "",
        startHour: 17,
        endHour: 19,
        startMinute: 30,
        endMinute: 0,
        days: {
          monday: false,
          tuesday: false,
          wednesday: false,
          thursday: false,
          friday: true,
          saturday: false,
          sunday: false
        }
      }
    ],
    backgroundColor: "#99CCCC"
  },
  {
    uid: "f6c7ba30-b4e1-4d3d-bf56-71a8589309a4",
    type: "Course",
    title: "Sleep",
    meetingTimes: [
      {
        uid: "57b20ebc-6ea7-4d02-83e6-adadcd12cc03",
        courseType: "",
        instructor: "",
        location: "",
        startHour: 23,
        endHour: 23,
        startMinute: 15,
        endMinute: 59,
        days: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: true,
          sunday: true
        }
      }
    ],
    backgroundColor: "#CC99CC"
  },
  {
    uid: "a964c5b6-93fd-441d-8e15-112ae60821bd",
    type: "Course",
    title: "Sleep",
    meetingTimes: [
      {
        uid: "57b20ebc-6ea7-4d02-83e6-adadcd12cc03",
        courseType: "",
        instructor: "",
        location: "",
        startHour: 0,
        endHour: 6,
        startMinute: 0,
        endMinute: 15,
        days: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: true,
          sunday: true
        }
      }
    ],
    backgroundColor: "#C4DA87"
  },
  {
    uid: "gym-formula-uid",
    type: "Course",
    title: "Gym (Fórmula)",
    meetingTimes: [
      {
        uid: "gym-mt-uid",
        courseType: "",
        instructor: "",
        location: "",
        startHour: 6,
        endHour: 7,
        startMinute: 30,
        endMinute: 15,
        days: {
          monday: true,
          tuesday: false,
          wednesday: true,
          thursday: false,
          friday: true,
          saturday: false,
          sunday: false
        }
      }
    ],
    backgroundColor: "#3b82f6"
  },
  {
    uid: "focus-time-uid",
    type: "Course",
    title: "Focus Time",
    meetingTimes: [
      {
        uid: "focus-mt-uid",
        courseType: "",
        instructor: "",
        location: "",
        startHour: 19,
        endHour: 21,
        startMinute: 30,
        endMinute: 30,
        days: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: false,
          saturday: false,
          sunday: false
        }
      }
    ],
    backgroundColor: "#8b5cf6"
  },
  {
    uid: "winding-down-uid",
    type: "Course",
    title: "Winding Down",
    meetingTimes: [
      {
        uid: "wind-mt-uid",
        courseType: "",
        instructor: "",
        location: "",
        startHour: 21,
        endHour: 23,
        startMinute: 30,
        endMinute: 15,
        days: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: false,
          saturday: false,
          sunday: false
        }
      }
    ],
    backgroundColor: "#ec4899"
  }
];

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMonthDay(date: Date): string {
  const month = MONTH_NAMES[date.getMonth()];
  const day = date.getDate();
  return `${month} ${day}`;
}

export function initYearlySchedules(): Schedule[] {
  const template = JSON.stringify(DEFAULT_TEMPLATE_ITEMS);
  const schedules: Schedule[] = [];
  const baseDate = new Date(2026, 0, 5); // Monday, Jan 5, 2026
  
  for (let w = 1; w <= 52; w++) {
    const itemsCopy = JSON.parse(template) as ActivityItem[];
    const start = new Date(baseDate.getTime() + (w - 1) * 7 * 24 * 60 * 60 * 1000);
    const end = new Date(start.getTime() + 6 * 24 * 60 * 60 * 1000);
    
    const startStr = formatMonthDay(start);
    const endStr = formatMonthDay(end);
    
    schedules.push({
      title: `Week ${w} (${startStr} - ${endStr})`,
      items: itemsCopy,
      startDate: start.getTime()
    });
  }
  return schedules;
}
